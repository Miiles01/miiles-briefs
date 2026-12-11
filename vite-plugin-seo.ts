/*
  SEO de wearemiiles.com (al terminar el build).

  La app es React: sin esto, Google y las IAs (los robots de ChatGPT y Claude no ejecutan JavaScript)
  reciben una página vacía titulada "Client Briefs". Este plugin escribe en dist/:
  - index.html: la portada con texto real dentro de #root, título, descripción, canonical, Open Graph y
    datos estructurados (Organization con el mismo @id que miiles.app, WebSite y FAQPage). React la
    reemplaza al cargar, así que la página se ve igual que siempre.
  - trabajo/index.html y trabajo/<slug>/index.html: el portafolio y cada proyecto con su texto.
  - blog/index.html: lista de artículos (antes /blog/ daba 403).
  - app.html: la app sin contenido y con noindex, para las rutas privadas (briefs, admin…); el
    .htaccess manda ahí lo que no es archivo.
  - sitemap.xml y llms.txt.
  El texto sale de src/data/sobreMiiles.ts y src/data/portfolioProjects.ts.
*/
import fs from "fs";
import path from "path";
import type { Plugin } from "vite";
import { APP, APP_FUNCIONES, DEFINICION, FAQ, REDES, SEO_HOME, SITE } from "./src/data/sobreMiiles";
import { portfolioProjects } from "./src/data/portfolioProjects";

const ORG_ID = `${APP}/#organization`; // misma entidad que miiles.app
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ld = (o: unknown) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Miiles",
  url: APP,
  logo: `${APP}/miiles-logo.png`,
  description: DEFINICION,
  areaServed: ["MX", "Latinoamérica"],
  sameAs: [SITE, ...REDES],
};

type Pagina = { ruta: string; title: string; description: string; image?: string; jsonld: unknown[]; body: string; type?: string };

// Estilo mínimo del HTML estático (solo se ve un instante, antes de que cargue React)
const wrap = (inner: string) =>
  `<div style="font-family:Manrope,Helvetica,Arial,sans-serif;max-width:960px;margin:0 auto;padding:120px 24px 80px;color:#111;line-height:1.6">${inner}</div>`;
const nav = `<nav style="display:flex;gap:20px;margin-bottom:48px"><a href="/">Miiles</a><a href="/trabajo/">Portafolio</a><a href="/blog/">Blog</a><a href="${APP}">miiles.app</a></nav>`;
const pie = `<footer style="margin-top:64px;border-top:1px solid #E5E7EB;padding-top:24px"><p>${esc(DEFINICION)}</p><p><a href="${APP}">miiles.app</a> · ${REDES.map((r) => `<a href="${r}">${esc(new URL(r).hostname.replace("www.", ""))}</a>`).join(" · ")}</p></footer>`;

function aplicar(shell: string, p: Pagina): string {
  const url = `${SITE}${p.ruta}`;
  const head = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:type" content="${p.type ?? "website"}" />`,
    `<meta property="og:site_name" content="Miiles" />`,
    `<meta property="og:locale" content="es_MX" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    ...(p.image ? [`<meta property="og:image" content="${p.image}" />`, `<meta name="twitter:card" content="summary_large_image" />`] : []),
    ...p.jsonld.map(ld),
  ].join("\n    ");
  return shell
    .replace(/<html lang="[^"]*"/, '<html lang="es-MX"')
    .replace(/<title>[^<]*<\/title>/, "")
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, "")
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${wrap(nav + p.body + pie)}</div>`);
}

function paginas(): Pagina[] {
  const proyectos = Object.values(portfolioProjects);
  const img = (src?: string) => (src ? (src.startsWith("http") ? src : `${SITE}${src.startsWith("/") ? "" : "/"}${src}`) : undefined);
  const home: Pagina = {
    ruta: "/",
    title: SEO_HOME.title,
    description: SEO_HOME.description,
    jsonld: [
      organization,
      { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Miiles", inLanguage: "es-MX", publisher: { "@id": ORG_ID } },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
    body:
      `<h1>Marcas, webs y agentes que hacen crecer tu negocio</h1>` +
      `<p>En Miiles diseñamos identidad, desarrollamos sitios web y construimos agentes con inteligencia artificial para marcas que buscan autenticidad y escalabilidad.</p>` +
      `<h2>Casos de éxito</h2><ul>${proyectos.map((p) => `<li><a href="/trabajo/${p.slug}/">${esc(p.title)}</a>: ${esc(p.subtitle.es)}</li>`).join("")}</ul>` +
      `<h2>Lo que hacemos por tu marca</h2><ul><li>Identidad de marca</li><li>Sitios web y e-commerce</li><li>Agentes y embudos con IA</li></ul>` +
      `<h2>¿Qué es Miiles?</h2><p>${esc(DEFINICION)}</p><ul>${APP_FUNCIONES.map((f) => `<li><strong>${esc(f.titulo)}:</strong> ${esc(f.texto)}</li>`).join("")}</ul><p><a href="${APP}">Conoce miiles.app</a></p>` +
      `<h2>Preguntas frecuentes</h2>${FAQ.map(({ q, a }) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("")}`,
  };
  const trabajo: Pagina = {
    ruta: "/trabajo/",
    title: "Portafolio de Miiles: marcas, sitios web y agentes con IA",
    description: "Proyectos del estudio Miiles: identidad de marca, sitios web, tiendas en línea y agentes con inteligencia artificial para marcas en México.",
    jsonld: [organization, { "@context": "https://schema.org", "@type": "CollectionPage", name: "Portafolio de Miiles", url: `${SITE}/trabajo/`, publisher: { "@id": ORG_ID } }],
    body: `<h1>Portafolio de Miiles</h1><ul>${proyectos.map((p) => `<li><a href="/trabajo/${p.slug}/">${esc(p.title)}</a>: ${esc(p.subtitle.es)}. ${esc(p.industry.es)}.</li>`).join("")}</ul>`,
  };
  const cada: Pagina[] = proyectos.map((p) => ({
    ruta: `/trabajo/${p.slug}/`,
    title: `${p.title} · ${p.subtitle.es.replace(/\.$/, "")} | Miiles`,
    description: p.description.es.length > 158 ? p.description.es.slice(0, 155).replace(/\s+\S*$/, "") + "…" : p.description.es,
    image: img(p.previewImages?.[0]),
    type: "article",
    jsonld: [
      organization,
      { "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, headline: `${p.title}: ${p.subtitle.es}`, description: p.description.es, genre: p.industry.es, url: `${SITE}/trabajo/${p.slug}/`, creator: { "@id": ORG_ID }, inLanguage: "es-MX", ...(img(p.previewImages?.[0]) ? { image: img(p.previewImages[0]) } : {}) },
    ],
    body:
      `<h1>${esc(p.title)}</h1><p>${esc(p.subtitle.es)} · ${esc(p.industry.es)}</p><p><strong>Rol:</strong> ${esc(p.role.es)}</p><p>${esc(p.description.es)}</p>` +
      (p.strategy ? `<h2>Estrategia</h2><p>${esc(p.strategy.es)}</p>` : "") +
      `<p><a href="/trabajo/">Ver todo el portafolio</a></p>`,
  }));
  return [home, trabajo, ...cada];
}

/** Artículos del blog (carpetas en dist/blog con su index.html) */
function articulos(salida: string) {
  const dir = path.join(salida, "blog");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((d) => fs.existsSync(path.join(dir, d, "index.html"))).map((slug) => {
    const h = fs.readFileSync(path.join(dir, slug, "index.html"), "utf8");
    const t = h.match(/<title>([^<]*)<\/title>/)?.[1] ?? slug;
    const d = h.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
    const m = h.match(/"dateModified":\s*"([^"]+)"/)?.[1] ?? h.match(/"datePublished":\s*"([^"]+)"/)?.[1];
    return { slug, title: t, description: d, lastmod: m?.slice(0, 10) };
  });
}

export default function seo(): Plugin {
  let salida = "dist";
  return {
    name: "wearemiiles-seo",
    apply: "build",
    configResolved(c) { salida = path.resolve(c.root, c.build.outDir); },
    closeBundle() {
      const shellPath = path.join(salida, "index.html");
      const shell = fs.readFileSync(shellPath, "utf8");
      // rutas privadas de la app (briefs, admin…): sin contenido y fuera de Google
      fs.writeFileSync(path.join(salida, "app.html"), shell.replace("</head>", '    <meta name="robots" content="noindex, nofollow" />\n  </head>'));

      const lista = paginas();
      for (const p of lista) {
        const dir = path.join(salida, p.ruta);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), aplicar(shell, p));
      }

      const posts = articulos(salida);
      const blog: Pagina = {
        ruta: "/blog/",
        title: "Blog de Miiles: historias de creadores y marcas",
        description: "Historias de creadores, marcas y proyectos de Miiles.",
        jsonld: [organization, { "@context": "https://schema.org", "@type": "Blog", name: "Blog de Miiles", url: `${SITE}/blog/`, publisher: { "@id": ORG_ID } }],
        body: `<h1>Blog de Miiles</h1><ul>${posts.map((a) => `<li><a href="/blog/${a.slug}/">${a.title}</a>${a.description ? `<br>${a.description}` : ""}</li>`).join("")}</ul>`,
      };
      // el blog es HTML suelto (no React): página simple sin el script de la app
      const blogHtml = aplicar(shell, blog).replace(/<script type="module"[^>]*><\/script>/, "");
      fs.writeFileSync(path.join(salida, "blog", "index.html"), blogHtml);

      const hoy = new Date().toISOString().slice(0, 10);
      const urls = [
        ...lista.map((p) => ({ loc: `${SITE}${p.ruta}`, lastmod: hoy })),
        { loc: `${SITE}/blog/`, lastmod: hoy },
        ...posts.map((a) => ({ loc: `${SITE}/blog/${a.slug}/`, lastmod: a.lastmod ?? hoy })),
        // portafolios reales de creadoras (no las plantillas de ejemplo)
        ...["lucianasosa"].filter((d) => fs.existsSync(path.join(salida, d, "index.html"))).map((d) => ({ loc: `${SITE}/${d}/`, lastmod: hoy })),
      ];
      fs.writeFileSync(path.join(salida, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`).join("\n")}\n</urlset>\n`);

      const proyectos = Object.values(portfolioProjects);
      const llms = [
        "# Miiles",
        "",
        `> ${DEFINICION}`,
        "",
        "Miiles tiene dos sitios oficiales:",
        `- ${SITE}: el estudio (portafolio de marcas, sitios web y agentes con IA) y las páginas que publican los creadores con miiles.app, en direcciones como ${SITE}/usuario.`,
        `- ${APP}: la plataforma con IA para creadores de contenido, diseñadores y creativos.`,
        "",
        "## Qué ofrece miiles.app",
        ...APP_FUNCIONES.map((f) => `- ${f.titulo}: ${f.texto}`),
        "",
        "## Preguntas frecuentes",
        ...FAQ.flatMap(({ q, a }) => [`### ${q}`, a, ""]),
        "## Páginas",
        `- [Portada del estudio](${SITE}/)`,
        `- [Portafolio](${SITE}/trabajo/)`,
        ...proyectos.map((p) => `- [${p.title}](${SITE}/trabajo/${p.slug}/): ${p.subtitle.es}`),
        `- [Blog](${SITE}/blog/)`,
        `- [miiles.app](${APP}/)`,
        `- [Documentación de miiles.app](${APP}/es/docs)`,
        `- [Precios](${APP}/es/precios)`,
        "",
        "## Redes",
        ...REDES.map((r) => `- ${r}`),
        "",
      ].join("\n");
      fs.writeFileSync(path.join(salida, "llms.txt"), llms);
      console.log(`[wearemiiles-seo] ${lista.length + 1} páginas con texto, sitemap con ${urls.length} URLs y llms.txt`);
    },
  };
}

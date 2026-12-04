# 03 · Catálogo: lo que ya existe

Todas están en `~/Code/miiles-briefs/public/<carpeta>/` y en vivo en `https://wearemiiles.com/<carpeta>/`. El detalle completo de cada una está en `docs/CONTEXTO-CLAUDE.md` y en la lista de `AGENTS.md`.

## Portafolio real (empieza por aquí)

| Carpeta | Creadora | Base | Qué mirar |
|---|---|---|---|
| `lucianasosa/` | Luciana Sosa (Argentina), 3 videos, 3 marcas | V24 | **El ejemplo de referencia de esta guía.** Colores y fuente del brief (Syne, azul/vino), secciones sin datos quitadas, baraja de 3 videos, nichos como rueda en compu y tarjetas en celular, foto con recorte vertical para móvil, nav que cambia de color sobre la foto, footer con llamada a la acción, SEO completo |

## Plantillas (modelos de ejemplo)

| Versión | Modelo | Estilo / referencia | Fuentes | Buena para |
|---|---|---|---|---|
| V2 | Laura | Plantilla Next.js "artist" | Playfair Display + Satoshi | Estructura clásica |
| V3 | Laura | Home McCurry (Squarespace): imagen que crece a pantalla completa | Italiana + Lato | Editorial sobria |
| V4 | Laura | "Quinn" (Squarespace), grid de 26 columnas, un solo color de texto | Cormorant Garamond + Archivo | Editorial con un color |
| V5–V8 | Laura | Loaders de entrada (estrella, azul, lima, verde) | Varias | Entradas llamativas |
| V9 | Laura | Contenido en `data.js`, armado con `render.js` | Instrument Serif + Inter | Llenar datos rápido |
| V13 | Laura | React/Lovable compilado | — | — |
| V14 | Diana | Editorial negro, cuadrícula 3D de Codrops | — | Mucho material visual |
| V15 | Diana | minimal-goods (rosa/negro) | Inter Tight | Moda/belleza |
| V16 | Diana | "Nuno Space" (negro/rosa, Swiper, paquetes 3D) | Manrope | Paquetes y precios |
| V17 | Diana | "Brand Brain": blanco y azul cielo, tarjetas tech detrás de la foto recortada | Inter | Tech, foto sin fondo |
| V18 | Carolina | Editorial "Em Design", serif amarillo sobre foto oscura | Fraunces + Manrope | Editorial con fotos |
| V19 | Carolina | GSAP Flip: fotos apiladas que vuelan | DM Sans + Instrument Serif | Muchas fotos |
| V20 | Laura | velocity-tricks: slider que reacciona a la velocidad | Figtree | Muchos reels |
| V21 | Laura | nf-daily: foto fija de fondo con nombre gigante | Gloock + General Sans | Una foto muy buena |
| V22 | Diana | Editorial crema/amarillo/oliva, celular que crece en el hero | Gambarino + Satoshi | Moodboard |
| V23 | Diana | "Studio": estilo de app de diseño, cuadrícula, cursores con nombre | Gambarino + Manrope | Creadoras tech/diseño |
| **V24** | Laura | casamomo.at: portada que crece, baraja de videos, rueda de nichos | Melodrama + Helvetica | **Poco material: 3–8 piezas** (base de Luciana) |
| V25 | Laura | Presentación con ScrollSmoother, slider escalado, ~44 medios | Advercase + Helvetica | **Mucho material** |
| V26 | Laura | Home de miiles.app hecho plantilla (React): Sobre mí grande, rueda de tarjetas tipo V17, carrusel con desvanecidos, Pauta y Sobre mí que tapan la sección anterior, footer revelado con scale slider | Cabinet Grotesk (títulos) + Inter (texto), sin Welth Catritz | En construcción; **no** está en miiles.app |

## Desde cuál partir (recomendación de Claude)

- **Creadora nueva con poco material (1–8 videos, sin testimonios):** V24, igual que Luciana.
- **Mucho material (10+ videos y fotos):** V25, V19 o V20.
- **Una sola foto muy buena:** V21.
- **Perfil tech o de diseño:** V23 o V17.

## Material de apoyo

- Logos de marcas: `public/ugc-v2/media/marcas/` y `public/ugc-v24/media/marcas/` (SVG). Si la marca no está, escribe su nombre en la tipografía de títulos.
- Logo de Miiles: `public/logotipo.svg`. Va en Marcas si la creadora colaboró con Miiles.
- Componentes guardados para reutilizar: `referencias/` (cada uno con su README).
- Prompt de Lovable para plantillas: `docs/lovable-prompt-ugc.md`.

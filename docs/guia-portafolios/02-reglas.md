# 02 · Reglas de diseño (obligatorias)

Manuel dio estas reglas una por una, corrigiendo trabajos. Romper una es lo que más retrabajo genera.

## Estructura

- **Partir siempre de una plantilla existente**, con sus fuentes y animaciones. Nunca un diseño hecho a mano desde cero.
- Una sola página. El nav navega con anclas (`#trabajo`, `#marcas`…).
- Orden típico: Hero → Frase → Mi trabajo → **Marcas (siempre en posición 2 o 3, nunca más abajo)** → Sobre mí → Nichos → Testimonios → Precios → Contacto → Footer.
- **Hero sin botones** tipo "Ver mi trabajo". Solo nombre, frase corta y redes. El contacto vive en el nav y al final.
- **Contacto sin formularios**: solo botones directos (WhatsApp, copiar correo, redes).
- Las **plantillas** llevan todas las secciones (números, testimonios, precios…). Los **portafolios reales** llevan solo las que tengan datos reales.
- **Footer con llamada a la acción**, no una repetición de los contactos. En Luciana es: "Agenda abierta…" + "¿Tu marca necesita su próximo video?" + botón grande de WhatsApp con mensaje prellenado + nombre gigante.

## Texto

- **Nada en MAYÚSCULAS sostenidas.** Usa mayúscula normal de oración.
- **Títulos sin punto final.**
- **Hablarle a todas las marcas:** "Hagamos algo juntos", "Trabajemos juntos", nunca "juntas".
- Español neutro de México. Para una creadora argentina, el mensaje de WhatsApp prellenado puede ir con voseo ("…un video con vos").
- **Sin saltos de línea forzados (`<br>`) en celular.** Escóndelos con `.title br{display:none}` en móvil y usa `text-wrap: balance` en títulos y `text-wrap: pretty` en párrafos. Ojo: al esconder el `<br>`, deja un espacio antes ("que <br>he") o las palabras se pegan.
- Nada de texto que se corte: los nombres gigantes deben caber completos en el ancho (achica la letra con JS si el nombre es largo, como `fitNames` en lucianasosa).

## Color

- **Nunca fondos negros ni rojos/vino en secciones.** Los colores oscuros de la marca (p. ej. #5E0C0C) son **solo para texto**. Los fondos usan el color claro de la marca (p. ej. azul #7EA8ED) y blanco, alternados.
- El brief trae una tarjeta de estilo tipo "Aa · Moderno · #7EA8ED / #5E0C0C": el primer color es el fondo y el segundo, el texto. Respeta esa lógica.
- **Cero divisores**: nada de `<hr>` ni bordes entre secciones. El espacio en blanco separa.
- **Sin sombras** (`box-shadow`) en tarjetas ni en animaciones.
- Íconos en blanco sobre fondos de color (trazo tipo Lucide, ~2px).

## Tipografía según el estilo del brief

La respuesta "¿Qué estilo va contigo?" se traduce así (fuente: `src/components/TypeformRunner/inputs/StyleGrid.tsx`):

| Estilo | Fuente (Google Fonts salvo nota) | Peso / detalle |
|---|---|---|
| Orgánico | Advercase (archivo propio; respaldo Fraunces) | 400 |
| Minimalista | Inter | 300, -0.04em |
| Elegante | Playfair Display | 400 itálica |
| Clásico | Cormorant Garamond | 500 |
| **Moderno** | **Syne** | **700, -0.03em** (Luciana) |
| Impacto | Anton | 400 |
| Gótico | UnifrakturMaguntia | 400 |
| Retro | Shrikhand | 400 |
| Manuscrito | Caveat | 600 |
| Divertido | Fredoka | 600 |
| Tech | Space Mono | 700 |
| Futurista | Orbitron | 700 |

Esa fuente va en los títulos, el nombre gigante, el logo y las palabras grandes. El texto corrido queda en una sans limpia (Helvetica o la de la plantilla). En las **plantillas** se conservan las fuentes de la plantilla original; la tabla aplica a portafolios reales.

Advercase es una demo y no tiene acentos: úsala solo en frases sin tildes.

## Celular (Manuel revisa en iPhone)

- **Nada que se trabe con el scroll.** Si una animación fija la pantalla (pin) y en celular se siente pesada, en móvil conviértela en algo que corre solo, como video, al entrar a la vista, y que se reinicie al volver.
- Las ruedas y carruseles de palabras se convierten en **tarjetas en 2 columnas** en celular (nichos de Luciana).
- La "baraja" de videos va centrada: tarjeta, etiqueta debajo y nombre gigante debajo. La etiqueta nunca toca el video.
- La foto de portada necesita **su propio recorte vertical** para celular (ver 01-flujo, paso 4).
- Menú: botón "Menú" blanco con texto del color oscuro, en forma de píldora y con un borde muy suave. El panel ocupa **media pantalla** desde un lado, con botón "Cerrar", nunca pantalla completa.
- El nombre del nav **cambia de color según el fondo**: blanco sobre la foto, color oscuro sobre blanco o color claro. Revísalo en cada sección.
- Prueba a 375 px: sin scroll horizontal (`document.documentElement.scrollWidth === innerWidth`).

## Animación

- Usa la de la plantilla (GSAP + ScrollTrigger, Lenis o ScrollSmoother).
- **Anima con `transform` y `opacity`, nunca `width`/`height`/`left`/`top`** para cosas que crecen con el scroll: tiembla. En Luciana, la portada crece con `scale` y el cuadro inicial tiene la proporción de la pantalla.
- La portada arranca con un cuadro **mediano** (no diminuto) y crece a pantalla completa.
- Los nombres gigantes entran con **fundido**, no aparecen de golpe.
- Respeta `prefers-reduced-motion`: muestra el estado final, sin movimiento.

## SEO (obligatorio)

`<title>`, `meta description`, `canonical`, Open Graph (title, description, image, url, locale), `twitter:card`, `theme-color`, JSON-LD `Person` (o `ProfilePage`) con `sameAs` a sus redes, `alt` descriptivo en cada imagen y `width`/`height` en las imágenes principales.

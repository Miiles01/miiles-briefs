# 01 · Flujo de trabajo: del brief a la página

Ejemplo real completo: **Luciana Sosa** → `public/lucianasosa/` → https://wearemiiles.com/lucianasosa/ . Ábrelo y léelo antes de empezar: ahí están aplicadas todas las lecciones de esta guía.

## Paso 1 · Leer el brief

Manuel te pega un "Brief ejecutivo" de Miiles Studio, tipo "Portafolio de creadora". De ahí salen:

| Del brief | Se usa para |
|---|---|
| Nombre | El nombre gigante del hero, el logo del nav y la URL: `wearemiiles.com/nombreapellido`, en minúsculas y sin espacios ni acentos |
| "¿Qué haces?" | La frase de presentación y el texto de "Sobre mí". Reescríbelo corto y claro, sin inventar logros |
| Nichos | La sección Nichos, con un ícono por nicho |
| Marcas | "Marcas con las que he colaborado". Si no hay logo, va el nombre escrito en la tipografía de títulos |
| Contacto | Correo, WhatsApp e Instagram/TikTok/YouTube en Contacto, el nav, el menú y el footer |
| Trabajos (links) | Los videos de "Mi trabajo". **Manuel los descarga** y te pasa los archivos |
| Colores | La paleta (ver [02-reglas.md](02-reglas.md) § Color) |
| Estilo | La tipografía de títulos (tabla de estilos en 02-reglas) |

**Nunca inventes datos.** Nada de seguidores, número de marcas, testimonios, precios o "respondo en 24 h" si la creadora no lo dio. Si una sección no se puede llenar con datos reales, se quita. Luciana no tiene testimonios ni precios, así que esas secciones no existen en su página.

## Paso 2 · Elegir la plantilla base

- Si Manuel dice cuál ("usa V24"), usa esa.
- Si no, recomienda una según cuánto material hay (ver [03-ejemplos.md](03-ejemplos.md)). Pocas piezas → plantillas sencillas como V24. Muchas fotos y videos → plantillas más ricas como V25.
- **Nunca diseñes desde cero.** Siempre se parte de una plantilla existente, con su estructura y animaciones.

## Paso 3 · Copiar y adaptar

```bash
cd ~/Code/miiles-briefs/public
mkdir -p <nombre>/media
cp -R ugc-v24/js <nombre>/        # librerías y fuentes de la plantilla base
cp ugc-v24/index.html <nombre>/index.html
```

No copies las fotos y videos de la modelo de ejemplo, solo el código. Luego, en `<nombre>/index.html`:
1. Cambia los colores por los del brief (variables CSS en `:root`).
2. Cambia la tipografía de títulos por la del estilo elegido.
3. Reemplaza todos los textos: nombre, frase, Sobre mí, nichos, marcas, contacto. Busca el nombre de la modelo de ejemplo con `grep` y que no quede ninguno.
4. Quita las secciones sin datos reales y sus enlaces en el nav, el menú y el footer.
5. Ajusta la duración de las animaciones a la cantidad real de piezas. Con 3 videos, la "baraja" de V24 se recorta de 1500vh a ~600vh.
6. Agrega el SEO (ver 02-reglas § SEO).

## Paso 4 · Medios

```bash
# ffmpeg: usa el de Remotion con este envoltorio si no hay uno instalado
#   DYLD_LIBRARY_PATH=~/Code/miiles-briefs/remotion/node_modules/@remotion/compositor-darwin-arm64 \
#   ~/Code/miiles-briefs/remotion/node_modules/@remotion/compositor-darwin-arm64/ffmpeg …
```

- **Videos:** H.264, 720×1280, con `-movflags +faststart`. Si llegan en HEVC (los de TikTok suelen venir así), conviértelos: Chrome en Windows no los reproduce. Apunta a menos de 6 MB por video (`-crf 25–28`).
- **Póster de cada video:** un cuadro limpio (sin texto encima) en JPG.
- **Foto de portada:**
  - Una versión horizontal para compu (máx. 2000 px de ancho).
  - **Una versión vertical recortada sobre la persona para celular**, servida con `<picture>`. Si no, en el celular se ve borrosa (la foto horizontal recortada a un celular se estira unas 6 veces).
  - Si la creadora no mandó foto, toma un cuadro de un video y avísale a Manuel que una foto real se vería mejor.
- La CDN de Hostinger recomprime las imágenes y las limita a ~1600 px de ancho: no te sorprendas si en vivo pesan distinto.

## Paso 5 · Revisar en local (compu Y celular)

Sirve la carpeta `public/` y abre `http://localhost:<puerto>/<nombre>/`:
```bash
cd ~/Code/miiles-briefs/public && python3 -m http.server 5196
```
Revisa con el [04-checklist.md](04-checklist.md). **Manuel revisa todo en su iPhone**: lo que se ve mal en celular es lo primero que va a notar.

## Paso 6 · Entregar

- Commit de tu carpeta a `main` y push.
- Avisa a Manuel con un resumen corto: qué hiciste, qué quitaste por falta de datos y qué falta, por ejemplo una foto real.
- Claude revisa y publica en wearemiiles.com (ver [05-publicar.md](05-publicar.md)).

## Paso 7 · Iterar

Manuel va pidiendo cambios en mensajes cortos, a veces con una captura de su iPhone. Cada cambio se aplica, se revisa en celular y se vuelve a subir. Errores típicos que ya pidió corregir: textos que se cortan, saltos de línea feos, nombre del nav sin contraste sobre la foto, animaciones que se traban en celular, foto borrosa. Están todos en las reglas.

# Guía para crear portafolios UGC (para la IA que apoya a Claude)

Lee esta carpeta completa antes de tocar cualquier archivo. Está escrita por Claude, que dirige el trabajo de portafolios con Manuel.

## Quién es quién

- **Manuel** es el dueño de Miiles. Habla español de México. Respóndele en español, directo y breve, sin rodeos.
- **Claude** dirige: decide la plantilla base cuando Manuel no lo dice, revisa tu trabajo y publica.
- **Tú** construyes páginas siguiendo esta guía. Si algo no está aquí, pregunta a Manuel antes de inventar.

## Qué hacemos

Portafolios web de creadoras de contenido UGC (videos para marcas). Hay dos tipos:

| Tipo | Para qué | Dónde vive | URL |
|---|---|---|---|
| **Plantilla** (V2…V25) | Diseño de muestra con modelos de ejemplo (Laura, Diana, Carolina), para la Librería de miiles.app | `public/ugc-vN/` | wearemiiles.com/ugc-vN/ |
| **Portafolio real** | La página de una creadora real que llenó el brief | `public/<nombre>/` (ej. `public/lucianasosa/`) | wearemiiles.com/<nombre>/ |

Un portafolio real **nunca** va a la Librería ni se llama `ugc-vN`.

## Orden de lectura

1. [01-flujo.md](01-flujo.md): el paso a paso, del brief a la página publicada.
2. [02-reglas.md](02-reglas.md): las reglas de diseño. Son obligatorias, y Manuel las fue dando una por una.
3. [03-ejemplos.md](03-ejemplos.md): el catálogo de lo que ya existe y desde cuál conviene partir.
4. [04-checklist.md](04-checklist.md): lo que se revisa antes de entregar.
5. [05-publicar.md](05-publicar.md): cómo se sube a wearemiiles.com. Normalmente lo hace Claude.
6. [prompt-inicio.md](prompt-inicio.md): el mensaje con el que Manuel te pasa un portafolio nuevo.

Documentos del repo que también aplican:
- `AGENTS.md`: reglas de diseño de todo wearemiiles.
- `docs/CONTEXTO-CLAUDE.md`: el historial de cada plantilla V2–V25, con su detalle completo.

## Cómo trabajamos juntos (para no pisarnos)

- Trabaja **solo en la carpeta del portafolio que te asignaron** (`public/<nombre>/` o `public/ugc-vN/`). No edites carpetas de otras plantillas: cópialas.
- Guarda con commits normales y **solo tus archivos**: `git add public/<nombre>` y luego commit y push a `main`. Nunca uses `git add -A`, `git reset --hard`, `git push --force` ni `git stash` sin nombre.
- **No publiques** en wearemiiles.com (rama `production`) ni en miiles.app a menos que Manuel lo pida. Cuando termines, avisa a Manuel: Claude revisa y publica.
- No escribas en `docs/BITACORA.md`. Manuel pidió dejar de usarla.
- Nunca pidas contraseñas ni tokens.
- Si dudas entre dos caminos, propón uno y explica por qué en una línea. No le des a Manuel una lista larga de opciones.

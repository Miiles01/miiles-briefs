/*
  Qué es Miiles: un solo lugar con la definición y las preguntas frecuentes.
  Lo usan la portada (React) y el plugin de SEO del build (HTML estático, datos estructurados y llms.txt),
  así lo que leen las personas, Google y las IAs dice exactamente lo mismo.
  Mantener alineado con miiles.app (misma descripción, mismas redes).
*/

export const SITE = "https://wearemiiles.com";
export const APP = "https://miiles.app";

export const REDES = [
  "https://www.instagram.com/miiles.studio/",
  "https://www.tiktok.com/@miiles.studio",
  "https://www.youtube.com/@MiilesAI/shorts",
];

/** La definición corta. Úsala igual en todos lados (web, app, redes, perfiles). */
export const DEFINICION =
  "Miiles es un estudio creativo y tecnológico de México: diseña marcas, sitios web y agentes con inteligencia artificial, y creó miiles.app, una plataforma con IA para creadores de contenido, diseñadores y creativos.";

export const SEO_HOME = {
  title: "Miiles · Estudio de marca, web e IA y creadores de miiles.app",
  description:
    "Miiles es un estudio creativo y tecnológico de México. Diseñamos marcas, sitios web y agentes con IA, y creamos miiles.app: portafolios, plantillas, animaciones y tableros con IA para creadores.",
};

export const APP_FUNCIONES = [
  {
    titulo: "Portafolios y páginas",
    texto: "Plantillas para armar tu portafolio de creadora o creador y publicarlo en wearemiiles.com/tu-usuario.",
  },
  {
    titulo: "Estudio de animaciones",
    texto: "Animaciones de video listas para copiar como prompt en Claude, ChatGPT, Gemini o Cursor, en vertical 9:16 y horizontal 16:9.",
  },
  {
    titulo: "Arquitectura algorítmica",
    texto: "Tableros para planear contenido con lo que funciona en TikTok, Reels y YouTube, con ayuda de la IA.",
  },
  {
    titulo: "Conector con tu IA",
    texto: "Conecta Miiles con Claude o ChatGPT para crear, guardar y publicar tus páginas desde el chat.",
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "¿Qué es Miiles?",
    a: DEFINICION,
  },
  {
    q: "¿Qué es miiles.app?",
    a: "Es la plataforma de Miiles para creadores de contenido, diseñadores y creativos. Reúne portafolios y plantillas, un estudio de animaciones de video que se copian como prompt para tu asistente de IA, tableros para planear contenido y un conector para usar Miiles desde Claude o ChatGPT.",
  },
  {
    q: "¿Qué hace el estudio Miiles?",
    a: "Diseñamos identidad de marca, desarrollamos sitios web y tiendas en línea, y construimos agentes y embudos con inteligencia artificial para marcas en México y Latinoamérica. Puedes ver los proyectos en wearemiiles.com/trabajo.",
  },
  {
    q: "¿Qué es wearemiiles.com?",
    a: "Es el sitio del estudio Miiles: aquí mostramos nuestro trabajo y aquí viven las páginas que los creadores publican con miiles.app, en direcciones como wearemiiles.com/tu-usuario.",
  },
  {
    q: "¿Miiles funciona con ChatGPT y Claude?",
    a: "Sí. Miiles tiene un conector (MCP) para Claude y ChatGPT: desde el chat puedes ver las plantillas, crear tu página, guardarla como borrador y publicarla cuando lo confirmes.",
  },
  {
    q: "¿Cuánto cuesta Miiles?",
    a: "Puedes crear tu cuenta gratis en miiles.app. Hay planes de pago para las funciones avanzadas; los precios están en miiles.app/es/precios.",
  },
];

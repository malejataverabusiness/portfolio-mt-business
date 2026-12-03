// Base de conocimiento del Laboratorio: todo lo que el asistente puede responder,
// armado con los mismos datos del sitio (trabajo, trayectoria y habilidades).
import { comunidad, educacion, experiencia, habilidades, idiomas } from "./perfil";
import { trabajo } from "./trabajo";

export type Entrada = {
  tipo: "proyecto" | "experiencia" | "habilidad" | "formacion";
  titulo: string;
  detalle: string;
  texto: string; // donde se busca
  href?: string;
};

export const conocimiento: Entrada[] = [
  ...trabajo.map((p) => ({
    tipo: "proyecto" as const,
    titulo: p.nombre,
    detalle: p.categoria,
    texto: `${p.nombre} ${p.categoria} ${p.resumen} ${p.tipo}`,
    href: p.href,
  })),
  ...experiencia.map((c) => ({
    tipo: "experiencia" as const,
    titulo: `${c.rol} · ${c.empresa}`,
    detalle: c.periodo,
    texto: `${c.rol} ${c.empresa} ${c.logros.join(" ")}`,
    href: "/sobre-mi#trayectoria",
  })),
  ...comunidad.map((c) => ({
    tipo: "experiencia" as const,
    titulo: `${c.rol} · ${c.nombre}`,
    detalle: c.periodo,
    texto: `${c.rol} ${c.nombre} ${c.texto}`,
    href: "/sobre-mi",
  })),
  ...habilidades.flatMap((g) =>
    g.items.map((item) => ({
      tipo: "habilidad" as const,
      titulo: item,
      detalle: g.grupo,
      texto: `${item} ${g.grupo}`,
    })),
  ),
  ...educacion.map((e) => ({
    tipo: "formacion" as const,
    titulo: e.titulo,
    detalle: e.lugar,
    texto: `${e.titulo} ${e.lugar}`,
    href: "/cv",
  })),
  ...idiomas.map((i) => ({
    tipo: "formacion" as const,
    titulo: `${i.idioma} ${i.nivel.toLowerCase()}`,
    detalle: "Idiomas",
    texto: `${i.idioma} ${i.nivel} idioma idiomas ingles english`,
    href: "/cv",
  })),
];

// Palabras que la gente usa y cómo aparecen en los datos.
export const sinonimos: Record<string, string[]> = {
  ux: ["ux", "experiencia de usuario", "usabilidad", "investigacion", "flujos"],
  ui: ["ui", "interfaz", "interfaces"],
  movil: ["movil", "react native", "app", "aplicacion", "celular"],
  app: ["app", "aplicacion", "movil", "react native"],
  web: ["web", "sitio", "sitios", "landing", "next.js"],
  ecommerce: ["e-commerce", "ecommerce", "tienda", "shopify"],
  frontend: ["frontend", "react", "next.js", "typescript", "html", "css"],
  front: ["frontend", "react", "next.js"],
  marca: ["marca", "branding", "identidad", "logo"],
  branding: ["branding", "marca", "identidad"],
  video: ["video", "audiovisual", "multimedia"],
  redes: ["redes", "social", "contenido", "posts"],
  sistema: ["sistema de diseno", "sistemas de diseno", "componentes", "tokens", "storybook"],
  ia: ["ia", "claude", "chatgpt", "cursor", "copilot", "inteligencia artificial"],
  lider: ["lider", "lidere", "liderazgo", "mentoree", "equipo"],
  liderazgo: ["lider", "lidere", "liderazgo", "mentoree"],
  ingles: ["ingles", "english"],
  b2b: ["b2b", "saas", "plataforma"],
  saas: ["saas", "b2b", "plataforma"],
  accesibilidad: ["accesibilidad", "wcag"],
};

export const sugerencias = [
  "¿Has diseñado apps móviles?",
  "Experiencia con sistemas de diseño",
  "¿Sabes React y Next.js?",
  "Proyectos de e-commerce",
  "¿Has liderado equipos?",
  "¿Trabajas en inglés?",
];

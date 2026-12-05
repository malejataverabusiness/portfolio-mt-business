// Base de conocimiento del Laboratorio: todo lo que el asistente puede responder,
// armado con los mismos datos del sitio (trabajo, trayectoria y habilidades).
import type { Idioma } from "@/lib/idioma";
import { perfilDe } from "./perfil";
import { trabajoDe } from "./trabajo";

export type Entrada = {
  tipo: "proyecto" | "experiencia" | "habilidad" | "formacion";
  titulo: string;
  detalle: string;
  texto: string; // donde se busca
  href?: string;
};

// Se arma en el idioma de la página; el texto de búsqueda incluye también el español,
// así una pregunta en cualquiera de los dos idiomas encuentra lo mismo.
export function conocimientoDe(idioma: Idioma): Entrada[] {
  const { comunidad, educacion, experiencia, habilidades, idiomas } = perfilDe(idioma);
  const trabajo = trabajoDe(idioma);
  const es = idioma === "en" ? perfilDe("es") : null;
  const trabajoEs = idioma === "en" ? trabajoDe("es") : null;
  return [
  ...trabajo.map((p) => ({
    tipo: "proyecto" as const,
    titulo: p.nombre,
    detalle: p.categoria,
    texto: `${p.nombre} ${p.categoria} ${p.resumen} ${p.tipo} ${trabajoEs ? `${trabajoEs.find((x) => x.slug === p.slug)?.resumen ?? ""}` : ""}`,
    href: p.href,
  })),
  ...experiencia.map((c, i) => ({
    tipo: "experiencia" as const,
    titulo: `${c.rol} · ${c.empresa}`,
    detalle: c.periodo,
    texto: `${c.rol} ${c.empresa} ${c.logros.join(" ")} ${es ? `${es.experiencia[i].rol} ${es.experiencia[i].logros.join(" ")}` : ""}`,
    href: "/sobre-mi#trayectoria",
  })),
  ...comunidad.map((c) => ({
    tipo: "experiencia" as const,
    titulo: `${c.rol} · ${c.nombre}`,
    detalle: c.periodo,
    texto: `${c.rol} ${c.nombre} ${c.texto}`,
    href: "/sobre-mi",
  })),
  ...habilidades.flatMap((g, k) =>
    g.items.map((item, j) => ({
      tipo: "habilidad" as const,
      titulo: item,
      detalle: g.grupo,
      texto: `${item} ${g.grupo} ${es ? `${es.habilidades[k].items[j] ?? ""} ${es.habilidades[k].grupo}` : ""}`,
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
    detalle: idioma === "en" ? "Languages" : "Idiomas",
    texto: `${i.idioma} ${i.nivel} idioma idiomas ingles english language languages spanish`,
    href: "/cv",
  })),
  ];
}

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
  // En inglés
  mobile: ["mobile", "movil", "react native", "app"],
  website: ["web", "website", "sitio", "landing"],
  brand: ["brand", "branding", "marca", "identity"],
  design: ["design", "diseno"],
  systems: ["design system", "sistema de diseno", "components", "componentes", "tokens", "storybook"],
  ai: ["ai", "claude", "chatgpt", "cursor", "copilot"],
  lead: ["lead", "led", "leadership", "mentored", "lider", "lidere"],
  led: ["lead", "led", "leadership", "mentored"],
  teams: ["lead", "led", "mentored", "team"],
  english: ["english", "ingles"],
  accessibility: ["accessibility", "accesibilidad", "wcag"],
  social: ["social", "redes", "content", "contenido"],
  store: ["e-commerce", "store", "tienda", "shopify"],
};

export const sugerenciasEn = [
  "Have you designed mobile apps?",
  "Experience with design systems",
  "Do you know React and Next.js?",
  "E-commerce projects",
  "Have you led teams?",
  "Do you work in English?",
];

export const sugerencias = [
  "¿Has diseñado apps móviles?",
  "Experiencia con sistemas de diseño",
  "¿Sabes React y Next.js?",
  "Proyectos de e-commerce",
  "¿Has liderado equipos?",
  "¿Trabajas en inglés?",
];

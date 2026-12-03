// Índice de todo el trabajo del sitio 2027.
// Reúne los proyectos del sitio anterior (data/projectsData.ts) y los casos nuevos,
// con un tipo para los filtros y un orden: lo más fuerte primero.
import { projectDetails, projectTranslations, projects } from "@/data/projectsData";
import { imagenesBehance, portadaEnAlta } from "./behance";

export type Tipo = "producto" | "web" | "marca" | "contenido";

export const tipos: { id: Tipo; nombre: string }[] = [
  { id: "producto", nombre: "Producto y UX/UI" },
  { id: "web", nombre: "Web" },
  { id: "marca", nombre: "Marca y gráfico" },
  { id: "contenido", nombre: "Contenido y redes" },
];

export type Proyecto = {
  slug: string;
  nombre: string;
  tipo: Tipo;
  categoria: string;
  resumen: string;
  imagen?: string;
  href: string; // página dentro del sitio
  behance?: string;
  destacado?: boolean;
  caso?: boolean; // caso de estudio completo (no ficha)
  pendiente?: string;
};

// Orden y tipo de cada proyecto. El orden es el que se ve en /trabajo.
const orden: [slug: string, tipo: Tipo][] = [
  // Casos completos
  ["santuario", "producto"],
  ["tiendapp", "producto"],
  ["petite-driver", "marca"],
  ["arala", "producto"],
  ["honeycomb", "producto"],
  // Producto y UX/UI
  ["grafty", "producto"],
  ["diseno-seccion-perfil", "producto"],
  ["diseno-interna-recetas", "producto"],
  // Web
  ["sitio-web-ecommerce", "web"],
  ["upcard", "web"],
  ["fundacion-oyeme", "web"],
  ["vista-global", "web"],
  ["diseno-teatro-virtual-fundacion-prolirica-de-antioquia", "web"],
  ["diseno-e-implementacion-de-landing-page", "web"],
  ["sitio-web-corez-inmobiliaria", "web"],
  ["hotel-parnassus", "web"],
  ["boamar-swimwear", "web"],
  ["cueros-velez-home", "web"],
  ["esensi", "web"],
  ["diseno-sitio-web-kaskey", "web"],
  ["sitio-web-rethinking-agency", "web"],
  ["sitio-web-juan-pablo-gomez", "web"],
  ["cabana-alpina", "web"],
  // Marca y gráfico
  ["la-bottega-verde", "marca"],
  ["eleden-candles-home-wellness", "marca"],
  ["mascothings-pet-furniture-store", "marca"],
  ["copper-home-store-branding", "marca"],
  ["signature-brand", "marca"],
  ["rebranding-bbr", "marca"],
  ["kotas", "marca"],
  ["gran-fondo-quindio-strongman", "marca"],
  ["diseno-editorial-para-proyecto-de-bien-social-ceff", "marca"],
  // Contenido y redes
  ["piezas-graficas-nova", "contenido"],
  ["posts-evento-the-carfest", "contenido"],
  ["social-media-design", "contenido"],
  ["email-marketing", "contenido"],
];

const nuevos: Record<string, Omit<Proyecto, "slug" | "tipo">> = {
  "petite-driver": {
    nombre: "Petite Driver",
    categoria: "Marca y contenido · proyecto propio",
    resumen: "Identidad, sistema visual y contenido de mi plataforma creativa sobre cultura automotriz.",
    imagen: "/sitio/petite-driver/manual/01.jpg",
    href: "/trabajo/petite-driver",
    caso: true,
    destacado: true,
  },
  arala: {
    nombre: "Arala",
    categoria: "Estrategia y producto · trabajo actual",
    resumen: "Lidero como voluntaria la recuperación de Arala, marca colombiana afectada por el terremoto de 2026.",
    href: "/trabajo/arala",
    caso: true,
    destacado: true,
    pendiente: "Material de Arala pendiente",
  },
  honeycomb: {
    nombre: "Honeycomb",
    categoria: "Sistema de diseño · proyecto propio",
    resumen: "Tokens, componentes y reglas del sistema con el que está hecho este sitio.",
    href: "/trabajo/honeycomb",
    caso: true,
  },
};

const casos: Record<string, Partial<Proyecto>> = {
  santuario: {
    href: "/trabajo/santuario",
    imagen: "/sitio/caso-santuario.png",
    resumen: "Refugio emocional en el celular: regulación inmediata, diario íntimo y compañía cálida. Proyecto propio, de punta a punta.",
    categoria: "App móvil · UX/UI + frontend",
  },
  tiendapp: {
    href: "/trabajo/tiendapp",
    imagen: "/sitio/caso-tiendapp.png",
    resumen: "Plataforma omnicanal de automatización comercial: sitio web, e-commerce, PIM, reportes BI y super app del vendedor.",
    categoria: "SaaS · Lead Design Engineer",
  },
};

function construir(): Proyecto[] {
  return orden.map(([slug, tipo]) => {
    if (nuevos[slug]) return { slug, tipo, ...nuevos[slug] };
    const base = projects.find((p) => p.slug === slug);
    if (!base) throw new Error(`Proyecto sin datos: ${slug}`);
    const es = projectTranslations[slug];
    const detalle = projectDetails[slug];
    return {
      slug,
      tipo,
      nombre: es?.title.es ?? base.title,
      categoria: detalle?.subtitle ?? es?.category.es ?? base.category,
      resumen: es?.description.es ?? base.description,
      imagen: portadaEnAlta(base.image),
      href: `/trabajo/${slug}`,
      behance: base.link?.includes("behance.net") ? base.link : undefined,
      destacado: "featured" in base ? Boolean(base.featured) : false,
      caso: slug in casos,
      ...casos[slug],
    };
  });
}

export const trabajo: Proyecto[] = construir();

// Fichas: proyectos con página /trabajo/[slug] generada desde los datos (no casos completos).
export const fichas = trabajo.filter((p) => !p.caso);

export function getFicha(slug: string) {
  const p = fichas.find((f) => f.slug === slug);
  if (!p) return null;
  const d = projectDetails[slug];
  return {
    ...p,
    descripcion: d?.description ?? p.resumen,
    rol: d?.role,
    herramientas: d?.technologies ?? [],
    claves: d?.features ?? [],
    // Galería en alta desde Behance; si no hay, la portada.
    galeria: imagenesBehance(slug).map((i, n) => ({ ...i, alt: `${p.nombre}, imagen ${n + 1}` })),
  };
}

// Índice de todo el trabajo del sitio 2027.
// Reúne los proyectos del sitio anterior (data/projectsData.ts) y los casos nuevos,
// con un tipo para los filtros y un orden: lo más fuerte primero.
import { projectDetails, projectTranslations, projects } from "@/data/projectsData";
import { anioBehance, imagenesBehance, portadaEnAlta } from "./behance";
import { fichasEn, tarjetasEn, tiposEn } from "./en/trabajo";
import type { Idioma } from "@/lib/idioma";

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
  anio?: number; // año de publicación en Behance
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
    categoria: "Proyecto propio · Marca y web",
    resumen: "Rebranding, manual de marca, sitio web, reels, prensa y analítica de mi plataforma sobre cultura automotriz.",
    imagen: "/sitio/petite-driver/web/inicio.jpg",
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
    resumen: "Concepto, abeja reina, color, tipografía, íconos y componentes del sistema con el que está hecho este sitio.",
    imagen: "/sitio/honeycomb/portada.webp",
    href: "/trabajo/honeycomb",
    caso: true,
  },
};

const casos: Record<string, Partial<Proyecto>> = {
  santuario: {
    href: "/trabajo/santuario",
    imagen: "/sitio/caso-santuario.png",
    resumen: "Refugio emocional en el celular: regulación inmediata, diario íntimo y compañía cálida, de la investigación al código.",
    categoria: "Proyecto propio · App móvil",
  },
  tiendapp: {
    href: "/trabajo/tiendapp",
    imagen: "/sitio/caso-tiendapp.png",
    resumen: "Plataforma omnicanal de automatización comercial: sitio web, e-commerce, PIM, reportes BI y super app del vendedor.",
    categoria: "SaaS · Lead Design Engineer",
  },
};

// Cómo se presenta cada proyecto en las tarjetas: nombre corto, categoría (sector · disciplina),
// una frase y, si la portada de Behance no sirve, otra imagen del proyecto. Revisado el 2026-12-03.
const presentacion: Record<string, { nombre: string; categoria: string; resumen: string; portada?: string }> = {
  "grafty": { nombre: "Grafty", categoria: "App móvil · UX/UI", resumen: "Concepto de app para pizarras colaborativas e ilustración en vivo entre equipos creativos." },
  "diseno-seccion-perfil": { nombre: "Perfil de usuario", categoria: "Web y móvil · UX/UI", resumen: "Arquitectura y diseño de la sección de perfil de una plataforma colaborativa para creativos." },
  "diseno-interna-recetas": { nombre: "Página de recetas", categoria: "Web · UX/UI", resumen: "La página interna de una plataforma de cocina, pensada para leerse mientras se cocina." },
  "sitio-web-ecommerce": { nombre: "E-commerce de alimentos", categoria: "Web · UX/UI", resumen: "Catálogo, ficha de producto y compra de una tienda en línea, de la arquitectura a la interfaz." },
  "upcard": { nombre: "UpCard", categoria: "Fintech · Landing page", resumen: "Landing de tarjetas corporativas para startups, escrita y diseñada para convertir." },
  "fundacion-oyeme": { nombre: "Fundación Óyeme", categoria: "Web accesible · Diseño y desarrollo", resumen: "Sitio de la fundación de Medellín que acompaña a niñas, niños y jóvenes con discapacidad auditiva.", portada: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/6c4bc254515205.596654f908865.jpg" },
  "vista-global": { nombre: "Vista Global", categoria: "Logística · Diseño y front-end", resumen: "Sitio de una empresa de carga aérea y marítima, con cotizador de envíos." },
  "diseno-teatro-virtual-fundacion-prolirica-de-antioquia": { nombre: "Teatro virtual Prolírica", categoria: "Cultura · Diseño y front-end", resumen: "El teatro en línea de Prolírica de Antioquia, para llevar su ópera a casa durante la pandemia." },
  "diseno-e-implementacion-de-landing-page": { nombre: "Landing de servicios", categoria: "Web · Diseño y desarrollo", resumen: "Landing corporativa para servicios tecnológicos: rápida, responsive y lista para buscadores." },
  "sitio-web-corez-inmobiliaria": { nombre: "Corez Inmobiliaria", categoria: "Inmobiliaria · UX/UI", resumen: "Portal de propiedades con filtros, mapa y una ficha clara para cada inmueble.", portada: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/73df19149696815.62ebe2e8c17a7.png" },
  "hotel-parnassus": { nombre: "Hotel Parnassus", categoria: "Hotelería · Marca y web", resumen: "Concepto visual, marca y sitio web para un hotel." },
  "boamar-swimwear": { nombre: "Boamar Swimwear", categoria: "Moda · E-commerce", resumen: "Rediseño de la tienda en línea de una marca de vestidos de baño." },
  "cueros-velez-home": { nombre: "Vélez Home", categoria: "Moda y hogar · E-commerce", resumen: "Concepto del inicio de la tienda de Vélez Home, la línea de hogar de Cueros Vélez." },
  "esensi": { nombre: "Esensi", categoria: "Bienestar · Marca y e-commerce", resumen: "Identidad y tienda en línea de una marca de aceites esenciales y aromaterapia." },
  "diseno-sitio-web-kaskey": { nombre: "Kaskey", categoria: "Arquitectura · Web", resumen: "Portafolio web de un estudio de arquitectura e interiorismo, con la fotografía al frente." },
  "sitio-web-rethinking-agency": { nombre: "Rethinking Agency", categoria: "Agencia · Web", resumen: "Rediseño del sitio de una agencia creativa, en modo oscuro y con el portafolio como protagonista." },
  "sitio-web-juan-pablo-gomez": { nombre: "Juan Pablo Gómez", categoria: "Fotografía · Web", resumen: "Portafolio web de un fotógrafo profesional, con imágenes a gran formato." },
  "cabana-alpina": { nombre: "Cabaña Alpina", categoria: "Alpina · Marca y UX/UI", resumen: "Experiencia digital de la Cabaña Alpina de Sopó, el pueblo donde nació Alpina." },
  "la-bottega-verde": { nombre: "La Bottega Verde", categoria: "Alimentos · Marca y e-commerce", resumen: "Marca y tienda en línea de un mercado de alimentos naturales y productos sin residuos." },
  "eleden-candles-home-wellness": { nombre: "Eleden", categoria: "Hogar · Dirección de arte y empaque", resumen: "Marca, empaque y fotografía de una línea de velas y bienestar en casa." },
  "mascothings-pet-furniture-store": { nombre: "Mascothings", categoria: "Mascotas · Marca e ilustración", resumen: "Marca, ilustraciones y tienda en línea de muebles para mascotas." },
  "copper-home-store-branding": { nombre: "Copper Home Store", categoria: "Decoración · Identidad y empaque", resumen: "Identidad y empaque de una tienda de decoración de interiores." },
  "signature-brand": { nombre: "Signature Brand", categoria: "Consultoría · Identidad", resumen: "Identidad corporativa completa, con su manual de marca." },
  "rebranding-bbr": { nombre: "BBR", categoria: "Distribución · Rebranding", resumen: "Rebranding de una distribuidora: logotipo renovado, ilustración y papelería." },
  "kotas": { nombre: "+Kotas", categoria: "Marca · Web y gráfico", resumen: "Identidad, sitio web y piezas gráficas de +Kotas." },
  "gran-fondo-quindio-strongman": { nombre: "Gran Fondo Quindío", categoria: "Deporte · Marca de evento", resumen: "Marca, uniformes y piezas de una carrera de ciclismo de ruta en el Quindío." },
  "diseno-editorial-para-proyecto-de-bien-social-ceff": { nombre: "Cartillas CEFF", categoria: "Editorial · Ilustración", resumen: "Ilustración y diagramación de cartillas educativas para un proyecto ambiental de bien social." },
  "piezas-graficas-nova": { nombre: "Nova", categoria: "Moda · Campañas digitales", resumen: "Piezas y plantillas de campaña para una marca de moda." },
  "posts-evento-the-carfest": { nombre: "The Carfest", categoria: "Evento · Redes e impresos", resumen: "Campaña de redes e impresos para The Carfest, el evento de carros de las fiestas de Sabaneta." },
  "social-media-design": { nombre: "Social media", categoria: "Varias marcas · Redes", resumen: "Selección de carruseles, anuncios y lanzamientos para redes de varias marcas." },
  "email-marketing": { nombre: "Email marketing", categoria: "Campañas · HTML", resumen: "Plantillas de correo en HTML con jerarquía clara y llamados a la acción." },
};

function presentar(slug: string): Partial<Proyecto> {
  const x = presentacion[slug];
  if (!x) return {};
  const { portada, ...resto } = x;
  return portada ? { ...resto, imagen: portada } : resto;
}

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
      anio: anioBehance(base.link),
      destacado: "featured" in base ? Boolean(base.featured) : false,
      caso: slug in casos,
      ...casos[slug],
      ...presentar(slug),
    };
  });
}

export const trabajo: Proyecto[] = construir();

// Lista en el idioma pedido: en inglés cambian nombre, categoría y frase de cada tarjeta.
export function trabajoDe(idioma: Idioma): Proyecto[] {
  if (idioma !== "en") return trabajo;
  return trabajo.map((p) => ({ ...p, ...tarjetasEn[p.slug] }));
}

export function tiposDe(idioma: Idioma) {
  return idioma === "en" ? tipos.map((t) => ({ ...t, nombre: tiposEn[t.id] ?? t.nombre })) : tipos;
}

// Lo que se muestra en tarjetas: solo proyectos con imagen (Arala entra cuando tenga material).
export const conPortada = trabajo.filter((p) => p.imagen);
export const conPortadaDe = (idioma: Idioma) => trabajoDe(idioma).filter((p) => p.imagen);

// Fichas: proyectos con página /trabajo/[slug] generada desde los datos (no casos completos).
export const fichas = trabajo.filter((p) => !p.caso);

export function getFicha(slug: string, idioma: Idioma = "es") {
  const p = trabajoDe(idioma).find((f) => f.slug === slug && !f.caso);
  if (!p) return null;
  const d = projectDetails[slug];
  const en = idioma === "en" ? fichasEn[slug] : undefined;
  return {
    ...p,
    descripcion: en?.descripcion ?? (idioma === "en" ? p.resumen : d?.description ?? p.resumen),
    rol: en?.rol ?? (idioma === "en" ? undefined : d?.role),
    herramientas: d?.technologies ?? [],
    claves: en ? (d?.features ?? []).map((f, i) => ({ ...f, ...en.claves[i] })) : idioma === "en" ? [] : d?.features ?? [],
    // Galería en alta desde Behance; si no hay, la portada.
    galeria: imagenesBehance(slug).map((i, n) => ({ ...i, alt: idioma === "en" ? `${p.nombre}, image ${n + 1}` : `${p.nombre}, imagen ${n + 1}` })),
  };
}

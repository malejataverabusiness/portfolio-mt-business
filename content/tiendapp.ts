// Caso TiendApp: plataforma y sus 5 productos. Textos tomados del sitio anterior, ajustados a primera persona.
import type { Idioma } from "@/lib/idioma";
import { productosEn, tiendappEn } from "./en/tiendapp";
export type Funcion = { icono: string; titulo: string; texto: string };

export type ProductoTiendApp = {
  slug: string;
  nombre: string;
  lema: string;
  icono: string;
  resumen: string;
  descripcion: string;
  rol: string;
  herramientas: string[];
  enlace: string;
  imagen: { src: string; alt: string };
  funciones: Funcion[];
};

export const tiendapp = {
  nombre: "TiendApp",
  lema: "Plataforma omnicanal de automatización comercial",
  intro:
    "TiendApp une e-commerce, una super app para la fuerza de ventas, supervisión, gestión de productos y fidelización. Como Lead Design Engineer dirigí el equipo de UI/UX, diseñé el sitio corporativo y la experiencia de sus productos digitales, y construí interfaces web y móviles.",
  datos: [
    { etiqueta: "Mi rol", valor: "Lead Design Engineer" },
    { etiqueta: "Periodo", valor: "Nov 2022 – Sep 2025" },
    { etiqueta: "Alcance", valor: "Sitio web + 4 productos" },
    { etiqueta: "Stack", valor: "Figma, Next.js, React Native, Odoo" },
  ],
  enlace: "https://www.tiendapp.co/",
  responsabilidades: [
    { icono: "groups", titulo: "Dirigí UI/UX", texto: "Lideré el equipo de diseño y la estrategia de producto: investigación, pruebas de usabilidad y experimentos A/B para validar decisiones." },
    { icono: "account_tree", titulo: "Diseñé los recorridos", texto: "Prototipé y optimicé los recorridos de punta a punta y la arquitectura de interfaz en web y móvil." },
    { icono: "widgets", titulo: "Escalé el sistema de diseño", texto: "Construí y mantuve el sistema de diseño y la librería de componentes, como puente entre diseño e ingeniería." },
    { icono: "code", titulo: "Construí", texto: "Apps móviles en React Native y plataformas web en Next.js y TypeScript, cuidando carga, mantenimiento y respuesta." },
  ] as Funcion[],
};

const img = (ruta: string) => `https://www.tiendapp.co/web/image/${ruta}`;

export const productos: ProductoTiendApp[] = [
  {
    slug: "sitio-web",
    nombre: "Sitio web TiendApp",
    lema: "Diseño web corporativo",
    icono: "language",
    resumen: "El sitio corporativo, pensado para explicar la plataforma y llevar a la conversión.",
    descripcion:
      "Diseñé e implementé el sitio corporativo de TiendApp para comunicar la propuesta de valor de la plataforma y de cada producto. Lo construí sobre Odoo Website Builder con HTML y CSS personalizados.",
    rol: "Diseño UI/UX e implementación web",
    herramientas: ["Odoo Website Builder", "HTML", "CSS", "SEO", "Google Analytics"],
    enlace: "https://www.tiendapp.co/",
    imagen: { src: "/tiendapp/sitio-web.png", alt: "Inicio del sitio web de TiendApp" },
    funciones: [
      { icono: "devices", titulo: "Responsivo", texto: "Experiencia adaptada a escritorio, tableta y celular." },
      { icono: "conversion_path", titulo: "Pensado para convertir", texto: "Arquitectura de información y llamados a la acción que guían al visitante." },
      { icono: "search", titulo: "SEO", texto: "Estructura semántica, metadatos y contenido para buscadores." },
      { icono: "hub", titulo: "Productos conectados", texto: "Una página para cada producto, enlazada desde la navegación principal." },
    ],
  },
  {
    slug: "super-app-vendedor",
    nombre: "Super App Vendedor",
    lema: "App móvil para equipos comerciales",
    icono: "phone_android",
    resumen: "Pedidos, rutas y recomendaciones con IA para vendedores en campo, incluso sin conexión.",
    descripcion:
      "App móvil para equipos comerciales: tomar pedidos, gestionar rutas de visita, recibir recomendaciones de productos y trabajar sin conexión en campo.",
    rol: "Diseño UI/UX",
    herramientas: ["Figma", "UI/UX", "App móvil", "IA"],
    enlace: "https://www.tiendapp.co/super-app-vendedor",
    imagen: { src: img("2089-8a03e6d2/mockup-sav.svg"), alt: "Pantallas de la Super App Vendedor" },
    funciones: [
      { icono: "recommend", titulo: "Recomendaciones", texto: "Sugerencias según historial de compras, temporada y cliente." },
      { icono: "location_on", titulo: "Rutas", texto: "Geolocalización, rutas de visita y registro de cobertura." },
      { icono: "wifi_off", titulo: "Sin conexión", texto: "Funciona sin internet y sincroniza al recuperar señal." },
      { icono: "receipt_long", titulo: "Toma de pedidos", texto: "Captura ágil con inventario y condiciones comerciales al día." },
      { icono: "inventory", titulo: "Catálogo digital", texto: "Productos con fotos, precios, disponibilidad y promociones." },
      { icono: "monitoring", titulo: "Torre de control", texto: "Panel para gerentes con la fuerza de ventas en tiempo real." },
    ],
  },
  {
    slug: "e-commerce",
    nombre: "E-commerce B2B y B2C",
    lema: "Comercio electrónico omnicanal",
    icono: "shopping_cart",
    resumen: "Ventas B2B y B2C en un solo lugar, con WhatsApp, lealtad y billetera virtual.",
    descripcion:
      "Plataforma que une ventas B2B y B2C en un mismo ecosistema, con venta conversacional por WhatsApp, programa de lealtad con billetera virtual y publicidad segmentada.",
    rol: "Diseño UI/UX",
    herramientas: ["Figma", "UI/UX", "E-commerce", "WhatsApp API"],
    enlace: "https://www.tiendapp.co/e-commerce",
    imagen: { src: img("2062-e10f14f4/mockup-e-comm%20%281%29.svg"), alt: "E-commerce B2B y B2C de TiendApp" },
    funciones: [
      { icono: "storefront", titulo: "Omnicanal", texto: "Una experiencia de compra en web, celular, WhatsApp y tienda." },
      { icono: "chat", titulo: "WhatsApp Commerce", texto: "Catálogo, carrito y pago dentro de la conversación." },
      { icono: "loyalty", titulo: "Lealtad", texto: "Puntos, recompensas y billetera virtual para volver a comprar." },
      { icono: "tune", titulo: "Reglas B2B", texto: "Precios por cliente, crédito y flujos de aprobación." },
    ],
  },
  {
    slug: "reportes-bi",
    nombre: "Reportes BI",
    lema: "Inteligencia de negocio",
    icono: "bar_chart",
    resumen: "Tableros por rol para convertir ventas, inventario y operación en decisiones.",
    descripcion:
      "Módulo de inteligencia de negocio sobre Power BI: tableros por rol y un repositorio de datos unificado para tomar decisiones.",
    rol: "Diseño UI/UX",
    herramientas: ["Figma", "UI/UX", "Power BI", "Visualización de datos"],
    enlace: "https://www.tiendapp.co/reportes-bi",
    imagen: { src: img("2086-2f56c895/mockup-bi-analytics.svg"), alt: "Tablero de Reportes BI de TiendApp" },
    funciones: [
      { icono: "dashboard", titulo: "Tableros por rol", texto: "Los indicadores que importan a cada nivel de la empresa." },
      { icono: "pie_chart", titulo: "Visualización", texto: "Gráficos, mapas de calor y tablas para explorar los datos." },
      { icono: "filter_alt", titulo: "Filtros", texto: "Por región, producto, vendedor y periodo." },
      { icono: "schedule", titulo: "Reportes automáticos", texto: "Envío periódico a quien los necesita." },
    ],
  },
  {
    slug: "pim",
    nombre: "PIM",
    lema: "Información de producto centralizada",
    icono: "inventory_2",
    resumen: "Un solo lugar para catálogos, atributos e imágenes, sincronizado con todos los canales.",
    descripcion:
      "Sistema para administrar la información de productos: catálogos, atributos, imágenes y descripciones desde un solo lugar, sincronizados con cada canal de venta.",
    rol: "Diseño UI/UX",
    herramientas: ["Figma", "UI/UX", "Gestión de datos"],
    enlace: "https://www.tiendapp.co/pim",
    imagen: { src: img("1993-1d1c9594/imagen-PIM%20%281%29.svg"), alt: "Administrador de información de productos de TiendApp" },
    funciones: [
      { icono: "database", titulo: "Datos en un lugar", texto: "Descripciones, precios, imágenes y atributos centralizados." },
      { icono: "sync", titulo: "Sincronización", texto: "Cambios que llegan solos al e-commerce, la app y la tienda." },
      { icono: "verified", titulo: "Aprobación", texto: "Revisión antes de publicar cambios." },
      { icono: "history", titulo: "Historial", texto: "Registro de cambios con opción de revertir." },
    ],
  },
];

// Caso y productos en el idioma pedido.
export function tiendappDe(idioma: Idioma) {
  if (idioma !== "en") return tiendapp;
  return {
    ...tiendapp,
    ...tiendappEn,
    responsabilidades: tiendapp.responsabilidades.map((r, i) => ({ ...r, ...tiendappEn.responsabilidades[i] })),
  };
}

export function productosDe(idioma: Idioma): ProductoTiendApp[] {
  if (idioma !== "en") return productos;
  return productos.map((p, i) => {
    const { alt, funciones, ...en } = productosEn[i];
    return {
      ...p,
      ...en,
      imagen: { ...p.imagen, alt },
      funciones: p.funciones.map((f, k) => ({ ...f, ...funciones[k] })),
    };
  });
}

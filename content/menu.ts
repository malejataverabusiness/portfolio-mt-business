// Menú principal del sitio 2027: secciones, su descripción corta y sus atajos.
type Texto = { es: string; en: string };

export type Atajo = { nombre: Texto; href: string; hrefEn?: string; nota?: Texto; externo?: boolean };
export type Seccion = {
  nombre: Texto;
  href: string;
  icono: string; // Material Symbols
  descripcion: Texto;
  atajos: Atajo[];
};

export const secciones: Seccion[] = [
  {
    nombre: { es: "Trabajo", en: "Work" },
    href: "/trabajo",
    icono: "grid_view",
    descripcion: { es: "Casos completos y todo el portafolio", en: "Full case studies and the whole portfolio" },
    atajos: [
      { nombre: { es: "Santuario App", en: "Santuario App" }, href: "/trabajo/santuario", nota: { es: "Producto propio · UX/UI + código", en: "Own product · UX/UI + code" } },
      { nombre: { es: "Petite Driver", en: "Petite Driver" }, href: "/trabajo/petite-driver", nota: { es: "Marca, web y contenido", en: "Brand, web and content" } },
      { nombre: { es: "TiendApp", en: "TiendApp" }, href: "/trabajo/tiendapp", nota: { es: "SaaS omnicanal · 2022–2025", en: "Omnichannel SaaS · 2022–2025" } },
      { nombre: { es: "Honeycomb", en: "Honeycomb" }, href: "/trabajo/honeycomb", nota: { es: "El rebranding de mtb labs", en: "The mtb labs rebrand" } },
    ],
  },
  {
    nombre: { es: "Sobre mí", en: "About" },
    href: "/sobre-mi",
    icono: "person",
    descripcion: { es: "Quién soy, cómo trabajo y mi trayectoria", en: "Who I am, how I work and my path" },
    atajos: [
      { nombre: { es: "Mi historia", en: "My story" }, href: "/sobre-mi" },
      { nombre: { es: "Trayectoria desde 2012", en: "Path since 2012" }, href: "/sobre-mi#trayectoria" },
    ],
  },
  {
    nombre: { es: "CV", en: "Résumé" },
    href: "/cv",
    icono: "description",
    descripcion: { es: "Experiencia, estudios y PDF descargable", en: "Experience, education and a downloadable PDF" },
    atajos: [
      { nombre: { es: "Ver en la web", en: "View online" }, href: "/cv" },
      { nombre: { es: "Descargar PDF", en: "Download PDF" }, href: "/descargas/CV-Maria-Alejandra-Tavera-ES.pdf", hrefEn: "/descargas/CV-Maria-Alejandra-Tavera-EN.pdf", externo: true },
    ],
  },
  {
    nombre: { es: "Contacto", en: "Contact" },
    href: "/contacto",
    icono: "mail",
    descripcion: { es: "Agenda una llamada o escríbeme", en: "Book a call or write to me" },
    atajos: [
      { nombre: { es: "Agenda 30 min", en: "Book 30 min" }, href: "https://cal.com/maria-alejandra-tavera-ie3cqq", externo: true },
      { nombre: { es: "Escríbeme", en: "Write to me" }, href: "/contacto" },
    ],
  },
];

// Casos con imagen para el panel de Trabajo.
export const casosMenu = [
  { slug: "santuario", nombre: "Santuario App", nota: { es: "Producto propio", en: "Own product" }, src: "/sitio/caso-santuario.png" },
  { slug: "petite-driver", nombre: "Petite Driver", nota: { es: "Marca, web y contenido", en: "Brand, web and content" }, src: "/sitio/petite-driver/web/inicio.jpg" },
  { slug: "tiendapp", nombre: "TiendApp", nota: { es: "SaaS omnicanal", en: "Omnichannel SaaS" }, src: "/sitio/caso-tiendapp.png" },
];

// Contenido central del sitio 2027. Lo marcado PENDIENTE espera material de María.
export const sitio = {
  nombre: "María Alejandra Tavera",
  rol: "Design Engineer",
  ciudad: "Medellín, Colombia",
  rolLargo: { es: "Design Engineer · Diseño de producto UX/UI + frontend", en: "Design Engineer · UX/UI product design + frontend" },
  zona: "GMT-5",
  correo: "mt.developerdesigner@gmail.com", // luego hola@mtblabs.co
  agenda: "https://cal.com/maria-alejandra-tavera-ie3cqq",
  cv: "/cv",
  redes: [
    { nombre: "LinkedIn", url: "https://www.linkedin.com/in/maria-tavera" }, // PENDIENTE: confirmar perfil nuevo
    { nombre: "Behance", url: "https://www.behance.net/mtblabs" },
    { nombre: "GitHub", url: "https://github.com/malejataverabusiness" },
    { nombre: "Instagram", url: "https://www.instagram.com/mtb_labs" },
  ],
  menu: [
    { nombre: "Trabajo", en: "Work", href: "/trabajo" },
    { nombre: "Sobre mí", en: "About", href: "/sobre-mi" },
    { nombre: "CV", en: "Résumé", href: "/cv" },
    { nombre: "Contacto", en: "Contact", href: "/contacto" },
  ],
  empresas: ["Arala", "TiendApp", "Alpina", "Samsung", "SproutLoud", "El Colombiano", "Grupo Éxito", "Yuxi Global"],
  // Marcas de los proyectos del portafolio (Behance).
  marcas: ["Fundación Óyeme", "Prolírica de Antioquia", "Cueros Vélez", "Cabaña Alpina", "Corez Inmobiliaria", "Hotel Parnassus", "Boamar Swimwear", "Kaskey", "La Bottega Verde", "Grafty", "Esensi", "+Kotas", "Vista Global", "Copper Home Store", "Eleden", "BBR", "Mascothings", "Nova", "UpCard", "Rethinking Agency", "The Carfest", "Gran Fondo Quindío", "CEFF"],
} as const;

export type Caso = {
  slug: string;
  nombre: string;
  etiqueta: string;
  resumen: string;
  etiquetas: string[];
  imagen?: { src: string; alt: string };
  pendiente?: string;
};

export const casosDestacados: Caso[] = [
  {
    slug: "santuario",
    nombre: "Santuario App",
    etiqueta: "Proyecto propio · UX/UI + frontend",
    resumen:
      "Un refugio emocional en el celular: regulación inmediata, diario íntimo y compañía cálida. La investigué, la diseñé y la construí de punta a punta.",
    etiquetas: ["App móvil", "React", "TypeScript", "Investigación"],
    imagen: { src: "/sitio/caso-santuario.png", alt: "Pantalla SOS de Santuario App en un celular sobre una mesa" },
  },
  {
    slug: "petite-driver",
    nombre: "Petite Driver",
    etiqueta: "Proyecto propio · Marca, web y contenido",
    resumen:
      "Mi plataforma creativa sobre cultura automotriz: rebranding y manual de marca, sitio web del wireframe al código, reels, prensa y analítica.",
    etiquetas: ["Branding", "UX/UI", "Next.js", "Audiovisual"],
    imagen: { src: "/sitio/petite-driver/web/inicio.jpg", alt: "Inicio del sitio web de Petite Driver con un BMW de noche" },
  },
  {
    slug: "tiendapp",
    nombre: "TiendApp",
    etiqueta: "Lead Design Engineer · 2022–2025",
    resumen:
      "Plataforma omnicanal de automatización comercial: sitio web, e-commerce B2B, PIM, reportes BI y la super app del vendedor.",
    etiquetas: ["SaaS", "Sistema de diseño", "Next.js", "React Native"],
    imagen: { src: "/sitio/caso-tiendapp.png", alt: "Inicio del sitio web de TiendApp con la super app del vendedor" },
  },
];

export const oficios = [
  {
    icono: "design_services",
    titulo: { es: "Diseño", en: "Design" },
    texto: {
      es: "Investigación, flujos, interfaz y sistemas de diseño en Figma, pensados para crecer sin desordenarse.",
      en: "Research, flows, interfaces and design systems in Figma, made to grow without falling apart.",
    },
  },
  {
    icono: "code",
    titulo: { es: "Código", en: "Code" },
    texto: {
      es: "JavaScript, TypeScript, HTML, CSS y PHP, con React, Next.js, React Native y Angular. Lo que diseño lo construyo yo, accesible y rápido.",
      en: "JavaScript, TypeScript, HTML, CSS and PHP, with React, Next.js, React Native and Angular. I build what I design myself, accessible and fast.",
    },
  },
  {
    icono: "movie",
    titulo: { es: "Historia", en: "Story" },
    texto: {
      es: "Audiovisual, gráfico y marketing para que el producto se entienda y den ganas de usarlo.",
      en: "Video, graphics and marketing so people understand the product and want to use it.",
    },
  },
];

export const hitos = [
  { anio: { es: "2012", en: "2012" }, lugar: "Yuxi Global", rol: { es: "EPUB y diseño multimedia", en: "EPUB and multimedia design" } },
  { anio: { es: "2015", en: "2015" }, lugar: "ITA LATAM · El Colombiano", rol: { es: "Diseño interactivo y frontend", en: "Interactive design and frontend" } },
  { anio: { es: "2018", en: "2018" }, lugar: "Samsung", rol: { es: "Contenido y frontend e-commerce", en: "E-commerce content and frontend" } },
  { anio: { es: "2020", en: "2020" }, lugar: "Alpina", rol: { es: "Frontend senior y UI", en: "Senior frontend and UI" } },
  { anio: { es: "2022", en: "2022" }, lugar: "TiendApp", rol: { es: "Lead Design Engineer", en: "Lead Design Engineer" } },
  { anio: { es: "Hoy", en: "Today" }, lugar: "mtb labs · Arala", rol: { es: "Design Engineer", en: "Design Engineer" } },
];

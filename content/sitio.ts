// Contenido central del sitio 2027. Lo marcado PENDIENTE espera material de María.
export const sitio = {
  nombre: "María Alejandra Tavera",
  rol: "Design Engineer",
  ciudad: "Medellín, Colombia",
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
    { nombre: "Trabajo", href: "/trabajo" },
    { nombre: "Sobre mí", href: "/sobre-mi" },
    { nombre: "CV", href: "/cv" },
    { nombre: "Contacto", href: "/contacto" },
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
    titulo: "Diseño",
    texto: "Investigación, flujos, interfaz y sistemas de diseño en Figma, pensados para crecer sin desordenarse.",
  },
  {
    icono: "code",
    titulo: "Código",
    texto: "JavaScript, TypeScript, HTML, CSS y PHP, con React, Next.js, React Native y Angular. Lo que diseño lo construyo yo, accesible y rápido.",
  },
  {
    icono: "movie",
    titulo: "Historia",
    texto: "Audiovisual, gráfico y marketing para que el producto se entienda y den ganas de usarlo.",
  },
];

export const hitos = [
  { anio: "2012", lugar: "Yuxi Global", rol: "EPUB y diseño multimedia" },
  { anio: "2015", lugar: "ITA LATAM · El Colombiano", rol: "Diseño interactivo y frontend" },
  { anio: "2018", lugar: "Samsung", rol: "Contenido y frontend e-commerce" },
  { anio: "2020", lugar: "Alpina", rol: "Frontend senior y UI" },
  { anio: "2022", lugar: "TiendApp", rol: "Lead Design Engineer" },
  { anio: "Hoy", lugar: "mtb labs · Arala", rol: "Design Engineer" },
];

// Trayectoria, habilidades y formación. Fuente: CV maestro 2026 (rebranding/cv_es.html).
import { mezclar, type Idioma } from "@/lib/idioma";
import { bioEn, comunidadEn, educacionEn, experienciaEn, habilidadesEn, idiomasEn } from "./en/perfil";
export const bio = [
  "Soy Design Engineer: investigo, diseño la interfaz, la construyo en código de producción y la comunico. Trabajo desde 2012 entre el diseño y el código, convirtiendo necesidades de negocio en productos digitales que la gente entiende y usa.",
  "He entregado más de 100 sitios y 20 aplicaciones para marcas como Samsung y Alpina, y lideré UI/UX y frontend de productos B2B y B2C en TiendApp. Vengo de la publicidad y la producción multimedia, por eso me importa tanto cómo se cuenta un producto como cómo funciona.",
  "Vivo en Medellín. Lidero la comunidad local de la Interaction Design Foundation y, como voluntaria, la recuperación de Arala.",
];

export const cifras = [
  { valor: "2012", etiqueta: "diseñando y programando desde" },
  { valor: "100+", etiqueta: "sitios web entregados" },
  { valor: "20+", etiqueta: "aplicaciones" },
];

export type Cargo = {
  empresa: string;
  periodo: string;
  rol: string;
  logros: string[];
};

export const experiencia: Cargo[] = [
  {
    empresa: "mtb labs",
    periodo: "Sep 2025 – hoy",
    rol: "Design Engineer independiente",
    logros: [
      "Diseño y construyo productos web de punta a punta, de la investigación y la interfaz al código en producción.",
      "Creo sistemas de diseño, componentes reutilizables y arquitecturas frontend en React, Next.js y TypeScript.",
      "Uso flujos de diseño a código asistidos por IA e integro sitios con CMS, CRM y ERP.",
    ],
  },
  {
    empresa: "Petite Driver",
    periodo: "2021 – hoy",
    rol: "Creadora de contenido y directora de marca",
    logros: [
      "Construí sola toda la marca: identidad, manual, sitio web en React, correo, redes y contenido audiovisual.",
      "Planeo, grabo y edito el contenido, y desarrollo colaboraciones con marcas.",
      "Acreditada como medio digital de prensa en el Salón Internacional del Automóvil de Bogotá 2026.",
    ],
  },
  {
    empresa: "TiendApp",
    periodo: "Nov 2022 – Sep 2025",
    rol: "Líder de diseño de producto y frontend",
    logros: [
      "Lideré UI/UX y frontend de productos web, móviles y e-commerce B2B y B2C.",
      "Construí y escalé el sistema de diseño y una librería de componentes en TypeScript compartida por diseño y desarrollo.",
      "Desarrollé interfaces en React y React Native con foco en accesibilidad, rendimiento y fidelidad al diseño.",
      "Mentoreé a diseñadores y desarrolladores frontend y definí estándares de UX, componentes y calidad de código.",
    ],
  },
  {
    empresa: "Freelance",
    periodo: "Mar 2022 – Sep 2022",
    rol: "Diseñadora y desarrolladora web",
    logros: ["Diseñé y desarrollé sitios web e identidades corporativas para marcas, del concepto visual al lanzamiento."],
  },
  {
    empresa: "Alpina · vía Julius Connected 2 Grow",
    periodo: "Mar 2020 – Feb 2022",
    rol: "Líder frontend y diseñadora UI",
    logros: [
      "Diseñé y desarrollé sitios, landing pages y campañas de email alineadas con mercadeo y marca.",
      "Traduje requerimientos de negocio en flujos, wireframes e interfaces responsive, y apoyé lanzamientos de producto.",
      "Usé analítica para mejorar rendimiento, accesibilidad y conversión.",
    ],
  },
  {
    empresa: "SproutLoud",
    periodo: "Abr 2019 – Oct 2019",
    rol: "Desarrolladora frontend",
    logros: ["Desarrollé sitios y landing pages responsive en CMS, y mejoré el rendimiento con optimización y QA."],
  },
  {
    empresa: "Samsung Electronics",
    periodo: "Abr 2018 – Abr 2019",
    rol: "Especialista líder de contenido web",
    logros: [
      "Gestioné páginas de producto, categoría y marca en Éxito, Carulla, Alkosto y Falabella.",
      "Coordiné lanzamientos y campañas con equipos nacionales e internacionales, agencias y proveedores.",
    ],
  },
  {
    empresa: "ITA LATAM · El Colombiano",
    periodo: "Feb 2015 – Abr 2018",
    rol: "Líder frontend y diseñadora UI",
    logros: [
      "Diseñé y desarrollé sitios y e-commerce para clientes de varias industrias, del recorrido de usuario a producción.",
      "Produje piezas gráficas y de video para campañas, redes y email; desarrollé temas de WordPress y Shopify con HTML, CSS, JavaScript, jQuery y PHP.",
    ],
  },
  {
    empresa: "Miguelo Romano & Linkapedia · GEA Colombia",
    periodo: "2013 – 2014",
    rol: "Diseñadora gráfica y desarrolladora frontend",
    logros: ["Interfaces, marca, piezas editoriales y páginas responsive."],
  },
  {
    empresa: "Yuxi Global",
    periodo: "Dic 2012 – Abr 2013",
    rol: "Desarrolladora EPUB y diseñadora multimedia",
    logros: ["Programé publicaciones digitales interactivas en HTML, CSS y JavaScript."],
  },
];

export const comunidad = [
  {
    nombre: "IxDF · Interaction Design Foundation",
    periodo: "Ago 2026 – hoy",
    rol: "Líder local de comunidad, Medellín",
    texto: "Lidero la comunidad local de UX y diseño de producto: eventos, talleres y charlas.",
  },
  {
    nombre: "Mentes a la Obra · Arala",
    periodo: "Ago 2026 – hoy",
    rol: "Project Manager voluntaria",
    texto: "Lidero la recuperación de Arala, marca colombiana afectada por el terremoto de 2026: diagnóstico, hoja de ruta y equipo voluntario.",
  },
];

export const habilidades = [
  { icono: "account_tree", grupo: "Producto", items: ["Estrategia UX", "Investigación", "Flujos", "Arquitectura de información", "Diseño de interacción", "Prototipado", "Pruebas de usabilidad"] },
  { icono: "code", grupo: "Código", items: ["JavaScript", "TypeScript", "HTML", "CSS", "PHP", "React", "Next.js", "React Native", "Angular", "jQuery", "Tailwind", "Bootstrap"] },
  { icono: "widgets", grupo: "Sistemas", items: ["Sistemas de diseño", "Storybook", "Librerías de componentes", "Design tokens", "WCAG", "Core Web Vitals"] },
  { icono: "layers", grupo: "Plataformas", items: ["Figma", "Adobe Creative Suite", "WordPress", "Shopify", "CMS headless", "Supabase", "Vercel", "Git"] },
  { icono: "movie", grupo: "Comunicación", items: ["Dirección de arte", "Producción de video", "Branding", "Campañas", "Estrategia de contenido"] },
  { icono: "auto_awesome", grupo: "IA", items: ["Claude", "ChatGPT", "Cursor", "GitHub Copilot", "v0", "Figma Make"] },
];

export const educacion = [
  { titulo: "Profesional en Publicidad", lugar: "Universidad Católica Luis Amigó" },
  { titulo: "Tecnóloga en Producción Multimedia", lugar: "SENA" },
  { titulo: "Diplomado en Marketing Digital", lugar: "EAFIT" },
  { titulo: "Análisis de Datos (en curso)", lugar: "EAFIT" },
  { titulo: "AI for Designers (en curso)", lugar: "Interaction Design Foundation" },
  { titulo: "Programa DevOps (en curso)", lugar: "EPAM School of Digital Engineering" },
];

export const idiomas = [
  { idioma: "Español", nivel: "Nativo" },
  { idioma: "Inglés", nivel: "Profesional (B2)" },
];

// Todo el perfil en el idioma pedido.

export function perfilDe(idioma: Idioma) {
  return {
    bio: idioma === "en" ? bioEn : bio,
    experiencia: mezclar(idioma, experiencia, experienciaEn),
    comunidad: mezclar(idioma, comunidad, comunidadEn),
    habilidades: mezclar(idioma, habilidades, habilidadesEn as Partial<(typeof habilidades)[number]>[]),
    educacion: mezclar(idioma, educacion, educacionEn),
    idiomas: mezclar(idioma, idiomas, idiomasEn),
  };
}

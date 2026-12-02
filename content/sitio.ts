// Contenido central del sitio. Lo marcado PENDIENTE espera material de María.
export const sitio = {
  nombre: "María Alejandra Tavera",
  rol: "Design Engineer",
  ciudad: "Medellín, Colombia · GMT-5",
  correo: "mt.developerdesigner@gmail.com", // luego hola@mtblabs.co
  agenda: "#", // PENDIENTE: link de Cal.com
  cv: "#", // PENDIENTE: subir CV maestro ES/EN
  redes: [
    { nombre: "LinkedIn", url: "https://www.linkedin.com/in/maria-tavera" }, // PENDIENTE: confirmar perfil nuevo
    { nombre: "Behance", url: "https://www.behance.net/mtblabs" },
    { nombre: "Instagram", url: "https://www.instagram.com/mtblabs" },
  ],
  menu: [
    { nombre: "Trabajo", href: "/trabajo" },
    { nombre: "Sobre mí", href: "/sobre-mi" },
    { nombre: "CV", href: "/cv" },
    { nombre: "Contacto", href: "/contacto" },
  ],
  empresas: ["Arala", "TiendApp", "Alpina", "Samsung", "SproutLoud", "El Colombiano", "Yuxi Global"],
} as const;

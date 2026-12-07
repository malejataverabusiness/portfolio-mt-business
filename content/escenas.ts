import type { Capa } from "@/components/sitio/EscenaAvatar";
import { t, type Idioma } from "@/lib/idioma";

// Escena de cada página: qué hace María y qué flota alrededor.
// profundidad < 0 = detrás de ella (más pequeño y desenfocado); >= 0 = delante.

export type Pagina = "inicio" | "trabajo" | "casos" | "sobre-mi" | "contacto";

type Escena = { avatar: string; foco: number; alt: string; leyenda: string; capas: Capa[] };

export function escena(pagina: Pagina, idioma: Idioma): Escena {
  const avatar = `/sitio/escenas/${pagina}.webp`;
  switch (pagina) {
    case "inicio":
      return {
        avatar,
        foco: 45,
        alt: t(idioma, "María en su estudio, saludando", "María in her studio, waving hello"),
        leyenda: t(idioma, "Hola, soy María", "Hi, I’m María"),
        capas: [
          { objeto: { tipo: "hexagono", relleno: true }, x: 14, y: 22, profundidad: -1, giro: -8 },
          { objeto: { tipo: "hexagono" }, x: 88, y: 16, profundidad: -0.6, giro: 12 },
          { objeto: { tipo: "icono", icono: "design_services", etiqueta: "UX/UI" }, x: 16, y: 58, profundidad: 0.6, giro: -6 },
          { objeto: { tipo: "icono", icono: "code", etiqueta: "Frontend" }, x: 86, y: 52, profundidad: 0.8, giro: 8 },
          { objeto: { tipo: "icono", icono: "movie", etiqueta: t(idioma, "Contenido", "Content") }, x: 80, y: 82, profundidad: 0.4, giro: -4 },
          { objeto: { tipo: "abeja" }, x: 24, y: 12, profundidad: 0.3, giro: 18 },
          { objeto: { tipo: "colores" }, x: 22, y: 86, profundidad: 0.5 },
        ],
      };
    case "trabajo":
      return {
        avatar,
        foco: 30,
        alt: t(idioma, "María explicando un diseño frente a una pantalla", "María explaining a design in front of a screen"),
        leyenda: t(idioma, "Así llevo una idea a producto", "How I take an idea to product"),
        capas: [
          { objeto: { tipo: "tarjeta", titulo: t(idioma, "Investigación", "Research"), icono: "search", lineas: 3 }, x: 68, y: 22, profundidad: 0.5, giro: -5 },
          { objeto: { tipo: "tarjeta", titulo: "Wireframe", icono: "dashboard", lineas: 2 }, x: 88, y: 30, profundidad: 0.7, giro: 6 },
          { objeto: { tipo: "tarjeta", titulo: "UI", icono: "palette", lineas: 3 }, x: 74, y: 58, profundidad: 0.4, giro: -3 },
          { objeto: { tipo: "codigo", texto: "<Boton variante=\"reina\" />" }, x: 86, y: 80, profundidad: 0.8, giro: 4 },
          { objeto: { tipo: "hexagono", relleno: true }, x: 8, y: 14, profundidad: -1, giro: 10 },
          { objeto: { tipo: "icono", icono: "touch_app", etiqueta: "Prototipo" }, x: 60, y: 86, profundidad: 0.6, giro: -8 },
        ],
      };
    case "casos":
      return {
        avatar,
        foco: 50,
        alt: t(idioma, "María trabajando en su MacBook", "María working on her MacBook"),
        leyenda: t(idioma, "Casos de principio a fin", "Case studies, start to finish"),
        capas: [
          { objeto: { tipo: "chip", texto: "Santuario", icono: "spa" }, x: 14, y: 24, profundidad: 0.6, giro: -4 },
          { objeto: { tipo: "chip", texto: "TiendApp", icono: "storefront" }, x: 86, y: 22, profundidad: 0.5, giro: 5 },
          { objeto: { tipo: "chip", texto: "Petite Driver", icono: "directions_car" }, x: 84, y: 70, profundidad: 0.7, giro: -3 },
          { objeto: { tipo: "tarjeta", titulo: t(idioma, "Proceso", "Process"), icono: "timeline", lineas: 3 }, x: 16, y: 66, profundidad: 0.4, giro: 4 },
          { objeto: { tipo: "hexagono" }, x: 30, y: 10, profundidad: -0.8, giro: -12 },
          { objeto: { tipo: "hexagono", relleno: true }, x: 74, y: 8, profundidad: -1, giro: 8 },
        ],
      };
    case "sobre-mi":
      return {
        avatar,
        foco: 48,
        alt: t(idioma, "María en su laboratorio, con un frasco de miel", "María in her lab, holding a jar of honey"),
        leyenda: t(idioma, "Desde 2012 construyendo", "Building since 2012"),
        capas: [
          { objeto: { tipo: "hexagono", relleno: true }, x: 12, y: 20, profundidad: -0.8, giro: -6 },
          { objeto: { tipo: "hexagono", relleno: true }, x: 20, y: 34, profundidad: -0.5, giro: 6 },
          { objeto: { tipo: "hexagono" }, x: 86, y: 26, profundidad: -0.7, giro: 14 },
          { objeto: { tipo: "abeja" }, x: 80, y: 14, profundidad: 0.6, giro: -14 },
          { objeto: { tipo: "chip", texto: t(idioma, "Desde 2012", "Since 2012"), icono: "history" }, x: 16, y: 70, profundidad: 0.6, giro: -3 },
          { objeto: { tipo: "chip", texto: "Medellín", icono: "location_on" }, x: 84, y: 64, profundidad: 0.4, giro: 4 },
        ],
      };
    case "contacto":
      return {
        avatar,
        foco: 42,
        alt: t(idioma, "María con una taza, invitando a conversar", "María with a cup, inviting you to talk"),
        leyenda: t(idioma, "Hablemos", "Let’s talk"),
        capas: [
          { objeto: { tipo: "chip", texto: t(idioma, "Agenda 30 min", "Book 30 min"), icono: "calendar_month" }, x: 16, y: 26, profundidad: 0.6, giro: -4 },
          { objeto: { tipo: "icono", icono: "mail", etiqueta: "Email" }, x: 86, y: 24, profundidad: 0.7, giro: 8 },
          { objeto: { tipo: "icono", icono: "chat", etiqueta: "Chat" }, x: 84, y: 66, profundidad: 0.5, giro: -6 },
          { objeto: { tipo: "abeja" }, x: 22, y: 70, profundidad: 0.4, giro: 16 },
          { objeto: { tipo: "hexagono" }, x: 50, y: 8, profundidad: -1, giro: 4 },
        ],
      };
  }
}

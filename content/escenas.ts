import type { Capa } from "@/components/sitio/EscenaAvatar";
import { t, type Idioma } from "@/lib/idioma";

// Escena de cada página: qué hace María y qué flota alrededor.
// profundidad < 0 = detrás de ella (más pequeño y desenfocado); >= 0 = delante.

export type Pagina = "inicio" | "trabajo" | "casos" | "sobre-mi" | "contacto";

type Escena = { avatar: string; foco: number; alt: string; leyenda: string; capas: Capa[] };

const obj = (n: string) => `/sitio/escenas/objetos/${n}.webp`;

export function escena(pagina: Pagina, idioma: Idioma): Escena {
  const avatar = `/sitio/escenas/${pagina}.webp`;
  switch (pagina) {
    case "inicio":
      return {
        avatar,
        foco: 45,
        alt: t(idioma, "María saludando", "María waving hello"),
        leyenda: t(idioma, "Hola, soy María", "Hi, I’m María"),
        capas: [
          { objeto: { tipo: "imagen", src: obj("macbook"), ancho: 360 }, x: 80, y: 30, profundidad: 0.5, giro: -6 },
          { objeto: { tipo: "panel", titulo: "UX/UI", icono: "design_services", items: [t(idioma, "Investigación", "Research"), "Wireframes", t(idioma, "Prototipos", "Prototypes")] }, x: 15, y: 30, profundidad: 0.6, giro: -4 },
          { objeto: { tipo: "panel", titulo: "Frontend", icono: "code", items: ["React · Next.js", "TypeScript · JavaScript", "HTML · CSS · PHP"] }, x: 84, y: 72, profundidad: 0.7, giro: 4 },
          { objeto: { tipo: "panel", titulo: t(idioma, "Contenido", "Content"), icono: "movie", items: ["Reels", t(idioma, "Carruseles", "Carousels"), t(idioma, "Marca", "Branding")] }, x: 13, y: 76, profundidad: 0.4, giro: 3 },
          { objeto: { tipo: "imagen", src: obj("brazalete"), ancho: 110 }, x: 30, y: 10, profundidad: -0.6, giro: 10 },
          { objeto: { tipo: "imagen", src: obj("perla"), ancho: 40 }, x: 66, y: 8, profundidad: -0.8 },
          { objeto: { tipo: "abeja" }, x: 93, y: 90, profundidad: 0.3, giro: 18 },
        ],
      };
    case "trabajo":
      return {
        avatar,
        foco: 30,
        alt: t(idioma, "María señalando su proceso de trabajo", "María pointing at her process"),
        leyenda: t(idioma, "Así llevo una idea a producto", "How I take an idea to product"),
        capas: [
          { objeto: { tipo: "panel", titulo: t(idioma, "1 · Néctar", "1 · Nectar"), detalle: t(idioma, "Investigo", "I research"), icono: "search", items: [t(idioma, "Preguntas del negocio", "Business questions"), t(idioma, "Usuarios y contexto", "Users and context")] }, x: 62, y: 20, profundidad: 0.5, giro: -4 },
          { objeto: { tipo: "panel", titulo: t(idioma, "2 · Cera", "2 · Wax"), detalle: t(idioma, "Diseño", "I design"), icono: "dashboard", items: ["Wireframes", "UI · Design system"] }, x: 86, y: 30, profundidad: 0.7, giro: 5 },
          { objeto: { tipo: "panel", titulo: t(idioma, "3 · Miel", "3 · Honey"), detalle: t(idioma, "Construyo", "I build"), icono: "code", items: ["React · Next.js", t(idioma, "Accesible y rápido", "Accessible and fast")] }, x: 66, y: 64, profundidad: 0.4, giro: -3 },
          { objeto: { tipo: "panel", titulo: t(idioma, "4 · Danza", "4 · Dance"), detalle: t(idioma, "Cuento", "I tell"), icono: "campaign", items: [t(idioma, "Caso y contenido", "Case and content")] }, x: 88, y: 78, profundidad: 0.6, giro: 4 },
          { objeto: { tipo: "imagen", src: obj("macbook"), ancho: 300 }, x: 16, y: 22, profundidad: -0.5, giro: 8 },
          { objeto: { tipo: "imagen", src: obj("boligrafo"), ancho: 170 }, x: 52, y: 92, profundidad: 0.3, giro: -10 },
        ],
      };
    case "casos":
      return {
        avatar,
        foco: 50,
        alt: t(idioma, "María presentando sus casos", "María presenting her case studies"),
        leyenda: t(idioma, "Casos de principio a fin", "Case studies, start to finish"),
        capas: [
          { objeto: { tipo: "chip", texto: "Santuario", icono: "spa" }, x: 14, y: 24, profundidad: 0.6, giro: -4 },
          { objeto: { tipo: "chip", texto: "TiendApp", icono: "storefront" }, x: 86, y: 22, profundidad: 0.5, giro: 5 },
          { objeto: { tipo: "chip", texto: "Petite Driver", icono: "directions_car" }, x: 84, y: 70, profundidad: 0.7, giro: -3 },
          { objeto: { tipo: "imagen", src: obj("macbook"), ancho: 320 }, x: 16, y: 66, profundidad: 0.4, giro: 4 },
        ],
      };
    case "sobre-mi":
      return {
        avatar,
        foco: 48,
        alt: t(idioma, "María con un frasco de miel", "María holding a jar of honey"),
        leyenda: t(idioma, "Desde 2012", "Since 2012"),
        capas: [
          { objeto: { tipo: "panel", titulo: t(idioma, "Formación", "Education"), icono: "school", items: ["SENA · 2014", "U. Luis Amigó · 2021", "EAFIT · 2022", t(idioma, "Análisis de datos · en curso", "Data analysis · in progress")] }, x: 16, y: 34, profundidad: 0.6, giro: -3 },
          { objeto: { tipo: "panel", titulo: t(idioma, "Oficios", "Crafts"), icono: "hive", items: ["UX/UI", "Frontend", t(idioma, "Diseño gráfico", "Graphic design"), "Marketing", t(idioma, "Audiovisual", "Video")] }, x: 85, y: 40, profundidad: 0.5, giro: 4 },
          { objeto: { tipo: "imagen", src: obj("brazalete"), ancho: 130 }, x: 22, y: 78, profundidad: 0.4, giro: -12 },
          { objeto: { tipo: "imagen", src: obj("perla"), ancho: 46 }, x: 80, y: 80, profundidad: 0.3, giro: 8 },
          { objeto: { tipo: "abeja" }, x: 74, y: 12, profundidad: 0.6, giro: -14 },
          { objeto: { tipo: "imagen", src: obj("perla"), ancho: 36 }, x: 30, y: 10, profundidad: -0.8 },
        ],
      };
    case "contacto":
      return {
        avatar,
        foco: 42,
        alt: t(idioma, "María con una taza, invitando a conversar", "María with a cup, inviting you to talk"),
        leyenda: t(idioma, "Agenda, correo o formulario", "Book a call, email or form"),
        capas: [
          { objeto: { tipo: "panel", titulo: t(idioma, "Agenda", "Book a call"), icono: "calendar_month", items: [t(idioma, "Videollamada", "Video call"), "Cal.com"] }, x: 15, y: 28, profundidad: 0.6, giro: -4 },
          { objeto: { tipo: "panel", titulo: t(idioma, "Escríbeme", "Write to me"), icono: "mail", items: [t(idioma, "Formulario o correo", "Form or email"), t(idioma, "Respondo en menos de 24 h", "I reply within 24 h")] }, x: 85, y: 30, profundidad: 0.7, giro: 5 },
          { objeto: { tipo: "imagen", src: obj("macbook"), ancho: 320 }, x: 84, y: 74, profundidad: 0.4, giro: -5 },
          { objeto: { tipo: "abeja" }, x: 20, y: 72, profundidad: 0.4, giro: 16 },
          { objeto: { tipo: "imagen", src: obj("perla"), ancho: 40 }, x: 50, y: 6, profundidad: -0.8, giro: 4 },
        ],
      };
  }
}

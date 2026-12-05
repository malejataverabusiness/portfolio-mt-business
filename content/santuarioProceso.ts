// Proceso de Santuario, tomado de la documentación del proyecto:
// documento de producto en Notion, case study en Figma Sites y flowchart en FigJam.
import { mezclar, type Idioma } from "@/lib/idioma";
import { arquitecturaEn, documentosEn, nivelesSOSEn, prdEn, principiosEn, recorridoEn, sentirseEn, sistemaEn } from "./en/santuario";

export const documentos = [
  {
    icono: "description",
    titulo: "Documento de producto",
    texto: "Las 22 secciones del PRD en Notion: visión, principios, onboarding, SOS, IA, ética y requerimientos.",
    href: "https://app.notion.com/p/App-Santuario-36d95f9151c8803cbf4ee00eb854c5b7",
    sitio: "Notion",
  },
  {
    icono: "account_tree",
    titulo: "Flowchart",
    texto: "El mapa de navegación y los flujos de toda la app, rama por rama.",
    href: "https://www.figma.com/board/cHZunQ0l7yRnqA525olxgq/Santuario-App-Flow-Chart?node-id=1-2",
    sitio: "FigJam",
  },
  {
    icono: "auto_stories",
    titulo: "Case study",
    texto: "El caso completo con el sistema de diseño, la arquitectura y las pantallas finales.",
    href: "https://walk-stylus-54756902.figma.site/",
    sitio: "Figma Sites",
  },
  {
    icono: "smartphone",
    titulo: "La app",
    texto: "La versión publicada, para abrirla en el celular.",
    href: "https://santuario-app-sigma.vercel.app/",
    sitio: "Vercel",
  },
];

export const principios = [
  { icono: "psychology", titulo: "Reducción cognitiva", texto: "Menos decisiones y menos estímulos cuando la persona está vulnerable." },
  { icono: "waving_hand", titulo: "Guía suave", texto: "Nunca autoritaria, invasiva ni clínica." },
  { icono: "block", titulo: "Diseño no punitivo", texto: "Sin rachas agresivas, sin mensajes de culpa, sin presión de productividad." },
  { icono: "waves", titulo: "Continuidad emocional", texto: "Animaciones, transiciones y microinteracciones que sostienen la calma." },
  { icono: "sos", titulo: "Alivio inmediato primero", texto: "En crisis, primero estabilizar; el contenido secundario puede esperar." },
];

export const sentirse = {
  si: ["un refugio emocional", "una pausa mental segura", "un espacio de respiración", "un entorno que reduce el ruido emocional"],
  no: ["interfaces clínicas", "dashboards agresivos", "productividad tóxica", "exceso de información"],
};

export const recorrido = [
  { paso: "Entrar", emocion: "Curiosidad", icono: "login" },
  { paso: "Inicio", emocion: "Orientación", icono: "home" },
  { paso: "Check-in emocional", emocion: "Reconocimiento", icono: "favorite" },
  { paso: "Acción recomendada", emocion: "Guía", icono: "self_improvement" },
  { paso: "Elegir herramienta", emocion: "Control", icono: "spa" },
];

export const arquitectura = [
  { grupo: "Autenticación", items: ["Bienvenida", "Onboarding", "Ingreso", "Registro", "Recuperar contraseña"] },
  { grupo: "Experiencia central", items: ["Inicio", "Check-in emocional", "Acción recomendada"] },
  { grupo: "Herramientas SOS", items: ["Centro SOS", "Calma (respiración)", "Grounding 5-4-3-2-1", "Sonidos ambientales", "Estabilizar"] },
  { grupo: "Reflexión", items: ["Diario personal", "Historial de entradas", "Nueva entrada", "Historia emocional"] },
  { grupo: "Compañera IA", items: ["Chat", "Conversación adaptativa", "Historial de sesiones"] },
  { grupo: "Ajustes", items: ["Perfil", "Notificaciones", "Accesibilidad", "Idioma", "Privacidad", "Suscripción"] },
];

export const nivelesSOS = [
  {
    nivel: "Nivel 1",
    titulo: "Calma inmediata",
    duracion: "30 a 60 segundos",
    items: ["Esfera de respiración interactiva", "Vibración sincronizada", "Respiración guiada", "Sonidos suaves", "Pantalla mínima"],
  },
  {
    nivel: "Nivel 2",
    titulo: "Grounding",
    duracion: "Método 5-4-3-2-1",
    items: ["Tarjetas interactivas", "Animaciones suaves", "Indicador de progreso"],
  },
  {
    nivel: "Nivel 3",
    titulo: "Estabilización",
    duracion: "Acompañamiento",
    items: ["Compañera IA", "Frases que calman", "Ejercicios auditivos", "Contactos seguros", "Acceso a psicólogos", "Modo “Quédate conmigo”"],
  },
];

// Secciones del PRD para el explorador.
export const prd: { id: string; titulo: string; intro: string; grupos: { nombre: string; items: string[] }[] }[] = [
  {
    id: "onboarding",
    titulo: "Onboarding adaptativo",
    intro: "Personalizar la experiencia emocional desde el primer ingreso.",
    grupos: [
      { nombre: "Bienvenida", items: ["“Este es tu espacio para respirar, sentir y volver a ti.”"] },
      { nombre: "¿Qué te trae hoy?", items: ["Ansiedad", "Estrés", "Agotamiento mental", "Pánico", "Insomnio", "Tristeza", "Soledad", "Autocuidado"] },
      { nombre: "Intensidad", items: ["Leve", "Moderada", "Intensa"] },
      { nombre: "Preferencias sensoriales", items: ["Sonidos relajantes", "Vibración háptica", "Animaciones suaves", "Modo silencioso", "Menos movimiento"] },
      { nombre: "La IA, explicada", items: ["Qué hace", "Qué no hace", "Privacidad", "Acompañamiento responsable"] },
      { nombre: "Recordatorios", items: ["Check-in", "Respiración", "Diario", "Descanso mental"] },
    ],
  },
  {
    id: "inicio",
    titulo: "Inicio",
    intro: "Un espacio de calma y acceso rápido.",
    grupos: [
      { nombre: "Encabezado", items: ["Saludo según el momento", "Estado emocional del día"] },
      { nombre: "Botón SOS", items: ["Grande", "Brillo suave", "Animación que respira", "Acceso inmediato"] },
      { nombre: "Check-in rápido", items: ["Tranquilo", "Ansioso", "Cansado", "Sobrepensando", "Saturado", "En calma"] },
      { nombre: "Accesos rápidos", items: ["Respirar", "Escribir", "Hablar con la IA", "Grounding", "Sonidos"] },
    ],
  },
  {
    id: "ia",
    titulo: "Compañera IA",
    intro: "Acompañamiento emocional seguro y no clínico.",
    grupos: [
      { nombre: "Cómo habla", items: ["Respuestas suaves", "Lenguaje humano", "Mensajes cortos", "Poca carga cognitiva"] },
      { nombre: "Qué puede hacer", items: ["Escuchar", "Grounding", "Reflexión guiada", "Ejercicios rápidos"] },
      { nombre: "Límites éticos", items: ["No diagnostica", "No reemplaza terapia", "No genera dependencia", "Deriva casos críticos a ayuda profesional"] },
    ],
  },
  {
    id: "diario",
    titulo: "Diario",
    intro: "Un espacio privado de reflexión.",
    grupos: [
      { nombre: "Escribir", items: ["Texto libre", "Notas de voz", "Etiquetas de ánimo"] },
      { nombre: "Preguntas guía", items: ["¿Qué necesitas hoy?", "¿Qué detonó esto?", "¿Qué te ayudó?", "¿Qué te gustaría soltar?"] },
      { nombre: "Historial", items: ["Línea de tiempo de entradas"] },
    ],
  },
  {
    id: "progreso",
    titulo: "Progreso",
    intro: "Mostrar patrones sin generar presión.",
    grupos: [
      { nombre: "Tendencias", items: ["Ansiedad", "Calma", "Energía emocional", "Frecuencia de regulación"] },
      { nombre: "Mensajes suaves", items: ["“Te diste un espacio esta semana.”", "“Escribir parece ayudarte después de días intensos.”"] },
    ],
  },
  {
    id: "psicologos",
    titulo: "Psicólogos",
    intro: "Conectar con ayuda profesional real.",
    grupos: [
      { nombre: "Encontrar", items: ["Mapa con profesionales cercanos", "Filtros por especialidad", "Virtual o presencial"] },
      { nombre: "Cada perfil", items: ["Especialidad", "Idioma", "Precio y duración", "Próxima disponibilidad", "Reseñas"] },
      { nombre: "Agendar", items: ["Elegir horario", "Pago integrado", "Recordatorios"] },
    ],
  },
  {
    id: "seguridad",
    titulo: "Seguridad y ética",
    intro: "Privacidad primero y límites claros.",
    grupos: [
      { nombre: "Protocolos de crisis", items: ["Detección por contexto", "Redirección a ayuda", "Grounding inmediato", "Recursos de emergencia"] },
      { nombre: "Contactos seguros", items: ["Guardar personas de confianza", "Llamar rápido desde el SOS"] },
      { nombre: "Privacidad", items: ["Face ID o PIN", "Diario bloqueado", "Datos sensibles protegidos", "Sin manipulación emocional"] },
    ],
  },
  {
    id: "accesibilidad",
    titulo: "Accesibilidad",
    intro: "Que funcione incluso con poca energía.",
    grupos: [
      { nombre: "Requisitos", items: ["Contraste alto", "Botones grandes", "VoiceOver", "Subtítulos", "Menos movimiento"] },
      { nombre: "Sin conexión", items: ["Respiración", "Grounding", "Sonidos", "SOS básico"] },
    ],
  },
];

export const sistema = {
  colores: [
    { nombre: "Night Base", hex: "#1a0b2e", uso: "Fondo" },
    { nombre: "Night Mist", hex: "#3b2b5a", uso: "Degradado" },
    { nombre: "Lavender", hex: "#a78bfa", uso: "Acento principal" },
    { nombre: "Pink Soft", hex: "#f9a8d4", uso: "Acento secundario" },
    { nombre: "Peach", hex: "#ffedd5", uso: "Resalte" },
    { nombre: "Calm Blue", hex: "#a5f3fc", uso: "Calma" },
  ],
  tipos: [
    { nivel: "Display", medida: "72 / 800", muestra: "Santuario", tam: 44, peso: 800 },
    { nivel: "Título 1", medida: "48 / 700", muestra: "Tu espacio para respirar", tam: 30, peso: 700 },
    { nivel: "Título 2", medida: "30 / 600", muestra: "Respira a tu ritmo", tam: 22, peso: 600 },
    { nivel: "Texto", medida: "16 / 400", muestra: "Este espacio no te exige nada. Estoy aquí.", tam: 16, peso: 400 },
  ],
  movimiento: [
    { nombre: "breathe", detalle: "5 s, ida y vuelta: escala y opacidad de las formas de fondo" },
    { nombre: "sphere-float", detalle: "6 s, ida y vuelta: la esfera sube 10 px" },
    { nombre: "slide-up", detalle: "0,4 s ease-out-expo: aparece y sube 20 px" },
  ],
};

// Todo el proceso en el idioma pedido.
export function santuarioDe(idioma: Idioma) {
  const en = idioma === "en";
  return {
    documentos: mezclar(idioma, documentos, documentosEn),
    principios: mezclar(idioma, principios, principiosEn),
    sentirse: en ? sentirseEn : sentirse,
    recorrido: mezclar(idioma, recorrido, recorridoEn),
    arquitectura: en ? arquitecturaEn : arquitectura,
    nivelesSOS: en ? nivelesSOSEn : nivelesSOS,
    prd: mezclar(idioma, prd, prdEn),
    sistema: en
      ? {
          colores: sistema.colores.map((c, i) => ({ ...c, uso: sistemaEn.usos[i] })),
          tipos: mezclar(idioma, sistema.tipos, sistemaEn.tipos),
          movimiento: mezclar(idioma, sistema.movimiento, sistemaEn.movimiento),
        }
      : sistema,
  };
}

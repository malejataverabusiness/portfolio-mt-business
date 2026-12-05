// Caso Santuario en inglés. Mismo orden que content/santuarioProceso.ts y que las listas de la página.
// Las frases de la app (en español) se traducen para que el caso se entienda.

export const documentosEn = [
  { titulo: "Product document", texto: "The 22 sections of the PRD in Notion: vision, principles, onboarding, SOS, AI, ethics and requirements." },
  { titulo: "Flowchart", texto: "The navigation map and flows of the whole app, branch by branch." },
  { titulo: "Case study", texto: "The full case with the design system, architecture and final screens." },
  { titulo: "The app", texto: "The published version, to open on your phone." },
];

export const principiosEn = [
  { titulo: "Less cognitive load", texto: "Fewer decisions and fewer stimuli when the person is vulnerable." },
  { titulo: "Gentle guidance", texto: "Never authoritarian, intrusive or clinical." },
  { titulo: "Non-punitive design", texto: "No aggressive streaks, no guilt messages, no productivity pressure." },
  { titulo: "Emotional continuity", texto: "Animations, transitions and micro-interactions that hold the calm." },
  { titulo: "Immediate relief first", texto: "In a crisis, stabilize first; secondary content can wait." },
];

export const sentirseEn = {
  si: ["an emotional refuge", "a safe mental pause", "a space to breathe", "a place that lowers emotional noise"],
  no: ["clinical interfaces", "aggressive dashboards", "toxic productivity", "too much information"],
};

export const recorridoEn = [
  { paso: "Open", emocion: "Curiosity" },
  { paso: "Home", emocion: "Orientation" },
  { paso: "Emotional check-in", emocion: "Recognition" },
  { paso: "Recommended action", emocion: "Guidance" },
  { paso: "Choose a tool", emocion: "Control" },
];

export const arquitecturaEn = [
  { grupo: "Authentication", items: ["Welcome", "Onboarding", "Sign in", "Sign up", "Reset password"] },
  { grupo: "Core experience", items: ["Home", "Emotional check-in", "Recommended action"] },
  { grupo: "SOS tools", items: ["SOS center", "Calm (breathing)", "5-4-3-2-1 grounding", "Ambient sounds", "Stabilize"] },
  { grupo: "Reflection", items: ["Personal journal", "Entry history", "New entry", "Emotional history"] },
  { grupo: "AI companion", items: ["Chat", "Adaptive conversation", "Session history"] },
  { grupo: "Settings", items: ["Profile", "Notifications", "Accessibility", "Language", "Privacy", "Subscription"] },
];

export const nivelesSOSEn = [
  { nivel: "Level 1", titulo: "Immediate calm", duracion: "30 to 60 seconds", items: ["Interactive breathing sphere", "Synced vibration", "Guided breathing", "Soft sounds", "Minimal screen"] },
  { nivel: "Level 2", titulo: "Grounding", duracion: "5-4-3-2-1 method", items: ["Interactive cards", "Soft animations", "Progress indicator"] },
  { nivel: "Level 3", titulo: "Stabilization", duracion: "Company", items: ["AI companion", "Calming phrases", "Audio exercises", "Safe contacts", "Access to psychologists", "“Stay with me” mode"] },
];

export const prdEn = [
  {
    titulo: "Adaptive onboarding",
    intro: "Personalize the emotional experience from the first visit.",
    grupos: [
      { nombre: "Welcome", items: ["“This is your space to breathe, feel and come back to yourself.”"] },
      { nombre: "What brings you here today?", items: ["Anxiety", "Stress", "Mental exhaustion", "Panic", "Insomnia", "Sadness", "Loneliness", "Self-care"] },
      { nombre: "Intensity", items: ["Mild", "Moderate", "Intense"] },
      { nombre: "Sensory preferences", items: ["Relaxing sounds", "Haptic vibration", "Soft animations", "Silent mode", "Less motion"] },
      { nombre: "The AI, explained", items: ["What it does", "What it doesn’t do", "Privacy", "Responsible support"] },
      { nombre: "Reminders", items: ["Check-in", "Breathing", "Journal", "Mental rest"] },
    ],
  },
  {
    titulo: "Home",
    intro: "A calm space with quick access.",
    grupos: [
      { nombre: "Header", items: ["Greeting for the time of day", "Today’s emotional state"] },
      { nombre: "SOS button", items: ["Large", "Soft glow", "Breathing animation", "Instant access"] },
      { nombre: "Quick check-in", items: ["Calm", "Anxious", "Tired", "Overthinking", "Overwhelmed", "At peace"] },
      { nombre: "Shortcuts", items: ["Breathe", "Write", "Talk to the AI", "Grounding", "Sounds"] },
    ],
  },
  {
    titulo: "AI companion",
    intro: "Safe, non-clinical emotional support.",
    grupos: [
      { nombre: "How it talks", items: ["Gentle replies", "Human language", "Short messages", "Low cognitive load"] },
      { nombre: "What it can do", items: ["Listen", "Grounding", "Guided reflection", "Quick exercises"] },
      { nombre: "Ethical limits", items: ["Doesn’t diagnose", "Doesn’t replace therapy", "Doesn’t create dependency", "Refers critical cases to professional help"] },
    ],
  },
  {
    titulo: "Journal",
    intro: "A private space for reflection.",
    grupos: [
      { nombre: "Write", items: ["Free text", "Voice notes", "Mood tags"] },
      { nombre: "Guiding questions", items: ["What do you need today?", "What triggered this?", "What helped you?", "What would you like to let go of?"] },
      { nombre: "History", items: ["Timeline of entries"] },
    ],
  },
  {
    titulo: "Progress",
    intro: "Show patterns without adding pressure.",
    grupos: [
      { nombre: "Trends", items: ["Anxiety", "Calm", "Emotional energy", "How often you regulate"] },
      { nombre: "Gentle messages", items: ["“You gave yourself some space this week.”", "“Writing seems to help you after intense days.”"] },
    ],
  },
  {
    titulo: "Psychologists",
    intro: "Connect with real professional help.",
    grupos: [
      { nombre: "Find", items: ["Map of nearby professionals", "Filters by specialty", "Online or in person"] },
      { nombre: "Each profile", items: ["Specialty", "Language", "Price and length", "Next availability", "Reviews"] },
      { nombre: "Book", items: ["Choose a time", "Built-in payment", "Reminders"] },
    ],
  },
  {
    titulo: "Safety and ethics",
    intro: "Privacy first and clear limits.",
    grupos: [
      { nombre: "Crisis protocols", items: ["Context-based detection", "Redirect to help", "Immediate grounding", "Emergency resources"] },
      { nombre: "Safe contacts", items: ["Save trusted people", "Call quickly from SOS"] },
      { nombre: "Privacy", items: ["Face ID or PIN", "Locked journal", "Sensitive data protected", "No emotional manipulation"] },
    ],
  },
  {
    titulo: "Accessibility",
    intro: "It has to work even with little energy.",
    grupos: [
      { nombre: "Requirements", items: ["High contrast", "Large buttons", "VoiceOver", "Captions", "Less motion"] },
      { nombre: "Offline", items: ["Breathing", "Grounding", "Sounds", "Basic SOS"] },
    ],
  },
];

export const sistemaEn = {
  usos: ["Background", "Gradient", "Main accent", "Secondary accent", "Highlight", "Calm"],
  tipos: [
    { nivel: "Display", muestra: "Santuario" },
    { nivel: "Title 1", muestra: "Your space to breathe" },
    { nivel: "Title 2", muestra: "Breathe at your own pace" },
    { nivel: "Body", muestra: "This space asks nothing of you. I’m here." },
  ],
  movimiento: [
    { detalle: "5 s, back and forth: scale and opacity of the background shapes" },
    { detalle: "6 s, back and forth: the sphere rises 10 px" },
    { detalle: "0.4 s ease-out-expo: fades in and rises 20 px" },
  ],
};

// Listas que viven en la página.
export const resumenEn = [
  { etiqueta: "For whom", texto: "People with anxiety, stress or in crisis" },
  { etiqueta: "What I did", texto: "Flow, brand, interface and code" },
  { etiqueta: "The focus", texto: "Calm and less mental load" },
];

export const funcionesEn = [
  { titulo: "Tiered SOS", texto: "Immediate calm, 5-4-3-2-1 grounding or “Stay with me”, depending on what the person needs." },
  { titulo: "AI companion", texto: "Warm conversation, unhurried and without diagnoses." },
  { titulo: "Journal", texto: "“Your space to let go”, private." },
  { titulo: "Progress", texto: "“No pressure. Just what you’ve lived.” No streaks or guilt messages." },
];

export const decisionesEn = [
  { titulo: "SOS always one tap away", texto: "The button lives in the center of the navigation, on every screen." },
  { titulo: "Words that don’t push", texto: "“I’m here. Let’s go slowly.” Every line lowers the pressure." },
  { titulo: "Sensory control", texto: "Reduce animations, ambient sounds and haptic vibration, as you choose." },
  { titulo: "Privacy and limits", texto: "Lock with Face ID or PIN, and a clear notice: it doesn’t diagnose or replace therapy." },
];

export const pantallasEn = [
  { alt: "Home with emotional check-in", nombre: "Home" },
  { alt: "SOS screen with three levels of help", nombre: "SOS" },
  { alt: "Chat with the AI companion", nombre: "AI companion" },
  { alt: "Journal: your space to let go", nombre: "Journal" },
  { alt: "Progress without pressure", nombre: "Progress" },
];

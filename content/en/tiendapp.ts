// Caso TiendApp en inglés. Mismo orden que content/tiendapp.ts.
export const tiendappEn = {
  lema: "Omnichannel sales automation platform",
  intro:
    "TiendApp brings together e-commerce, a super app for the sales force, supervision, product management and loyalty. As Lead Design Engineer I led the UI/UX team, designed the corporate website and the experience of its digital products, and built web and mobile interfaces.",
  datos: [
    { etiqueta: "My role", valor: "Lead Design Engineer" },
    { etiqueta: "Period", valor: "Nov 2022 – Sep 2025" },
    { etiqueta: "Scope", valor: "Website + 4 products" },
    { etiqueta: "Stack", valor: "Figma, Next.js, React Native, Odoo" },
  ],
  responsabilidades: [
    { titulo: "I led UI/UX", texto: "I led the design team and product strategy: research, usability testing and A/B experiments to validate decisions." },
    { titulo: "I designed the journeys", texto: "I prototyped and refined end-to-end journeys and the interface architecture on web and mobile." },
    { titulo: "I scaled the design system", texto: "I built and maintained the design system and component library, as a bridge between design and engineering." },
    { titulo: "I built", texto: "Mobile apps in React Native and web platforms in Next.js and TypeScript, with care for load time, maintenance and responsiveness." },
  ],
};

type F = { titulo: string; texto: string };
type P = { nombre?: string; lema: string; resumen: string; descripcion: string; rol: string; herramientas?: string[]; alt: string; funciones: F[] };

export const productosEn: P[] = [
  {
    nombre: "TiendApp website",
    lema: "Corporate web design",
    resumen: "The corporate website, built to explain the platform and lead to conversion.",
    descripcion:
      "I designed and built TiendApp’s corporate website to communicate the value of the platform and of each product. I built it on Odoo Website Builder with custom HTML and CSS.",
    rol: "UI/UX design and web implementation",
    alt: "TiendApp website home page",
    funciones: [
      { titulo: "Responsive", texto: "An experience adapted to desktop, tablet and phone." },
      { titulo: "Built to convert", texto: "Information architecture and calls to action that guide the visitor." },
      { titulo: "SEO", texto: "Semantic structure, metadata and content for search engines." },
      { titulo: "Connected products", texto: "A page for each product, linked from the main navigation." },
    ],
  },
  {
    nombre: "Sales Rep Super App",
    lema: "Mobile app for sales teams",
    resumen: "Orders, routes and AI recommendations for field sales reps, even offline.",
    descripcion: "A mobile app for sales teams: take orders, manage visit routes, get product recommendations and work offline in the field.",
    rol: "UI/UX design",
    herramientas: ["Figma", "UI/UX", "Mobile app", "AI"],
    alt: "Sales Rep Super App screens",
    funciones: [
      { titulo: "Recommendations", texto: "Suggestions based on purchase history, season and customer." },
      { titulo: "Routes", texto: "Geolocation, visit routes and coverage tracking." },
      { titulo: "Offline", texto: "Works without internet and syncs when the signal comes back." },
      { titulo: "Order taking", texto: "Fast order capture with up-to-date inventory and terms." },
      { titulo: "Digital catalog", texto: "Products with photos, prices, availability and promotions." },
      { titulo: "Control tower", texto: "A dashboard for managers with the sales force in real time." },
    ],
  },
  {
    nombre: "B2B and B2C e-commerce",
    lema: "Omnichannel e-commerce",
    resumen: "B2B and B2C sales in one place, with WhatsApp, loyalty and a digital wallet.",
    descripcion:
      "A platform that brings B2B and B2C sales into one ecosystem, with conversational sales on WhatsApp, a loyalty program with a digital wallet and targeted advertising.",
    rol: "UI/UX design",
    alt: "TiendApp B2B and B2C e-commerce",
    funciones: [
      { titulo: "Omnichannel", texto: "One shopping experience on web, mobile, WhatsApp and in store." },
      { titulo: "WhatsApp Commerce", texto: "Catalog, cart and payment inside the conversation." },
      { titulo: "Loyalty", texto: "Points, rewards and a digital wallet to bring customers back." },
      { titulo: "B2B rules", texto: "Customer-specific prices, credit and approval flows." },
    ],
  },
  {
    nombre: "BI Reports",
    lema: "Business intelligence",
    resumen: "Role-based dashboards that turn sales, inventory and operations into decisions.",
    descripcion: "A business intelligence module on Power BI: role-based dashboards and a unified data repository for decision making.",
    rol: "UI/UX design",
    herramientas: ["Figma", "UI/UX", "Power BI", "Data visualization"],
    alt: "TiendApp BI Reports dashboard",
    funciones: [
      { titulo: "Role-based dashboards", texto: "The indicators that matter at each level of the company." },
      { titulo: "Visualization", texto: "Charts, heat maps and tables to explore the data." },
      { titulo: "Filters", texto: "By region, product, sales rep and period." },
      { titulo: "Automatic reports", texto: "Sent regularly to the people who need them." },
    ],
  },
  {
    lema: "Centralized product information",
    resumen: "One place for catalogs, attributes and images, synced with every channel.",
    descripcion:
      "A system to manage product information: catalogs, attributes, images and descriptions from one place, synced with every sales channel.",
    rol: "UI/UX design",
    herramientas: ["Figma", "UI/UX", "Data management"],
    alt: "TiendApp product information manager",
    funciones: [
      { titulo: "Data in one place", texto: "Descriptions, prices, images and attributes, centralized." },
      { titulo: "Sync", texto: "Changes that reach the e-commerce, the app and the store on their own." },
      { titulo: "Approval", texto: "A review before changes are published." },
      { titulo: "History", texto: "A change log with the option to roll back." },
    ],
  },
];

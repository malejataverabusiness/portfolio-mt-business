// Textos en inglés del índice de trabajo y de las fichas. Las imágenes y enlaces viven en content/trabajo.ts.

export const tiposEn: Record<string, string> = {
  producto: "Product and UX/UI",
  web: "Web",
  marca: "Brand and graphic",
  contenido: "Content and social",
};

// Nombre (si cambia), categoría y frase de cada tarjeta.
export const tarjetasEn: Record<string, { nombre?: string; categoria: string; resumen: string }> = {
  santuario: { categoria: "Personal project · Mobile app", resumen: "An emotional refuge on your phone: immediate regulation, a private journal and warm company, from research to code." },
  tiendapp: { categoria: "SaaS · Lead Design Engineer", resumen: "Omnichannel sales automation platform: website, e-commerce, PIM, BI reports and the sales rep super app." },
  "petite-driver": { categoria: "Personal project · Brand and web", resumen: "Rebranding, brand manual, website, reels, press and analytics for my car culture platform." },
  arala: { categoria: "Strategy and product · volunteer work", resumen: "As a volunteer, I led the recovery of Arala, a Colombian brand hit by the 2026 earthquake." },
  honeycomb: { categoria: "Design system · personal project", resumen: "Concept, queen bee, color, type, icons and components of the system this site is built with." },
  grafty: { categoria: "Mobile app · UX/UI", resumen: "App concept for collaborative whiteboards and live illustration between creative teams." },
  "diseno-seccion-perfil": { nombre: "User profile", categoria: "Web and mobile · UX/UI", resumen: "Architecture and design of the profile section of a collaborative platform for creatives." },
  "diseno-interna-recetas": { nombre: "Recipe page", categoria: "Web · UX/UI", resumen: "The detail page of a cooking platform, designed to be read while you cook." },
  "sitio-web-ecommerce": { nombre: "Food e-commerce", categoria: "Web · UX/UI", resumen: "Catalog, product page and checkout of an online store, from architecture to interface." },
  upcard: { categoria: "Fintech · Landing page", resumen: "Corporate card landing page for startups, written and designed to convert." },
  "fundacion-oyeme": { categoria: "Accessible web · Design and development", resumen: "Website for the Medellín foundation that supports deaf and hard of hearing children and young people." },
  "vista-global": { categoria: "Logistics · Design and front-end", resumen: "Website for an air and ocean freight company, with a shipping quote tool." },
  "diseno-teatro-virtual-fundacion-prolirica-de-antioquia": { nombre: "Prolírica virtual theater", categoria: "Culture · Design and front-end", resumen: "Prolírica de Antioquia’s online theater, to bring its opera home during the pandemic." },
  "diseno-e-implementacion-de-landing-page": { nombre: "Services landing page", categoria: "Web · Design and development", resumen: "Corporate landing page for technology services: fast, responsive and search-ready." },
  "sitio-web-corez-inmobiliaria": { categoria: "Real estate · UX/UI", resumen: "Property portal with filters, a map and a clear page for every listing." },
  "hotel-parnassus": { categoria: "Hospitality · Brand and web", resumen: "Visual concept, brand and website for a hotel." },
  "boamar-swimwear": { categoria: "Fashion · E-commerce", resumen: "Redesign of a swimwear brand’s online store." },
  "cueros-velez-home": { categoria: "Fashion and home · E-commerce", resumen: "Home page concept for Vélez Home, the home line of Cueros Vélez." },
  esensi: { categoria: "Wellness · Brand and e-commerce", resumen: "Identity and online store for an essential oils and aromatherapy brand." },
  "diseno-sitio-web-kaskey": { categoria: "Architecture · Web", resumen: "Web portfolio for an architecture and interior design studio, with photography up front." },
  "sitio-web-rethinking-agency": { categoria: "Agency · Web", resumen: "Redesign of a creative agency’s website, in dark mode with the portfolio as the star." },
  "sitio-web-juan-pablo-gomez": { categoria: "Photography · Web", resumen: "Web portfolio for a professional photographer, with large-format images." },
  "cabana-alpina": { categoria: "Alpina · Brand and UX/UI", resumen: "Digital experience for Cabaña Alpina in Sopó, the town where Alpina was born." },
  "la-bottega-verde": { categoria: "Food · Brand and e-commerce", resumen: "Brand and online store for a natural food and zero-waste market." },
  "eleden-candles-home-wellness": { categoria: "Home · Art direction and packaging", resumen: "Brand, packaging and photography for a line of candles and home wellness products." },
  "mascothings-pet-furniture-store": { categoria: "Pets · Brand and illustration", resumen: "Brand, illustrations and online store for pet furniture." },
  "copper-home-store-branding": { categoria: "Home decor · Identity and packaging", resumen: "Identity and packaging for an interior decor store." },
  "signature-brand": { categoria: "Consulting · Identity", resumen: "Complete corporate identity, with its brand manual." },
  "rebranding-bbr": { categoria: "Distribution · Rebranding", resumen: "Rebranding for a distributor: refreshed logo, illustration and stationery." },
  kotas: { categoria: "Brand · Web and graphic", resumen: "Identity, website and graphic pieces for +Kotas." },
  "gran-fondo-quindio-strongman": { categoria: "Sports · Event brand", resumen: "Brand, jerseys and pieces for a road cycling race in Quindío, Colombia." },
  "diseno-editorial-para-proyecto-de-bien-social-ceff": { nombre: "CEFF booklets", categoria: "Editorial · Illustration", resumen: "Illustration and layout of educational booklets for a social-good environmental project." },
  "piezas-graficas-nova": { categoria: "Fashion · Digital campaigns", resumen: "Campaign pieces and templates for a fashion brand." },
  "posts-evento-the-carfest": { categoria: "Event · Social and print", resumen: "Social and print campaign for The Carfest, the car event of the Sabaneta town festival." },
  "social-media-design": { categoria: "Several brands · Social", resumen: "A selection of carousels, ads and launches for several brands’ social channels." },
  "email-marketing": { categoria: "Campaigns · HTML", resumen: "HTML email templates with clear hierarchy and calls to action." },
};

type Clave = { title: string; description: string };

// Detalle de cada ficha: descripción, rol y las tres claves del proyecto.
export const fichasEn: Record<string, { descripcion: string; rol: string; claves: Clave[] }> = {
  "cabana-alpina": {
    descripcion: "Brand identity and digital user experience for Cabaña Alpina. The project brings together Alpina’s tradition of handmade dairy and pastry with a modern, welcoming website designed for local orders.",
    rol: "Graphic and UI/UX designer",
    claves: [
      { title: "Traditional identity", description: "Rustic elements and warm typefaces that recall the brand’s handmade origins." },
      { title: "Interactive digital menu", description: "An interactive catalog that makes desserts and dairy products easy to browse and customize." },
      { title: "Local purchase flow", description: "A mobile-first purchase experience for fast delivery and in-store pickup." },
    ],
  },
  upcard: {
    descripcion: "Design and conversion work on the landing page for UpCard, a fintech for startups and young professionals looking for corporate cards without friction. A clear onboarding and direct calls to action were structured to capture leads.",
    rol: "UI/UX designer",
    claves: [
      { title: "Lead capture", description: "Structure based on quick reading patterns to drive sign-ups and card requests." },
      { title: "Trust messages", description: "Security badges and clear rates for an onboarding people can trust." },
      { title: "Responsive layout", description: "A layout carefully adapted to mobile, where most fintech traffic happens." },
    ],
  },
  "piezas-graficas-nova": {
    descripcion: "Digital visual identity and a set of digital ads for Nova, a contemporary fashion brand. Templates were designed for social media, paid ads and editorial content with a minimal, refined look.",
    rol: "Graphic design and art direction",
    claves: [
      { title: "Editorial look", description: "Art direction built on white space and elegant serif type to put the clothes first." },
      { title: "Flexible identity", description: "Versatile layouts for stories, feeds and email that keep the colors consistent." },
      { title: "Seasonal guides", description: "Palettes and contrasts defined for each of the brand’s yearly collections." },
    ],
  },
  "sitio-web-ecommerce": {
    descripcion: "An e-commerce experience designed for smooth browsing, integrated payments and an information architecture that makes shopping simple.",
    rol: "Lead UI/UX designer",
    claves: [
      { title: "Three-step checkout", description: "A shorter payment funnel without unnecessary fields, to reduce cart abandonment." },
      { title: "Advanced filters", description: "Interactive search filters to find specific products in seconds." },
      { title: "Micro-interactions", description: "Animated feedback when adding products to the cart or to favorites." },
    ],
  },
  "mascothings-pet-furniture-store": {
    descripcion: "Brand and web design for Mascothings, a premium pet furniture store. The project combined playful custom vector illustrations with a clean, modern e-commerce platform.",
    rol: "Brand design and web illustration",
    claves: [
      { title: "Playful illustration", description: "Custom illustrations of pets using the furniture, to build an emotional connection." },
      { title: "Brand identity", description: "A logo and a warm, modern palette that speak of comfort, design and durability." },
      { title: "Detailed product page", description: "Clear dimensions, pet-friendly materials and assembly guides." },
    ],
  },
  "sitio-web-rethinking-agency": {
    descripcion: "Visual and functional redesign of the Rethinking Agency website. In a refined dark mode, the site is built to show the agency’s creative portfolio with smooth animations and interactive layouts.",
    rol: "Front-end and UI/UX designer",
    claves: [
      { title: "Dark style", description: "Dark layouts with defined edges and bright neon accents." },
      { title: "Smooth transitions", description: "Interactive entrance animations and project transitions." },
      { title: "Dynamic case studies", description: "A visual structure for the agency’s projects, focused on results." },
    ],
  },
  "eleden-candles-home-wellness": {
    descripcion: "Art direction, product photography and brand identity for Eleden. A natural, refined editorial line was defined for the packaging of scented candles and home diffusers, with a minimal e-commerce interface.",
    rol: "Art direction and branding",
    claves: [
      { title: "Natural minimalism", description: "Earth tones and textured paper to convey sustainability, calm and wellbeing." },
      { title: "Packaging design", description: "Boxes and labels with refined, clean sans-serif typefaces." },
      { title: "Product photography", description: "A photo study focused on natural light and the texture of the wax." },
    ],
  },
  "sitio-web-corez-inmobiliaria": {
    descripcion: "Interactive experience design for the Corez Inmobiliaria portal. It combines fast search with location maps, dynamic filters and property pages designed to make it easy to contact an agent.",
    rol: "UI/UX and web design",
    claves: [
      { title: "Property search", description: "Quick filters by type, area, price and amenities." },
      { title: "Map integration", description: "Interactive property locations with nearby schools, parks and transport." },
      { title: "Quick contact", description: "Built-in forms and a direct WhatsApp shortcut for each property." },
    ],
  },
  "sitio-web-juan-pablo-gomez": {
    descripcion: "Concept and design of the digital portfolio for professional photographer Juan Pablo Gómez. The site puts large-format photos first with a minimal design, grid galleries and neutral backgrounds that let the color stand out.",
    rol: "Interface design and portfolio layout",
    claves: [
      { title: "Immersive galleries", description: "Full-screen photos with gesture or arrow navigation." },
      { title: "Flexible masonry grid", description: "A layout that mixes vertical and horizontal formats." },
      { title: "Image quality", description: "Optimized loading that keeps the photos at full resolution." },
    ],
  },
  "signature-brand": {
    descripcion: "Complete corporate identity for Signature Brand, a consulting and representation firm: a responsive logo, corporate typefaces, stationery and a technical brand manual.",
    rol: "Branding and identity design",
    claves: [
      { title: "Adaptable logo", description: "A versatile symbol for social media, very small print sizes and banners." },
      { title: "Brand guidelines", description: "Detailed guides for colors, clear space and typography." },
      { title: "Stationery", description: "Print-ready business cards, letterheads and presentation folders." },
    ],
  },
  "posts-evento-the-carfest": {
    descripcion: "Digital and print campaign for The Carfest, a car event held in Sabaneta, Colombia. Banners, flyers and social pieces for Instagram and Facebook with a sporty, high-speed tone.",
    rol: "Graphic designer",
    claves: [
      { title: "Motorsport identity", description: "Bold italic type, metallic textures and red and black contrast." },
      { title: "Social media ads", description: "Carousels with the event schedule and registration information." },
      { title: "Printed material", description: "Track flags, staff passes and entrance banners." },
    ],
  },
  "hotel-parnassus": {
    descripcion: "Concept and visual design of the Hotel Parnassus web experience. It mixes classical mythology with modern hospitality, with a booking concept, virtual tours and a closer look at each suite.",
    rol: "Creative direction and UI/UX",
    claves: [
      { title: "Simple booking", description: "Date and guest fields in the site header, without getting in the way of the visuals." },
      { title: "Room showroom", description: "Floating modules with the services of each room type." },
      { title: "Local activities", description: "A section about what to do around the hotel." },
    ],
  },
  "social-media-design": {
    descripcion: "A portfolio of social media pieces for several consumer and service brands, from informative carousels to ad covers and custom corporate templates.",
    rol: "Digital content designer",
    claves: [
      { title: "Made for social", description: "Easy-to-read layouts with clear calls to action." },
      { title: "Carousels", description: "Image sequences that keep people reading to the end." },
      { title: "Fast delivery", description: "Export workflows that avoid losing resolution to compression." },
    ],
  },
  "rebranding-bbr": {
    descripcion: "Complete rebranding of BBR, a commercial distributor. The classic logo was updated to a modern, simpler vector mark, with custom illustrations and a clean color guide for delivery vehicles and boxes.",
    rol: "Brand design and rebranding",
    claves: [
      { title: "Logo evolution", description: "A geometric simplification of the old mark so it works in print and on screen." },
      { title: "Delivery fleet", description: "Vehicle graphics that follow the new visual system." },
      { title: "Simple packaging", description: "Clean labeling on shipping boxes, easy to spot in the warehouse." },
    ],
  },
  "diseno-seccion-perfil": {
    descripcion: "Information architecture and UI/UX for the user profile section of a collaborative creative platform. The design focused on easy editing, organizing each user’s portfolio and adding connection widgets.",
    rol: "UI/UX designer",
    claves: [
      { title: "Inline editing", description: "Edit your bio and links right on the profile, without going to settings." },
      { title: "Modular showcase", description: "Drag-and-drop modules so each creator can arrange their best work." },
      { title: "Quick stats", description: "Views, downloads and likes in small, adaptable widgets." },
    ],
  },
  "diseno-interna-recetas": {
    descripcion: "Design of the recipe detail page for an interactive cooking platform. The interface is built to be read on tablets and phones in the kitchen, with portion conversion and step-by-step instructions.",
    rol: "UI/UX designer",
    claves: [
      { title: "Hands-free mode", description: "An interface designed for voice and gestures, so you don’t touch the screen while cooking." },
      { title: "Portion converter", description: "Ingredient amounts recalculated for the number of people." },
      { title: "Timers per step", description: "Timers inside the instructions that start with one tap." },
    ],
  },
  "email-marketing": {
    descripcion: "HTML templates and layouts for email marketing. The design combines type hierarchy, direct calls to action and responsive layouts that read well on mobile.",
    rol: "Digital designer",
    claves: [
      { title: "Focused CTAs", description: "High-contrast buttons placed to lead readers to the online store." },
      { title: "Hybrid design", description: "Responsive templates that work in email clients like Gmail and Outlook." },
      { title: "Color hierarchy", description: "Offers and headers organized with clear color contrast." },
    ],
  },
  "copper-home-store-branding": {
    descripcion: "Brand system for Copper Home Store, a high-end interior decor boutique: clean logos, a brand manual, eco-friendly packaging and labels inspired by metalwork.",
    rol: "Brand design",
    claves: [
      { title: "Copper textures", description: "Metallic patterns on bags and manuals that feel handmade and exclusive." },
      { title: "Packaging", description: "Labels and closing tapes on eco-friendly kraft paper." },
      { title: "Typography", description: "Classic serifs balanced with modern sans-serifs for a lasting identity." },
    ],
  },
  "diseno-e-implementacion-de-landing-page": {
    descripcion: "A corporate landing page for technology services. Besides a clean visual design, it was coded with SEO-friendly markup, micro-animations and interactive forms.",
    rol: "Web designer and developer",
    claves: [
      { title: "Semantic code", description: "Clean, structured code that follows good practices for load speed." },
      { title: "Lead capture", description: "Floating contact forms and interactive modals." },
      { title: "Lightweight", description: "Optimized images and less JavaScript for good Lighthouse scores." },
    ],
  },
  "diseno-teatro-virtual-fundacion-prolirica-de-antioquia": {
    descripcion: "Design and development of the Virtual Theater for Fundación Prolírica de Antioquia. It let people watch live operas, buy digital passes and take part in the theater experience from home during the lockdown.",
    rol: "Front-end and UX designer",
    claves: [
      { title: "Virtual theater", description: "A digital seating map to choose and buy tickets." },
      { title: "Streaming", description: "Protected players for smooth HD viewing." },
      { title: "PDF tickets", description: "Tickets sent automatically as a PDF after payment." },
    ],
  },
  "diseno-sitio-web-kaskey": {
    descripcion: "Web design for the digital portfolio of Kaskey, a boutique architecture and interior design studio. The interface puts large photos, interactive plans and elegant type first.",
    rol: "UI/UX designer",
    claves: [
      { title: "Clean lines", description: "A structured style inspired by an architect’s sketchbook." },
      { title: "Interactive plans", description: "Sketches and plans revealed over the final photos as you move the cursor." },
      { title: "Horizontal galleries", description: "Horizontal scrolling galleries that feel like a printed magazine." },
    ],
  },
  "diseno-editorial-para-proyecto-de-bien-social-ceff": {
    descripcion: "Art direction, character design and editorial layout of educational booklets for the CEFF environmental foundation. A visual language that is easy to understand, with friendly vector illustrations to teach local communities about biodiversity.",
    rol: "Editorial designer",
    claves: [
      { title: "Clean layout", description: "Long texts organized in colorful blocks and boxes so they’re easy to read." },
      { title: "Educational illustration", description: "Infographics and illustrations of native animals and plants for children." },
      { title: "Print color", description: "CMYK files with bleed, ready for industrial printing." },
    ],
  },
  "gran-fondo-quindio-strongman": {
    descripcion: "Identity and merchandise for the Gran Fondo Quindío road cycling race: logo, jerseys, point-of-sale material, finish line banners and digital ads.",
    rol: "Graphic designer",
    claves: [
      { title: "Official jersey", description: "Cycling apparel with the race’s sporty palette." },
      { title: "Race material", description: "Billboards, finish arches and route signs with one visual system." },
      { title: "Welcome kits", description: "Bags, water bottles and the printed race guide." },
    ],
  },
  "cueros-velez-home": {
    descripcion: "UI/UX direction for a concept redesign of the Cueros Vélez e-commerce home page. It aimed to reflect the brand’s craftsmanship, leather and fashion, with interactive sections and editorial campaign sliders.",
    rol: "UI/UX designer",
    claves: [
      { title: "Editorial line", description: "Campaign videos and editorial layouts that mix product and craft." },
      { title: "Clear navigation", description: "An interactive mega menu for shoes, bags and clothing." },
      { title: "Personalization", description: "Product recommendations based on previous visits." },
    ],
  },
  esensi: {
    descripcion: "Visual identity and web design for Esensi, an e-commerce and wellness site for essential oils and aromatherapy. A soft, immersive interface that feels calm and natural.",
    rol: "Brand and UI/UX designer",
    claves: [
      { title: "Sensory design", description: "Organic pastel tones and clean spaces that feel calm." },
      { title: "Scent finder", description: "A short quiz that suggests an essential oil for your mood." },
      { title: "Clean product page", description: "Each oil’s properties and ingredients at a glance." },
    ],
  },
  grafty: {
    descripcion: "UI/UX concept for Grafty, a mobile app for collaborative whiteboards and live remote illustration for creative teams. The interface is designed for tablets and styluses, with minimal floating menus.",
    rol: "App interface designer",
    claves: [
      { title: "Stylus first", description: "Quick floating menus designed so your palm doesn’t get in the way." },
      { title: "Shared canvas", description: "See other designers’ pointers and strokes in real time." },
      { title: "Layers panel", description: "A compact floating tool for layers, opacity and color." },
    ],
  },
  "fundacion-oyeme": {
    descripcion: "Interactive experience and development of the website for Fundación Óyeme, which supports deaf and hard of hearing people. The work focused on web accessibility (WCAG 2.1 AA): keyboard navigation, high contrast and transcripts.",
    rol: "UI/UX and web developer",
    claves: [
      { title: "Inclusive accessibility", description: "AA text contrast, screen reader support and simple controls." },
      { title: "Captioned videos", description: "Sign language interpretation and captions on the learning resources." },
      { title: "Simple donations", description: "A clear flow for donors with secure payment gateways." },
    ],
  },
  "boamar-swimwear": {
    descripcion: "Visual and UI redesign of the Boamar Swimwear online store. The site highlights the Caribbean color of the collections and its editorial photography, with size filters and a fast checkout.",
    rol: "UI/UX designer",
    claves: [
      { title: "Size guide", description: "Floating guides that help shoppers choose by their measurements." },
      { title: "Editorial lookbooks", description: "Interactive sliders to shop straight from the photos." },
      { title: "Shopify checkout", description: "A faster payment flow for international orders." },
    ],
  },
  "la-bottega-verde": {
    descripcion: "Art direction, brand manual and interface design for La Bottega Verde, a local market for natural food and zero-waste products. A clean, green, natural identity that encourages responsible shopping.",
    rol: "Brand design and creative direction",
    claves: [
      { title: "Eco awareness", description: "Earth tones and organic typefaces that speak of freshness and sustainability." },
      { title: "Filter by origin", description: "Vegetables grouped by the local farm that grows them." },
      { title: "Container returns", description: "Schedule a pickup for returnable jars and packaging." },
    ],
  },
  "vista-global": {
    descripcion: "Visual concept, UI/UX and front-end development of the Vista Global website, an air and ocean freight company. It includes a shipping quote tool connected to a rates API and shipment tracking.",
    rol: "Front-end and UX designer",
    claves: [
      { title: "Quote tool", description: "A form that estimates freight by weight, volume and port." },
      { title: "Cargo tracking", description: "A visual map of containers and ships, connected to shipping APIs." },
      { title: "Importer area", description: "A private section where each client sees invoices and customs status." },
    ],
  },
};

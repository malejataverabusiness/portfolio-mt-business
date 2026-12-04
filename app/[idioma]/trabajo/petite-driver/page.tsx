import type { Metadata } from "next";
import Image from "next/image";
import { CasoCabecera, Figura, Seccion, SiguienteCaso, contenedor } from "@/components/sitio/Caso";
import { Hojeador } from "@/components/sitio/Hojeador";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { NavFacetas } from "@/components/sitio/NavFacetas";
import { WireframesInteractivos } from "@/components/sitio/WireframesInteractivos";
import { paginasWF } from "@/content/wireframesPetiteDriver";
import { Reel } from "@/components/sitio/Reel";
import * as EN from "@/content/en/petiteDriver";
import { esIdioma, meta, mezclar, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/trabajo/petite-driver", {
    title: "Petite Driver",
    description: t(
      idioma,
      "Caso de estudio por procesos: estrategia, rebranding, manual de marca, sitio web, integraciones, redes, producción audiovisual, prensa y analítica de Petite Driver.",
      "A process case study: strategy, rebranding, brand manual, website, integrations, social media, video production, press and analytics for Petite Driver.",
    ),
    imagen: { url: "/sitio/petite-driver/manual/01.jpg", alt: "Petite Driver" },
  });
}

const R = "/sitio/petite-driver";

const facetasEs = [
  { id: "proceso", nombre: "Proceso" },
  { id: "estrategia", nombre: "Estrategia" },
  { id: "rebranding", nombre: "Rebranding" },
  { id: "manual", nombre: "Manual" },
  { id: "sitio-web", nombre: "Sitio web" },
  { id: "integraciones", nombre: "Integraciones" },
  { id: "redes", nombre: "Redes sociales" },
  { id: "audiovisual", nombre: "Audiovisual" },
  { id: "prensa", nombre: "Prensa y eventos" },
  { id: "analitica", nombre: "Analítica" },
];

const etapasEs = [
  { icono: "explore", titulo: "Descubrir", texto: "Propósito, audiencia y voz: a quién le hablamos y qué no queremos ser." },
  { icono: "draw", titulo: "Explorar", texto: "Seis tipografías probadas sobre el mismo lettering antes de elegir una." },
  { icono: "palette", titulo: "Sistematizar", texto: "Logo, monograma, color, tipografía y línea racing en un manual de 34 páginas." },
  { icono: "web", titulo: "Construir", texto: "Arquitectura, contenido, UI y código del sitio, con formularios conectados." },
  { icono: "movie", titulo: "Producir", texto: "Parrilla de contenido: carruseles, historias, reels y cobertura de eventos." },
  { icono: "monitoring", titulo: "Medir", texto: "Search Console, datos estructurados y formularios que dicen qué piden las marcas." },
];

const pilaresEs = [
  { icono: "speed", titulo: "La potencia", texto: "Lo que se siente al salir de una curva: respuesta, chasis y sonido auténtico." },
  { icono: "design_services", titulo: "El diseño", texto: "Los carros como escultura rodante: proporciones, cabina, acabados y estilo motorsport." },
  { icono: "movie", titulo: "La narrativa", texto: "Lugares, personas y comunidad: historias audiovisuales que perduran y conectan con marcas." },
];

const tipografiasEs = [
  { src: "unbounded", letra: "A", nombre: "Unbounded", idea: "Gran angular", nota: "Velocidad y horizontalidad, pero pesada en un avatar." },
  { src: "sofia-sans", letra: "B", nombre: "Sofia Sans Extra Condensed", idea: "Paddock", nota: "Aire de telemetría; sin el rosa se sentía fría." },
  { src: "tektur", letra: "C", nombre: "Tektur", idea: "Ingeniería", nota: "Cortes angulares de pieza mecánica. La elegida.", elegida: true },
  { src: "bricolage", letra: "D", nombre: "Bricolage Grotesque", idea: "Revista", nota: "Curvas con carácter, menos deportiva a primera vista." },
  { src: "gabarito", letra: "E", nombre: "Gabarito", idea: "Ternura", nota: "Amable y redonda; se acercaba a lo infantil." },
  { src: "rethink", letra: "F", nombre: "Rethink Sans", idea: "Equipo", nota: "La opción más segura y la menos memorable." },
];

// Títulos de cada página del manual, en orden.
const titulosManualEs = [
  "Portada", "Contenido", "Cambiando el paradigma del mundo motor", "Pilares", "Si Petite Driver fuera una persona",
  "Cómo hablamos", "Sistema de logo", "Construcción del apilado", "Construcción del horizontal", "Monograma Pd",
  "Construcción del monograma", "Firma ejecutiva", "Fondo oscuro", "Fondo claro", "Glass design",
  "Variaciones de color", "Usos incorrectos", "Logo sobre fotografía", "Paleta de color", "Combinaciones accesibles",
  "Tipografía", "Jerarquía", "La letra en contorno", "Elementos gráficos", "Línea gráfica racing",
  "Fotografía", "Redes: perfil y feed", "Redes: post de foto", "Redes: carrusel", "Redes: historias",
  "Redes: reels", "Web y media kit", "Papelería y firma", "Cierre",
];
const capitulosManualEs = [
  { nombre: "Portada", desde: 0 },
  { nombre: "Esencia", desde: 2 },
  { nombre: "Logotipo", desde: 6 },
  { nombre: "Color", desde: 18 },
  { nombre: "Tipografía", desde: 20 },
  { nombre: "Lenguaje visual", desde: 23 },
  { nombre: "Aplicaciones", desde: 26 },
];

const etapasWebEs = [
  {
    n: "01",
    titulo: "Arquitectura para dos audiencias",
    texto:
      "La comunidad llega por los carros y las historias; las marcas llegan buscando con quién trabajar. Por eso el menú separa Portafolio y Sobre de Servicios, Para marcas y Media kit, y todo termina en un solo contacto.",
  },
  {
    n: "02",
    titulo: "Contenido elegido con criterio",
    texto:
      "Fotografía real en lugar de stock, portafolio organizado por carro y por marca, una línea de tiempo 2021 a 2026 que demuestra trayectoria, y preguntas frecuentes escritas con las dudas reales de las marcas.",
  },
  {
    n: "03",
    titulo: "Prototipo rápido",
    texto:
      "La primera versión se armó en Lovable para validar estructura y textos en días, no en semanas. Cuando la estructura funcionó, la saqué de ahí y la convertí en código propio.",
  },
  {
    n: "04",
    titulo: "UI con lenguaje racing",
    texto:
      "Titulares en Big Shoulders con palabras en contorno, telemetría en JetBrains Mono, un manifiesto con parallax al hacer scroll y un selector de modo de manejo en la portada. Al final se integró el kit oficial: logos, favicons y paleta.",
  },
];

const finalesWeb: Record<string, string> = Object.fromEntries(
  ["inicio", "sobre", "portafolio", "servicios", "para-marcas", "media-kit", "contacto", "movil"].map((id) => [id, `${R}/web/${id}.jpg`]),
);

const arquitecturaEs = [
  {
    grupo: "Comunidad",
    paginas: [
      { nombre: "Sobre", ruta: "/sobre" },
      { nombre: "Portafolio", ruta: "/portafolio" },
      { nombre: "Por carro", ruta: "/:carro" },
    ],
  },
  {
    grupo: "Marcas",
    paginas: [
      { nombre: "Servicios", ruta: "/servicios" },
      { nombre: "Para marcas", ruta: "/para-marcas" },
      { nombre: "Media kit", ruta: "/media-kit" },
    ],
  },
];

const hitosEs = [
  { fecha: "16 oct", titulo: "Prototipo", texto: "Primera versión en Lovable para validar estructura y contenido." },
  { fecha: "21 – 27 oct", titulo: "Contenido y contacto", texto: "Portafolio por carro, formulario, botón de WhatsApp y redes sociales." },
  { fecha: "29 oct", titulo: "Migración", texto: "Salida de Lovable a código propio, build en Vercel y base de datos Supabase con reglas de seguridad (RLS)." },
  { fecha: "30 oct", titulo: "Dominio y SEO", texto: "Migración a petitedriver.com, correo hola@, avisos de formularios por correo, Search Console y datos estructurados." },
  { fecha: "1 nov", titulo: "Detalles", texto: "Páginas de error con la marca, selector de modo de manejo y sección de audiencia en el media kit." },
  { fecha: "3 nov", titulo: "Marca oficial", texto: "Integración del kit de marca 2026: logos, favicons y paleta en todo el sitio." },
];

const stack = ["React 19", "TanStack Start", "Tailwind CSS", "Vite", "Supabase", "Vercel", "Schema.org", "Google Search Console"];

const integracionesEs = [
  { icono: "move_up", titulo: "De Lovable a código propio", texto: "El prototipo pasó a un repositorio propio, sin dependencias de la plataforma, con build y despliegue en Vercel." },
  { icono: "dns", titulo: "Dominio petitedriver.com", texto: "Migración del dominio con correo de marca y verificación en Google." },
  { icono: "database", titulo: "Leads en Supabase", texto: "Cada formulario se guarda con reglas de seguridad: el público solo puede escribir, nunca leer." },
  { icono: "mail", titulo: "Avisos por correo", texto: "Cada solicitud llega al correo con su tipo de consulta y canal preferido." },
  { icono: "chat", titulo: "WhatsApp e Instagram", texto: "Botón flotante de WhatsApp y enlaces a redes en todo el sitio." },
  { icono: "schema", titulo: "Datos estructurados", texto: "JSON-LD y FAQPage para buscadores y motores de IA, además de sitemap y robots." },
];

const carruselesEs = [
  { src: `${R}/gasolina-1.jpg`, alt: "Carrusel De gasolina a eléctrico, portada" },
  { src: `${R}/gasolina-2.jpg`, alt: "Carrusel De gasolina a eléctrico, lámina 2" },
  { src: `${R}/gasolina-3.jpg`, alt: "Carrusel De gasolina a eléctrico, lámina 3" },
  { src: `${R}/gasolina-4.jpg`, alt: "Carrusel De gasolina a eléctrico, lámina 4" },
  { src: `${R}/bmw-1.jpg`, alt: "Carrusel 8 generaciones del BMW Serie 3, portada" },
  { src: `${R}/bmw-2.jpg`, alt: "Carrusel 8 generaciones del BMW Serie 3, lámina 2" },
  { src: `${R}/bmw-3.jpg`, alt: "Carrusel 8 generaciones del BMW Serie 3, BMW 323 E21" },
  { src: `${R}/bmw-4.jpg`, alt: "Carrusel 8 generaciones del BMW Serie 3, BMW M3 E30" },
];

const salonEs = [
  { src: `${R}/salon/4153.jpg`, alt: "María Alejandra en la entrada de Corferias durante el Salón Internacional del Automóvil 2026" },
  { src: `${R}/salon/4362.jpg`, alt: "Cobertura junto a un superdeportivo amarillo en el Salón" },
  { src: `${R}/salon/4297.jpg`, alt: "Recorrido por los pabellones del Salón" },
  { src: `${R}/salon/4446.jpg`, alt: "Porsche 911 en exhibición" },
  { src: `${R}/salon/4438.jpg`, alt: "Lanzamiento de Leapmotor en el Salón" },
  { src: `${R}/salon/4462.jpg`, alt: "Audi RS 5 Sedán en exhibición" },
];

const eventosEs = [
  { src: `${R}/salon/rent4racing.jpg`, nombre: "Rent4Racing", nota: "Cobertura en pista y track days" },
  { src: `${R}/salon/carfest.jpg`, nombre: "Exposición de clásicos", nota: "Recorrido entre clásicos en Bogotá" },
  { src: `${R}/salon/automotora-vw.jpg`, nombre: "Automotora (Volkswagen)", nota: "Activación y vitrina de concesionario" },
  { src: `${R}/salon/rolling.jpg`, nombre: "Rolling", nota: "Streetwear y cultura motor" },
];

const kpisEs = [
  { etiqueta: "Alcance", valor: "+250K", texto: "Visualizaciones e impresiones mensuales estimadas en video vertical y contenido editorial." },
  { etiqueta: "Interacción", valor: "8.4%", texto: "Tasa de interacción promedio en publicaciones automotrices." },
  { etiqueta: "Público principal", valor: "18–35", texto: "Años: adultos jóvenes con capacidad de compra de vehículos, partes y experiencias." },
  { etiqueta: "Mujeres", valor: "36%", texto: "De la audiencia, en un sector donde llegarles es difícil para las marcas." },
];

const barrasEs = [
  {
    titulo: "Edad",
    filas: [
      { nombre: "18 a 24 años", pct: 28 },
      { nombre: "25 a 34 años", pct: 46 },
      { nombre: "35 a 44 años", pct: 18 },
      { nombre: "45 años o más", pct: 8 },
    ],
  },
  {
    titulo: "Ciudades",
    filas: [
      { nombre: "Medellín y Antioquia", pct: 44 },
      { nombre: "Bogotá", pct: 28 },
      { nombre: "Cali y Eje Cafetero", pct: 16 },
      { nombre: "Otras ciudades de Colombia", pct: 12 },
    ],
  },
];

// Todas las listas del caso en el idioma pedido.
function listas(idioma: Idioma) {
  const en = idioma === "en";
  const titulosManual = en ? EN.titulosManualEn : titulosManualEs;
  return {
    facetas: en ? facetasEs.map((f, i) => ({ ...f, nombre: EN.facetasEn[i] })) : facetasEs,
    etapas: mezclar(idioma, etapasEs, EN.etapasEn),
    pilares: mezclar(idioma, pilaresEs, EN.pilaresEn),
    tipografias: mezclar(idioma, tipografiasEs, EN.tipografiasEn),
    paginasManual: titulosManual.map((titulo, i) => ({ src: `${R}/manual/${String(i + 1).padStart(2, "0")}.jpg`, titulo })),
    capitulosManual: en ? capitulosManualEs.map((c, i) => ({ ...c, nombre: EN.capitulosManualEn[i] })) : capitulosManualEs,
    etapasWeb: mezclar(idioma, etapasWebEs, EN.etapasWebEn),
    arquitectura: en
      ? arquitecturaEs.map((g, i) => ({ grupo: EN.arquitecturaEn[i].grupo, paginas: g.paginas.map((x, k) => ({ ...x, nombre: EN.arquitecturaEn[i].paginas[k] })) }))
      : arquitecturaEs,
    hitos: mezclar(idioma, hitosEs, EN.hitosEn),
    integraciones: mezclar(idioma, integracionesEs, EN.integracionesEn),
    carruseles: en ? carruselesEs.map((c, i) => ({ ...c, alt: EN.carruselesEn[i] })) : carruselesEs,
    salon: en ? salonEs.map((c, i) => ({ ...c, alt: EN.salonEn[i] })) : salonEs,
    eventos: mezclar(idioma, eventosEs, EN.eventosEn),
    kpis: mezclar(idioma, kpisEs, EN.kpisEn),
    barras: en
      ? barrasEs.map((b, i) => ({ titulo: EN.barrasEn[i].titulo, filas: b.filas.map((f, k) => ({ ...f, nombre: EN.barrasEn[i].filas[k] })) }))
      : barrasEs,
  };
}

export default async function PetiteDriver({ params }: Props) {
  const { idioma: id } = await params;
  const idioma: Idioma = esIdioma(id) ? id : "es";
  const { facetas, etapas, pilares, tipografias, paginasManual, capitulosManual, etapasWeb, arquitectura, hitos, integraciones, carruseles, salon, eventos, kpis, barras } = listas(idioma);
  return (
    <article>
      <CasoCabecera
        ruta={[
          { nombre: t(idioma, "Inicio", "Home"), href: "/" },
          { nombre: t(idioma, "Trabajo", "Work"), href: "/trabajo" },
          { nombre: "Petite Driver", href: "/trabajo/petite-driver" },
        ]}
        etiqueta={t(idioma, "Caso · Marca propia", "Case study · My own brand")}
        titulo="Petite Driver"
        lema="The driver. The machine. The story."
        intro={t(idioma, "Mi plataforma creativa sobre cultura automotriz. La hice de punta a punta: estrategia, rebranding, manual de marca, sitio web con sus integraciones, contenido para redes, producción audiovisual y cobertura de prensa. Aquí está el proceso, no solo el resultado.", "My creative platform about car culture. I made it end to end: strategy, rebranding, brand manual, website and its integrations, social content, video production and press coverage. Here’s the process, not just the result.")}
        idioma={idioma}
        datos={[
          { etiqueta: t(idioma, "Mi rol", "My role"), valor: t(idioma, "Todo: estrategia, marca, diseño, código y contenido", "Everything: strategy, brand, design, code and content") },
          { etiqueta: t(idioma, "Año", "Year"), valor: "2026" },
          { etiqueta: t(idioma, "Entregables", "Deliverables"), valor: t(idioma, "Manual de 34 páginas, kit de marca, sitio web y parrilla", "34-page manual, brand kit, website and content calendar") },
          { etiqueta: t(idioma, "Herramientas", "Tools"), valor: t(idioma, "Figma, Canva, React, Supabase, Vercel, edición de video", "Figma, Canva, React, Supabase, Vercel, video editing") },
        ]}
        enlace={{ href: "https://petitedriver.com", texto: t(idioma, "Ver petitedriver.com", "Visit petitedriver.com") }}
      />

      <div className={`${contenedor} mt-14`}>
        <Figura src={`${R}/manual/01.jpg`} alt={t(idioma, "Portada del manual de marca de Petite Driver", "Petite Driver brand manual cover")} ancho={1600} alto={900} prioridad />
      </div>

      <NavFacetas facetas={facetas} className="mt-14" />

      <Seccion id="proceso" etiqueta={t(idioma, "Proceso", "Process")} titulo={t(idioma, "Seis etapas, una sola persona", "Six stages, one person")} enfasis={t(idioma, "una sola persona", "one person")}>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {etapas.map((e, i) => (
            <li key={e.icono} className="rounded-[20px] border border-panal bg-cera p-6">
              <div className="flex items-center justify-between">
                <IconoPanal icono={e.icono} />
                <span className="font-[family-name:var(--font-prata)] text-3xl text-panal">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-4 text-xl">{e.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{e.texto}</p>
            </li>
          ))}
        </ol>
      </Seccion>

      <Seccion id="estrategia" etiqueta={t(idioma, "Estrategia", "Strategy")} titulo={t(idioma, "El carro cambia. El skill permanece.", "The car changes. The skill stays.")} enfasis={t(idioma, "El skill permanece.", "The skill stays.")}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="grid gap-5 text-lg leading-relaxed">
            <p>
              {t(
                idioma,
                "Petite Driver nace para romper la idea de que el mundo motor es un club cerrado. Para las marcas es una voz que conecta con audiencias nuevas y convierte cada lanzamiento en historia.",
                "Petite Driver was born to break the idea that the motor world is a closed club. For brands, it’s a voice that connects with new audiences and turns every launch into a story.",
              )}
            </p>
            <p>
              {t(
                idioma,
                "El propósito es pasar de “mira este carro” a “ven a vivir esta experiencia conmigo”. Antes de diseñar nada definí la personalidad (segura, natural, con criterio y con humor) y lo que la marca no es: ni influencer genérica, ni look de concesionario, ni poses artificiales.",
                "The purpose is to go from “look at this car” to “come live this experience with me”. Before designing anything I defined the personality (confident, natural, discerning and funny) and what the brand is not: not a generic influencer, not a dealership look, no artificial poses.",
              )}
            </p>
          </div>
          <Figura src={`${R}/manual/03.jpg`} alt={t(idioma, "Esencia de marca: cambiando el paradigma del mundo motor", "Brand essence: changing the paradigm of the motor world")} ancho={1600} alto={900} />
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {pilares.map((p) => (
            <li key={p.icono} className="rounded-[20px] border border-panal bg-cera p-6">
              <IconoPanal icono={p.icono} />
              <h3 className="mt-4 text-xl">{p.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{p.texto}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Figura src={`${R}/manual/05.jpg`} alt={t(idioma, "Si Petite Driver fuera una persona: segura, natural, con criterio y con humor", "If Petite Driver were a person: confident, natural, discerning and funny")} ancho={1600} alto={900} pie={t(idioma, "Personalidad y lo que no somos", "Personality and what we’re not")} />
          <Figura src={`${R}/manual/06.jpg`} alt={t(idioma, "Cómo hablamos: titulares, frases de marca y ejemplos de tono", "How we talk: headlines, brand lines and tone examples")} ancho={1600} alto={900} pie={t(idioma, "Voz y frases de marca", "Voice and brand lines")} />
        </div>
      </Seccion>

      <section id="rebranding" className="scroll-mt-32 bg-cera/60 py-16 md:py-20">
        <div className={contenedor}>
          <p className="etiqueta">Rebranding</p>
          <h2 className="mt-4 max-w-3xl text-[34px] leading-tight md:text-5xl">
            {t(idioma, "Seis tipografías antes de ", "Six typefaces before ")}
            <span className="enfasis">{t(idioma, "un logo", "a logo")}</span>
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">
            {t(
              idioma,
              "Probé el mismo lettering en seis familias recientes de Google Fonts, todas con licencia abierta, en tres tamaños y sobre la paleta de trabajo. Cada una contaba una idea distinta de velocidad. Ganó Tektur por sus cortes de pieza mecánica, y desde ahí redibujé el logo: inclinación de 10°, marco y un destello rosa como firma.",
              "I tested the same lettering in six recent Google Fonts families, all openly licensed, at three sizes and on the working palette. Each one told a different idea of speed. Tektur won for its machined-part cuts, and from there I redrew the logo: a 10° slant, a frame and a pink flash as a signature.",
            )}
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tipografias.map((x) => (
              <li
                key={x.src}
                className={`overflow-hidden rounded-[20px] border bg-cera ${x.elegida ? "border-jalea ring-1 ring-jalea" : "border-panal"}`}
              >
                <Image src={`${R}/logo/${x.src}.jpg`} alt={t(idioma, `Prueba del logo en ${x.nombre}`, `Logo test in ${x.nombre}`)} width={1000} height={600} className="h-auto w-full" sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw" />
                <div className="border-t border-panal p-5">
                  <p className="etiqueta !text-[11px]">
                    {x.letra} · {x.idea}
                    {x.elegida && t(idioma, " · elegida", " · chosen")}
                  </p>
                  <h3 className="mt-1 text-lg">{x.nombre}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed">{x.nota}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div className="grid place-items-center rounded-[20px] border border-panal p-10" style={{ background: "#F5EFE9" }}>
              <Image src={`${R}/logo/final.png`} alt={t(idioma, "Logo final de Petite Driver, apilado con destello rosa", "Final Petite Driver logo, stacked with a pink flash")} width={1000} height={600} className="h-auto w-full max-w-md" sizes="(min-width: 1024px) 450px, 90vw" />
            </div>
            <div>
              <h3 className="text-2xl">{t(idioma, "El lanzamiento también se diseñó", "The launch was designed too")}</h3>
              <p className="mt-3 text-lg leading-relaxed">
                {t(
                  idioma,
                  "La nueva identidad salió el 5 de noviembre con una cuenta regresiva en historias que terminó a las 6 p. m. Las tres historias de la cuenta regresiva y el carrusel que presentó la nueva marca.",
                  "The new identity launched on November 5 with a countdown in stories that ended at 6 p.m. Here are the three countdown stories and the carousel that introduced the new brand.",
                )}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 md:grid-cols-4">
            {[1, 2, 3].map((n) => (
              <Image key={n} src={`${R}/historias/final-${n}.jpg`} alt={t(idioma, `Historia publicada ${n} de la cuenta regresiva`, `Published countdown story ${n}`)} width={540} height={960} className="h-auto w-full rounded-[16px] border border-panal" sizes="(min-width: 768px) 25vw, 33vw" />
            ))}
            <div className="col-span-3 md:col-span-1">
              <Reel src={`${R}/video/nueva-identidad.mp4`} poster={`${R}/video/nueva-identidad.jpg`} titulo={t(idioma, "Carrusel Nueva identidad", "New identity carousel")} detalle={t(idioma, "Publicado el 5 de noviembre", "Published November 5")} proporcion="4 / 5" />
            </div>
          </div>
        </div>
      </section>

      <Seccion id="manual" etiqueta={t(idioma, "Manual de marca", "Brand manual")} titulo={t(idioma, "34 páginas para que todo salga coherente", "34 pages so everything comes out consistent")} enfasis={t(idioma, "coherente", "consistent")}>
        <p className="mb-8 max-w-3xl text-lg leading-relaxed">
          {t(
            idioma,
            "Esencia, logotipo, color, tipografía, lenguaje visual y aplicaciones. Pasa las hojas con las flechas, el teclado o deslizando el dedo, salta por capítulos o descárgalo en PDF.",
            "Essence, logo, color, typography, visual language and applications. Turn the pages with the arrows, the keyboard or a swipe, jump between chapters or download the PDF (in Spanish).",
          )}
        </p>
        <Hojeador paginas={paginasManual} capitulos={capitulosManual} pdf={`${R}/petite-driver-manual-de-marca-2026.pdf`} />
      </Seccion>

      <section id="sitio-web" className="scroll-mt-32 bg-cera/60 py-16 md:py-20">
        <div className={contenedor}>
          <p className="etiqueta">{t(idioma, "Sitio web · UX y UI", "Website · UX and UI")}</p>
          <h2 className="mt-4 max-w-3xl text-[34px] leading-tight md:text-5xl">
            {t(idioma, "Un sitio para la comunidad ", "A site for the community ")}
            <span className="enfasis">{t(idioma, "y para las marcas", "and for brands")}</span>
          </h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-2">
            {etapasWeb.map((e) => (
              <li key={e.n} className="flex gap-5 rounded-[20px] border border-panal bg-cera p-6">
                <span className="font-[family-name:var(--font-prata)] text-3xl text-jalea">{e.n}</span>
                <div>
                  <h3 className="text-xl">{e.titulo}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{e.texto}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <h3 className="text-2xl md:text-3xl">
                {t(idioma, "Del wireframe ", "From wireframe ")}
                <span className="enfasis">{t(idioma, "al diseño final", "to final design")}</span>
              </h3>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed">
                {t(
                  idioma,
                  "Antes del color y la fotografía, cada página se resolvió en gris: jerarquía, recorridos y llamados a la acción. Los wireframes viven en Figma con su propio kit de componentes, notas UX y un prototipo navegable; aquí se dibujan desde ese mismo archivo.",
                  "Before color and photography, every page was solved in gray: hierarchy, journeys and calls to action. The wireframes live in Figma with their own component kit, UX notes and a clickable prototype; here they’re drawn from that same file (in Spanish).",
                )}
              </p>
            </div>
            <figure className="rounded-[20px] border border-panal bg-cera p-5 md:p-6">
              <figcaption className="etiqueta !text-[11px]">{t(idioma, "Arquitectura · dos audiencias, un contacto", "Architecture · two audiences, one contact")}</figcaption>
              <div className="mt-5 grid justify-items-center gap-3 text-center">
                <span className="rounded-full bg-reina px-5 py-1.5 text-sm text-cera">{t(idioma, "Inicio", "Home")}</span>
                <div className="grid w-full grid-cols-2 gap-3">
                  {arquitectura.map((g) => (
                    <div key={g.grupo} className="rounded-[16px] border border-panal p-3">
                      <p className="text-[11px] uppercase tracking-[0.16em] text-jalea">{g.grupo}</p>
                      <ul className="mt-2 space-y-1.5">
                        {g.paginas.map((x) => (
                          <li key={x.ruta} className="rounded-full bg-petalo px-3 py-1 text-[13px] text-reina">
                            {x.nombre} <span className="text-sello">{x.ruta}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <span className="rounded-full bg-reina px-5 py-1.5 text-sm text-cera">{t(idioma, "Contacto · formulario + WhatsApp", "Contact · form + WhatsApp")}</span>
              </div>
            </figure>
          </div>
          <div className="mt-10">
            <WireframesInteractivos paginas={paginasWF} finales={finalesWeb} dominio="petitedriver.com" />
          </div>
        </div>
      </section>

      <Seccion id="integraciones" etiqueta={t(idioma, "Integraciones y migraciones", "Integrations and migrations")} titulo={t(idioma, "De prototipo a producto en tres semanas", "From prototype to product in three weeks")} enfasis={t(idioma, "tres semanas", "three weeks")}>
        <ol className="relative grid gap-6 border-l border-panal pl-6 md:grid-cols-3 md:border-l-0 md:border-t md:pl-0 md:pt-6">
          {hitos.map((h) => (
            <li key={h.texto} className="relative">
              <span className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-jalea md:-top-[30px] md:left-0" aria-hidden />
              <p className="etiqueta !text-[11px]">{h.fecha}</p>
              <h3 className="mt-1 text-lg">{h.titulo}</h3>
              <p className="mt-1 text-[15px] leading-relaxed">{h.texto}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {integraciones.map((x) => (
            <li key={x.icono} className="rounded-[20px] border border-panal bg-cera p-6">
              <IconoPanal icono={x.icono} />
              <h3 className="mt-4 text-lg">{x.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{x.texto}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-sm text-sello">{t(idioma, "Hecho con", "Built with")}</span>
          {stack.map((s) => (
            <span key={s} className="rounded-full border border-panal px-3 py-1 text-[13px] text-reina">
              {s}
            </span>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-sello">
          {t(
            idioma,
            "Lo que sigue en la hoja de ruta: sincronizar los Reels de Instagram con el portafolio y recibir los formularios también por Telegram.",
            "Next on the roadmap: sync Instagram Reels with the portfolio and receive forms on Telegram too.",
          )}
        </p>
      </Seccion>

      <section id="redes" className="scroll-mt-32 bg-cera/60 py-16 md:py-20">
        <div className={contenedor}>
          <p className="etiqueta">{t(idioma, "Redes sociales", "Social media")}</p>
          <h2 className="mt-4 text-[34px] leading-tight md:text-5xl">
            {t(idioma, "Historias que se ", "Stories you ")}
            <span className="enfasis">{t(idioma, "deslizan", "swipe")}</span>
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">
            {t(
              idioma,
              "Una parrilla mensual con carruseles, historias y reels. Cada carrusel lleva investigación, fotografía propia, diseño y texto lámina por lámina.",
              "A monthly calendar with carousels, stories and reels. Each carousel takes research, my own photography, design and copy, slide by slide.",
            )}
          </p>
        </div>
        <ul className={`${contenedor} mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4`}>
          {carruseles.map((p) => (
            <li key={p.src} className="w-[240px] shrink-0 snap-start md:w-[280px]">
              <div className="overflow-hidden rounded-[16px] border border-panal">
                <Image src={p.src} alt={p.alt} width={1080} height={1350} className="h-auto w-full" sizes="280px" />
              </div>
            </li>
          ))}
        </ul>
        <p className={`${contenedor} mt-4 text-xs text-sello`}>
          {t(idioma, "Fotos del carrusel BMW: propias y de Wikimedia Commons", "BMW carousel photos: my own and from Wikimedia Commons")} (Alexander Migl, CC BY-SA 4.0; Rudolf Stricker).
        </p>

        <div className={`${contenedor} mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4`}>
          <Figura src={`${R}/manual/27.jpg`} alt={t(idioma, "Reglas del perfil y el feed de Instagram", "Instagram profile and feed rules")} ancho={1600} alto={900} pie={t(idioma, "Perfil y feed", "Profile and feed")} className="sm:col-span-2" />
          <Reel src={`${R}/video/ellas-corrieron.mp4`} poster={`${R}/video/ellas-corrieron.jpg`} titulo={t(idioma, "Ellas corrieron primero", "They raced first")} detalle={t(idioma, "Carrusel de historia", "History carousel")} proporcion="4 / 5" />
          <Reel src={`${R}/video/historia-6pm.mp4`} poster={`${R}/video/historia-6pm.jpg`} titulo="The story starts now" detalle={t(idioma, "Historia animada", "Animated story")} />
        </div>
      </section>

      <Seccion id="audiovisual" etiqueta={t(idioma, "Producción audiovisual", "Video production")} titulo={t(idioma, "Reels que cuentan historias", "Reels that tell stories")} enfasis={t(idioma, "cuentan historias", "tell stories")}>
        <p className="max-w-3xl text-lg leading-relaxed">
          {t(
            idioma,
            "Grabo con celular y dron, edito y diseño los textos en pantalla. Lanzamientos, colaboraciones con marcas y cobertura de eventos.",
            "I shoot with a phone and a drone, edit, and design the on-screen text. Launches, brand collaborations and event coverage.",
          )}
        </p>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
          <Reel src={`${R}/video/bmw-m350.mp4`} poster={`${R}/video/bmw-m350.jpg`} titulo="BMW M350i xDrive" detalle="Reel" />
          <Reel src={`${R}/video/bmw-expectativa.mp4`} poster={`${R}/video/bmw-expectativa.jpg`} titulo={t(idioma, "Esta noche, nuevo reel", "New reel tonight")} detalle={t(idioma, "Historia de expectativa", "Teaser story")} />
          <Reel src={`${R}/video/kfc.mp4`} poster={`${R}/video/kfc.jpg`} titulo="KFC × Petite Driver" detalle={t(idioma, "Reel de colaboración", "Collaboration reel")} />
          <Reel src={`${R}/video/sia-20.mp4`} poster={`${R}/video/sia-20.jpg`} titulo={t(idioma, "20 ediciones del Salón", "20 editions of the Auto Show")} detalle="Reel 1993 vs. 2026" />
        </div>
        <p className="mt-6 text-sm text-sello">{t(idioma, "Los videos se muestran sin sonido. En Instagram están completos.", "Videos play without sound. The full versions are on Instagram.")}</p>
      </Seccion>

      <section id="prensa" className="scroll-mt-32 bg-cera/60 py-16 md:py-20">
        <div className={contenedor}>
          <p className="etiqueta">{t(idioma, "Prensa y eventos", "Press and events")}</p>
          <h2 className="mt-4 max-w-3xl text-[34px] leading-tight md:text-5xl">
            {t(idioma, "Acreditada como prensa en el ", "Accredited as press at the ")}
            <span className="enfasis">{t(idioma, "Salón del Automóvil", "Bogotá Auto Show")}</span>
          </h2>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_280px]">
            <div className="grid gap-5 text-lg leading-relaxed">
              <p>
                {t(
                  idioma,
                  "Para el Salón Internacional del Automóvil 2026 en Corferias me registré como periodista y fui aprobada. Recibí los comunicados y newsletters oficiales, cubrí los lanzamientos en sitio y convertí los datos de la industria en contenido propio: el carrusel “¿Eléctrico, híbrido o gasolina?”, el reel de las 20 ediciones y la historia del último día.",
                  "For the 2026 International Auto Show at Corferias in Bogotá I registered as a journalist and was approved. I received the official press releases and newsletters, covered the launches on site and turned industry data into my own content: the “Electric, hybrid or gasoline?” carousel, the 20-editions reel and the last-day story.",
                )}
              </p>
            </div>
            <Reel src={`${R}/video/sia-historia.mp4`} poster={`${R}/video/sia-historia.jpg`} titulo={t(idioma, "Último día del Salón", "Last day of the show")} detalle={t(idioma, "Historia cinematográfica", "Cinematic story")} />
          </div>
        </div>
        <ul className={`${contenedor} mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6`}>
          {salon.map((f) => (
            <li key={f.src}>
              <Image src={f.src} alt={f.alt} width={675} height={1200} className="aspect-[3/4] h-auto w-full rounded-[14px] border border-panal object-cover" sizes="(min-width: 1024px) 180px, (min-width: 768px) 33vw, 50vw" />
            </li>
          ))}
        </ul>
        <div className={`${contenedor} mt-14`}>
          <h3 className="text-2xl">{t(idioma, "Marcas y eventos", "Brands and events")}</h3>
          <ul className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {eventos.map((e) => (
              <li key={e.src}>
                <Image src={e.src} alt={`${e.nombre}: ${e.nota}`} width={750} height={1000} className="aspect-[3/4] h-auto w-full rounded-[16px] border border-panal object-cover" sizes="(min-width: 1024px) 260px, 50vw" />
                <p className="mt-3 text-[15px] text-reina">{e.nombre}</p>
                <p className="text-sm text-sello">{e.nota}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Seccion id="analitica" etiqueta={t(idioma, "Analítica", "Analytics")} titulo={t(idioma, "Medir para saber qué contar", "Measure to know what to tell")} enfasis={t(idioma, "qué contar", "what to tell")}>
        <ul className="grid gap-4 md:grid-cols-3">
          <li className="rounded-[20px] border border-panal bg-cera p-6">
            <IconoPanal icono="travel_explore" />
            <h3 className="mt-4 text-lg">{t(idioma, "Búsqueda", "Search")}</h3>
            <p className="mt-2 text-[15px] leading-relaxed">
              {t(idioma, "Sitio verificado en Google Search Console, con sitemap, robots y metadatos para compartir en redes.", "Site verified in Google Search Console, with sitemap, robots and metadata for social sharing.")}
            </p>
          </li>
          <li className="rounded-[20px] border border-panal bg-cera p-6">
            <IconoPanal icono="smart_toy" />
            <h3 className="mt-4 text-lg">{t(idioma, "Motores de IA", "AI engines")}</h3>
            <p className="mt-2 text-[15px] leading-relaxed">
              {t(
                idioma,
                "Datos estructurados de la marca, la persona y las preguntas frecuentes para que los asistentes de IA entiendan quién es Petite Driver y qué ofrece.",
                "Structured data for the brand, the person and the FAQ so AI assistants understand who Petite Driver is and what it offers.",
              )}
            </p>
          </li>
          <li className="rounded-[20px] border border-panal bg-cera p-6">
            <IconoPanal icono="query_stats" />
            <h3 className="mt-4 text-lg">{t(idioma, "Solicitudes", "Requests")}</h3>
            <p className="mt-2 text-[15px] leading-relaxed">
              {t(
                idioma,
                "Cada formulario registra el tipo de consulta y el canal preferido. Así sé qué piden las marcas y qué contenido conviene producir.",
                "Every form records the inquiry type and preferred channel. That way I know what brands ask for and which content is worth producing.",
              )}
            </p>
          </li>
        </ul>
        <h3 className="mt-14 text-2xl">{t(idioma, "Lo que dicen los números", "What the numbers say")}</h3>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.valor} className="rounded-[20px] border border-panal bg-cera p-6">
              <dt className="etiqueta !text-[11px]">{k.etiqueta}</dt>
              <dd className="mt-2 font-[family-name:var(--font-prata)] text-4xl text-reina">{k.valor}</dd>
              <dd className="mt-2 text-[15px] leading-relaxed">{k.texto}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {barras.map((b) => (
            <div key={b.filas.length + b.titulo} className="rounded-[20px] border border-panal bg-cera p-6">
              <h4 className="text-lg">{b.titulo}</h4>
              <ul className="mt-4 grid gap-3">
                {b.filas.map((f) => (
                  <li key={f.pct + f.nombre}>
                    <div className="flex justify-between text-[15px]">
                      <span>{f.nombre}</span>
                      <span className="text-reina">{f.pct}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-flor">
                      <div className="h-full rounded-full bg-jalea" style={{ width: `${f.pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-sello">{t(idioma, "Cifras de la audiencia de Petite Driver publicadas en su media kit 2026.", "Petite Driver audience figures published in its 2026 media kit.")}</p>
      </Seccion>

      <SiguienteCaso href="/trabajo/honeycomb" nombre="Honeycomb" idioma={idioma} />
    </article>
  );
}

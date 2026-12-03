import type { Metadata } from "next";
import Image from "next/image";
import { CasoCabecera, Figura, Seccion, SiguienteCaso, contenedor } from "@/components/sitio/Caso";
import { Hojeador } from "@/components/sitio/Hojeador";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { NavFacetas } from "@/components/sitio/NavFacetas";
import { Navegador } from "@/components/sitio/Navegador";
import { Reel } from "@/components/sitio/Reel";

export const metadata: Metadata = {
  title: "Petite Driver",
  description:
    "Caso de estudio por procesos: estrategia, rebranding, manual de marca, sitio web, integraciones, redes, producción audiovisual, prensa y analítica de Petite Driver.",
  alternates: { canonical: "/trabajo/petite-driver" },
  openGraph: { images: [{ url: "/sitio/petite-driver/manual/01.jpg", alt: "Petite Driver" }] },
};

const R = "/sitio/petite-driver";

const facetas = [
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

const etapas = [
  { icono: "explore", titulo: "Descubrir", texto: "Propósito, audiencia y voz: a quién le hablamos y qué no queremos ser." },
  { icono: "draw", titulo: "Explorar", texto: "Seis tipografías probadas sobre el mismo lettering antes de elegir una." },
  { icono: "palette", titulo: "Sistematizar", texto: "Logo, monograma, color, tipografía y línea racing en un manual de 34 páginas." },
  { icono: "web", titulo: "Construir", texto: "Arquitectura, contenido, UI y código del sitio, con formularios conectados." },
  { icono: "movie", titulo: "Producir", texto: "Parrilla de contenido: carruseles, historias, reels y cobertura de eventos." },
  { icono: "monitoring", titulo: "Medir", texto: "Search Console, datos estructurados y formularios que dicen qué piden las marcas." },
];

const pilares = [
  { icono: "speed", titulo: "La potencia", texto: "Lo que se siente al salir de una curva: respuesta, chasis y sonido auténtico." },
  { icono: "design_services", titulo: "El diseño", texto: "Los carros como escultura rodante: proporciones, cabina, acabados y estilo motorsport." },
  { icono: "movie", titulo: "La narrativa", texto: "Lugares, personas y comunidad: historias audiovisuales que perduran y conectan con marcas." },
];

const tipografias = [
  { src: "unbounded", letra: "A", nombre: "Unbounded", idea: "Gran angular", nota: "Velocidad y horizontalidad, pero pesada en un avatar." },
  { src: "sofia-sans", letra: "B", nombre: "Sofia Sans Extra Condensed", idea: "Paddock", nota: "Aire de telemetría; sin el rosa se sentía fría." },
  { src: "tektur", letra: "C", nombre: "Tektur", idea: "Ingeniería", nota: "Cortes angulares de pieza mecánica. La elegida.", elegida: true },
  { src: "bricolage", letra: "D", nombre: "Bricolage Grotesque", idea: "Revista", nota: "Curvas con carácter, menos deportiva a primera vista." },
  { src: "gabarito", letra: "E", nombre: "Gabarito", idea: "Ternura", nota: "Amable y redonda; se acercaba a lo infantil." },
  { src: "rethink", letra: "F", nombre: "Rethink Sans", idea: "Equipo", nota: "La opción más segura y la menos memorable." },
];

// Títulos de cada página del manual, en orden.
const titulosManual = [
  "Portada", "Contenido", "Cambiando el paradigma del mundo motor", "Pilares", "Si Petite Driver fuera una persona",
  "Cómo hablamos", "Sistema de logo", "Construcción del apilado", "Construcción del horizontal", "Monograma Pd",
  "Construcción del monograma", "Firma ejecutiva", "Fondo oscuro", "Fondo claro", "Glass design",
  "Variaciones de color", "Usos incorrectos", "Logo sobre fotografía", "Paleta de color", "Combinaciones accesibles",
  "Tipografía", "Jerarquía", "La letra en contorno", "Elementos gráficos", "Línea gráfica racing",
  "Fotografía", "Redes: perfil y feed", "Redes: post de foto", "Redes: carrusel", "Redes: historias",
  "Redes: reels", "Web y media kit", "Papelería y firma", "Cierre",
];
const paginasManual = titulosManual.map((titulo, i) => ({ src: `${R}/manual/${String(i + 1).padStart(2, "0")}.jpg`, titulo }));
const capitulosManual = [
  { nombre: "Portada", desde: 0 },
  { nombre: "Esencia", desde: 2 },
  { nombre: "Logotipo", desde: 6 },
  { nombre: "Color", desde: 18 },
  { nombre: "Tipografía", desde: 20 },
  { nombre: "Lenguaje visual", desde: 23 },
  { nombre: "Aplicaciones", desde: 26 },
];

const etapasWeb = [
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

const vistasWeb = [
  { nombre: "Inicio", ruta: "/", src: `${R}/web/inicio.jpg`, nota: "Lema de marca en tres líneas, video de fondo y dos caminos claros: campaña o portafolio." },
  { nombre: "Sobre", ruta: "/sobre-petite-driver", src: `${R}/web/sobre.jpg`, nota: "La persona detrás de la marca: el sitio es de una creadora, no de una agencia." },
  { nombre: "Portafolio", ruta: "/portafolio", src: `${R}/web/portafolio.jpg`, nota: "Marcas en escena: activaciones, lanzamientos y eventos con año y marca en cada pieza." },
  { nombre: "Servicios", ruta: "/servicios", src: `${R}/web/servicios.jpg`, nota: "Qué se puede contratar, explicado en el idioma de quien compra contenido." },
  { nombre: "Para marcas", ruta: "/para-marcas", src: `${R}/web/para-marcas.jpg`, nota: "La página de venta: marcas que ya confiaron, servicios y preguntas frecuentes." },
  { nombre: "Media kit", ruta: "/media-kit", src: `${R}/web/media-kit.jpg`, nota: "Perfil, audiencia y alcance en una página que se puede compartir con una agencia." },
  { nombre: "Contacto", ruta: "/contacto", src: `${R}/web/contacto.jpg`, nota: "Formulario con tipo de consulta y canal preferido, para responder por donde la marca prefiera." },
];

const hitos = [
  { fecha: "16 oct", titulo: "Prototipo", texto: "Primera versión en Lovable para validar estructura y contenido." },
  { fecha: "21 – 27 oct", titulo: "Contenido y contacto", texto: "Portafolio por carro, formulario, botón de WhatsApp y redes sociales." },
  { fecha: "29 oct", titulo: "Migración", texto: "Salida de Lovable a código propio, build en Vercel y base de datos Supabase con reglas de seguridad (RLS)." },
  { fecha: "30 oct", titulo: "Dominio y SEO", texto: "Migración a petitedriver.com, correo hola@, avisos de formularios por correo, Search Console y datos estructurados." },
  { fecha: "1 nov", titulo: "Detalles", texto: "Páginas de error con la marca, selector de modo de manejo y sección de audiencia en el media kit." },
  { fecha: "3 nov", titulo: "Marca oficial", texto: "Integración del kit de marca 2026: logos, favicons y paleta en todo el sitio." },
];

const stack = ["React 19", "TanStack Start", "Tailwind CSS", "Vite", "Supabase", "Vercel", "Schema.org", "Google Search Console"];

const integraciones = [
  { icono: "move_up", titulo: "De Lovable a código propio", texto: "El prototipo pasó a un repositorio propio, sin dependencias de la plataforma, con build y despliegue en Vercel." },
  { icono: "dns", titulo: "Dominio petitedriver.com", texto: "Migración del dominio con correo de marca y verificación en Google." },
  { icono: "database", titulo: "Leads en Supabase", texto: "Cada formulario se guarda con reglas de seguridad: el público solo puede escribir, nunca leer." },
  { icono: "mail", titulo: "Avisos por correo", texto: "Cada solicitud llega al correo con su tipo de consulta y canal preferido." },
  { icono: "chat", titulo: "WhatsApp e Instagram", texto: "Botón flotante de WhatsApp y enlaces a redes en todo el sitio." },
  { icono: "schema", titulo: "Datos estructurados", texto: "JSON-LD y FAQPage para buscadores y motores de IA, además de sitemap y robots." },
];

const carruseles = [
  { src: `${R}/gasolina-1.jpg`, alt: "Carrusel De gasolina a eléctrico, portada" },
  { src: `${R}/gasolina-2.jpg`, alt: "Carrusel De gasolina a eléctrico, lámina 2" },
  { src: `${R}/gasolina-3.jpg`, alt: "Carrusel De gasolina a eléctrico, lámina 3" },
  { src: `${R}/gasolina-4.jpg`, alt: "Carrusel De gasolina a eléctrico, lámina 4" },
  { src: `${R}/bmw-1.jpg`, alt: "Carrusel 8 generaciones del BMW Serie 3, portada" },
  { src: `${R}/bmw-2.jpg`, alt: "Carrusel 8 generaciones del BMW Serie 3, lámina 2" },
  { src: `${R}/bmw-3.jpg`, alt: "Carrusel 8 generaciones del BMW Serie 3, BMW 323 E21" },
  { src: `${R}/bmw-4.jpg`, alt: "Carrusel 8 generaciones del BMW Serie 3, BMW M3 E30" },
];

const versionesCarrusel = [
  { src: `${R}/carrusel/v1.jpg`, nombre: "Versión 1", nota: "Foto en la entrada del Salón y el titular sobre negro." },
  { src: `${R}/carrusel/v2.jpg`, nombre: "Versión 2", nota: "El mismo encuadre con el fondo desenfocado." },
  { src: `${R}/gasolina-1.jpg`, nombre: "Final", nota: "El carro como protagonista, contorno en la palabra clave y una línea de propulsión del 01 al 05 que guía el carrusel." },
];

const salon = [
  { src: `${R}/salon/4153.jpg`, alt: "María Alejandra en la entrada de Corferias durante el Salón Internacional del Automóvil 2026" },
  { src: `${R}/salon/4362.jpg`, alt: "Cobertura junto a un superdeportivo amarillo en el Salón" },
  { src: `${R}/salon/4297.jpg`, alt: "Recorrido por los pabellones del Salón" },
  { src: `${R}/salon/4446.jpg`, alt: "Porsche 911 en exhibición" },
  { src: `${R}/salon/4438.jpg`, alt: "Lanzamiento de Leapmotor en el Salón" },
  { src: `${R}/salon/4462.jpg`, alt: "Audi RS 5 Sedán en exhibición" },
];

const eventos = [
  { src: `${R}/salon/rent4racing.jpg`, nombre: "Rent4Racing", nota: "Cobertura en pista y track days" },
  { src: `${R}/salon/carfest.jpg`, nombre: "Exposición de clásicos", nota: "Recorrido entre clásicos en Bogotá" },
  { src: `${R}/salon/automotora-vw.jpg`, nombre: "Automotora (Volkswagen)", nota: "Activación y vitrina de concesionario" },
  { src: `${R}/salon/rolling.jpg`, nombre: "Rolling", nota: "Streetwear y cultura motor" },
];

const kpis = [
  { etiqueta: "Alcance", valor: "+250K", texto: "Visualizaciones e impresiones mensuales estimadas en video vertical y contenido editorial." },
  { etiqueta: "Interacción", valor: "8.4%", texto: "Tasa de interacción promedio en publicaciones automotrices." },
  { etiqueta: "Público principal", valor: "18–35", texto: "Años: adultos jóvenes con capacidad de compra de vehículos, partes y experiencias." },
  { etiqueta: "Mujeres", valor: "36%", texto: "De la audiencia, en un sector donde llegarles es difícil para las marcas." },
];

const barras = [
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

export default function PetiteDriver() {
  return (
    <article>
      <CasoCabecera
        ruta={[
          { nombre: "Inicio", href: "/" },
          { nombre: "Trabajo", href: "/trabajo" },
          { nombre: "Petite Driver", href: "/trabajo/petite-driver" },
        ]}
        etiqueta="Caso · Marca propia"
        titulo="Petite Driver"
        lema="The driver. The machine. The story."
        intro="Mi plataforma creativa sobre cultura automotriz. La hice de punta a punta: estrategia, rebranding, manual de marca, sitio web con sus integraciones, contenido para redes, producción audiovisual y cobertura de prensa. Aquí está el proceso, no solo el resultado."
        datos={[
          { etiqueta: "Mi rol", valor: "Todo: estrategia, marca, diseño, código y contenido" },
          { etiqueta: "Año", valor: "2026" },
          { etiqueta: "Entregables", valor: "Manual de 34 páginas, kit de marca, sitio web y parrilla" },
          { etiqueta: "Herramientas", valor: "Figma, Canva, React, Supabase, Vercel, edición de video" },
        ]}
        enlace={{ href: "https://petitedriver.com", texto: "Ver petitedriver.com" }}
      />

      <div className={`${contenedor} mt-14`}>
        <Figura src={`${R}/manual/01.jpg`} alt="Portada del manual de marca de Petite Driver" ancho={1600} alto={900} prioridad />
      </div>

      <NavFacetas facetas={facetas} className="mt-14" />

      <Seccion id="proceso" etiqueta="Proceso" titulo="Seis etapas, una sola persona" enfasis="una sola persona">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {etapas.map((e, i) => (
            <li key={e.titulo} className="rounded-[20px] border border-panal bg-cera p-6">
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

      <Seccion id="estrategia" etiqueta="Estrategia" titulo="El carro cambia. El skill permanece." enfasis="El skill permanece.">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="grid gap-5 text-lg leading-relaxed">
            <p>
              Petite Driver nace para romper la idea de que el mundo motor es un club cerrado. Para las marcas es una voz
              que conecta con audiencias nuevas y convierte cada lanzamiento en historia.
            </p>
            <p>
              El propósito es pasar de “mira este carro” a “ven a vivir esta experiencia conmigo”. Antes de diseñar nada
              definí la personalidad (segura, natural, con criterio y con humor) y lo que la marca no es: ni influencer
              genérica, ni look de concesionario, ni poses artificiales.
            </p>
          </div>
          <Figura src={`${R}/manual/03.jpg`} alt="Esencia de marca: cambiando el paradigma del mundo motor" ancho={1600} alto={900} />
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {pilares.map((p) => (
            <li key={p.titulo} className="rounded-[20px] border border-panal bg-cera p-6">
              <IconoPanal icono={p.icono} />
              <h3 className="mt-4 text-xl">{p.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{p.texto}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Figura src={`${R}/manual/05.jpg`} alt="Si Petite Driver fuera una persona: segura, natural, con criterio y con humor" ancho={1600} alto={900} pie="Personalidad y lo que no somos" />
          <Figura src={`${R}/manual/06.jpg`} alt="Cómo hablamos: titulares, frases de marca y ejemplos de tono" ancho={1600} alto={900} pie="Voz y frases de marca" />
        </div>
      </Seccion>

      <section id="rebranding" className="scroll-mt-32 bg-cera/60 py-16 md:py-20">
        <div className={contenedor}>
          <p className="etiqueta">Rebranding</p>
          <h2 className="mt-4 max-w-3xl text-[34px] leading-tight md:text-5xl">
            Seis tipografías antes de <span className="enfasis">un logo</span>
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">
            Probé el mismo lettering en seis familias recientes de Google Fonts, todas con licencia abierta, en tres
            tamaños y sobre la paleta de trabajo. Cada una contaba una idea distinta de velocidad. Ganó Tektur por sus
            cortes de pieza mecánica, y desde ahí redibujé el logo: inclinación de 10°, marco y un destello rosa como
            firma.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tipografias.map((t) => (
              <li
                key={t.src}
                className={`overflow-hidden rounded-[20px] border bg-cera ${t.elegida ? "border-jalea ring-1 ring-jalea" : "border-panal"}`}
              >
                <Image src={`${R}/logo/${t.src}.jpg`} alt={`Prueba del logo en ${t.nombre}`} width={1000} height={600} className="h-auto w-full" sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw" />
                <div className="border-t border-panal p-5">
                  <p className="etiqueta !text-[11px]">
                    {t.letra} · {t.idea}
                    {t.elegida && " · elegida"}
                  </p>
                  <h3 className="mt-1 text-lg">{t.nombre}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed">{t.nota}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div className="grid place-items-center rounded-[20px] border border-panal p-10" style={{ background: "#F5EFE9" }}>
              <Image src={`${R}/logo/final.png`} alt="Logo final de Petite Driver, apilado con destello rosa" width={1000} height={600} className="h-auto w-full max-w-md" sizes="(min-width: 1024px) 450px, 90vw" />
            </div>
            <div>
              <h3 className="text-2xl">El lanzamiento también se diseñó</h3>
              <p className="mt-3 text-lg leading-relaxed">
                La nueva identidad salió el 5 de noviembre con una cuenta regresiva en historias que terminó a las 6 p. m.
                Diseñé varias versiones de cada momento y publiqué tres, junto con el carrusel que presentó la marca.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 md:grid-cols-4">
            {[1, 2, 3].map((n) => (
              <Image key={n} src={`${R}/historias/final-${n}.jpg`} alt={`Historia publicada ${n} de la cuenta regresiva`} width={540} height={960} className="h-auto w-full rounded-[16px] border border-panal" sizes="(min-width: 768px) 25vw, 33vw" />
            ))}
            <div className="col-span-3 md:col-span-1">
              <Reel src={`${R}/video/nueva-identidad.mp4`} poster={`${R}/video/nueva-identidad.jpg`} titulo="Carrusel Nueva identidad" detalle="Publicado el 5 de noviembre" proporcion="4 / 5" />
            </div>
          </div>
          <details className="group mt-6 rounded-[20px] border border-panal bg-cera p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between text-reina">
              Ver algunas historias que quedaron fuera
              <span className="material-symbols-outlined transition-transform group-open:rotate-180" aria-hidden>
                expand_more
              </span>
            </summary>
            <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {[1, 2, 3, 4, 5].map((n) => (
                <Image key={n} src={`${R}/historias/descartada-${n}.jpg`} alt={`Historia descartada ${n}`} width={540} height={960} className="h-auto w-full rounded-[12px] border border-panal opacity-90" sizes="20vw" />
              ))}
            </div>
          </details>
        </div>
      </section>

      <Seccion id="manual" etiqueta="Manual de marca" titulo="34 páginas para que todo salga coherente" enfasis="coherente">
        <p className="mb-8 max-w-3xl text-lg leading-relaxed">
          Esencia, logotipo, color, tipografía, lenguaje visual y aplicaciones. Pasa las hojas con las flechas, el teclado o
          deslizando el dedo, salta por capítulos o descárgalo en PDF.
        </p>
        <Hojeador paginas={paginasManual} capitulos={capitulosManual} pdf={`${R}/petite-driver-manual-de-marca-2026.pdf`} />
      </Seccion>

      <section id="sitio-web" className="scroll-mt-32 bg-cera/60 py-16 md:py-20">
        <div className={contenedor}>
          <p className="etiqueta">Sitio web · UX y UI</p>
          <h2 className="mt-4 max-w-3xl text-[34px] leading-tight md:text-5xl">
            Un sitio para la comunidad <span className="enfasis">y para las marcas</span>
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
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_240px] lg:items-start">
            <Navegador dominio="petitedriver.com" vistas={vistasWeb} />
            <figure className="mx-auto w-[220px] lg:mt-14">
              <div className="overflow-hidden rounded-[30px] border-[6px] border-tinta bg-tinta">
                <Image src={`${R}/web/movil.jpg`} alt="Inicio de petitedriver.com en el celular" width={780} height={1688} className="h-auto w-full" sizes="220px" />
              </div>
              <figcaption className="mt-3 text-center text-sm text-sello">Versión móvil</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <Seccion id="integraciones" etiqueta="Integraciones y migraciones" titulo="De prototipo a producto en tres semanas" enfasis="tres semanas">
        <ol className="relative grid gap-6 border-l border-panal pl-6 md:grid-cols-3 md:border-l-0 md:border-t md:pl-0 md:pt-6">
          {hitos.map((h) => (
            <li key={h.titulo} className="relative">
              <span className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-jalea md:-top-[30px] md:left-0" aria-hidden />
              <p className="etiqueta !text-[11px]">{h.fecha}</p>
              <h3 className="mt-1 text-lg">{h.titulo}</h3>
              <p className="mt-1 text-[15px] leading-relaxed">{h.texto}</p>
            </li>
          ))}
        </ol>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {integraciones.map((x) => (
            <li key={x.titulo} className="rounded-[20px] border border-panal bg-cera p-6">
              <IconoPanal icono={x.icono} />
              <h3 className="mt-4 text-lg">{x.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{x.texto}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-sm text-sello">Hecho con</span>
          {stack.map((s) => (
            <span key={s} className="rounded-full border border-panal px-3 py-1 text-[13px] text-reina">
              {s}
            </span>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-sello">
          Lo que sigue en la hoja de ruta: sincronizar los Reels de Instagram con el portafolio y recibir los formularios
          también por Telegram.
        </p>
      </Seccion>

      <section id="redes" className="scroll-mt-32 bg-cera/60 py-16 md:py-20">
        <div className={contenedor}>
          <p className="etiqueta">Redes sociales</p>
          <h2 className="mt-4 text-[34px] leading-tight md:text-5xl">
            Historias que se <span className="enfasis">deslizan</span>
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">
            Una parrilla mensual con carruseles, historias y reels. Cada carrusel lleva investigación, fotografía propia,
            diseño y texto lámina por lámina.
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
          Fotos del carrusel BMW: propias y de Wikimedia Commons (Alexander Migl, CC BY-SA 4.0; Rudolf Stricker).
        </p>

        <div className={`${contenedor} mt-14`}>
          <h3 className="text-2xl">Cómo llegó un carrusel a su versión final</h3>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {versionesCarrusel.map((v, i) => (
              <li key={v.nombre}>
                <div className={`overflow-hidden rounded-[16px] border ${i === 2 ? "border-jalea" : "border-panal"}`}>
                  <Image src={v.src} alt={`Portada del carrusel ¿Eléctrico, híbrido o gasolina?, ${v.nombre.toLowerCase()}`} width={720} height={900} className="h-auto w-full" sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <p className="etiqueta mt-4 !text-[11px]">{v.nombre}</p>
                <p className="mt-1 text-[15px] leading-relaxed">{v.nota}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className={`${contenedor} mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4`}>
          <Figura src={`${R}/manual/27.jpg`} alt="Reglas del perfil y el feed de Instagram" ancho={1600} alto={900} pie="Perfil y feed" className="sm:col-span-2" />
          <Reel src={`${R}/video/ellas-corrieron.mp4`} poster={`${R}/video/ellas-corrieron.jpg`} titulo="Ellas corrieron primero" detalle="Carrusel de historia" proporcion="4 / 5" />
          <Reel src={`${R}/video/historia-6pm.mp4`} poster={`${R}/video/historia-6pm.jpg`} titulo="The story starts now" detalle="Historia animada" />
        </div>
      </section>

      <Seccion id="audiovisual" etiqueta="Producción audiovisual" titulo="Grabar, editar y volver a editar" enfasis="volver a editar">
        <p className="max-w-3xl text-lg leading-relaxed">
          Grabo con celular y dron, edito y diseño los textos en pantalla. El reel del BMW M350i llegó a la octava versión
          antes de publicarse, con una historia de expectativa ese mismo día.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
          <Reel src={`${R}/video/bmw-m350.mp4`} poster={`${R}/video/bmw-m350.jpg`} titulo="BMW M350i xDrive" detalle="Reel · versión 8" />
          <Reel src={`${R}/video/bmw-expectativa.mp4`} poster={`${R}/video/bmw-expectativa.jpg`} titulo="Esta noche, nuevo reel" detalle="Historia de expectativa" />
          <Reel src={`${R}/video/kfc.mp4`} poster={`${R}/video/kfc.jpg`} titulo="KFC × Petite Driver" detalle="Reel de colaboración" />
          <Reel src={`${R}/video/sia-20.mp4`} poster={`${R}/video/sia-20.jpg`} titulo="20 ediciones del Salón" detalle="Reel 1993 vs. 2026" />
        </div>
        <p className="mt-6 text-sm text-sello">Los videos se muestran sin sonido. En Instagram están completos.</p>
      </Seccion>

      <section id="prensa" className="scroll-mt-32 bg-cera/60 py-16 md:py-20">
        <div className={contenedor}>
          <p className="etiqueta">Prensa y eventos</p>
          <h2 className="mt-4 max-w-3xl text-[34px] leading-tight md:text-5xl">
            Acreditada como prensa en el <span className="enfasis">Salón del Automóvil</span>
          </h2>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_280px]">
            <div className="grid gap-5 text-lg leading-relaxed">
              <p>
                Para el Salón Internacional del Automóvil 2026 en Corferias me registré como periodista y fui aprobada.
                Recibí los comunicados y newsletters oficiales, cubrí los lanzamientos en sitio y convertí los datos de la
                industria en contenido propio: el carrusel “¿Eléctrico, híbrido o gasolina?”, el reel de las 20 ediciones
                y la historia del último día.
              </p>
            </div>
            <Reel src={`${R}/video/sia-historia.mp4`} poster={`${R}/video/sia-historia.jpg`} titulo="Último día del Salón" detalle="Historia cinematográfica" />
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
          <h3 className="text-2xl">Marcas y eventos</h3>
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

      <Seccion id="analitica" etiqueta="Analítica" titulo="Medir para saber qué contar" enfasis="qué contar">
        <ul className="grid gap-4 md:grid-cols-3">
          <li className="rounded-[20px] border border-panal bg-cera p-6">
            <IconoPanal icono="travel_explore" />
            <h3 className="mt-4 text-lg">Búsqueda</h3>
            <p className="mt-2 text-[15px] leading-relaxed">
              Sitio verificado en Google Search Console, con sitemap, robots y metadatos para compartir en redes.
            </p>
          </li>
          <li className="rounded-[20px] border border-panal bg-cera p-6">
            <IconoPanal icono="smart_toy" />
            <h3 className="mt-4 text-lg">Motores de IA</h3>
            <p className="mt-2 text-[15px] leading-relaxed">
              Datos estructurados de la marca, la persona y las preguntas frecuentes para que los asistentes de IA
              entiendan quién es Petite Driver y qué ofrece.
            </p>
          </li>
          <li className="rounded-[20px] border border-panal bg-cera p-6">
            <IconoPanal icono="query_stats" />
            <h3 className="mt-4 text-lg">Solicitudes</h3>
            <p className="mt-2 text-[15px] leading-relaxed">
              Cada formulario registra el tipo de consulta y el canal preferido. Así sé qué piden las marcas y qué
              contenido conviene producir.
            </p>
          </li>
        </ul>
        <h3 className="mt-14 text-2xl">Lo que dicen los números</h3>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.etiqueta} className="rounded-[20px] border border-panal bg-cera p-6">
              <dt className="etiqueta !text-[11px]">{k.etiqueta}</dt>
              <dd className="mt-2 font-[family-name:var(--font-prata)] text-4xl text-reina">{k.valor}</dd>
              <dd className="mt-2 text-[15px] leading-relaxed">{k.texto}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {barras.map((b) => (
            <div key={b.titulo} className="rounded-[20px] border border-panal bg-cera p-6">
              <h4 className="text-lg">{b.titulo}</h4>
              <ul className="mt-4 grid gap-3">
                {b.filas.map((f) => (
                  <li key={f.nombre}>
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
        <p className="mt-4 text-sm text-sello">Cifras de la audiencia de Petite Driver publicadas en su media kit 2026.</p>
      </Seccion>

      <SiguienteCaso href="/trabajo/santuario" nombre="Santuario App" />
    </article>
  );
}

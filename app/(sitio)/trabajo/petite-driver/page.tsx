import type { Metadata } from "next";
import Image from "next/image";
import { CasoCabecera, Figura, Seccion, SiguienteCaso, contenedor } from "@/components/sitio/Caso";
import { IconoPanal } from "@/components/sitio/IconoPanal";

export const metadata: Metadata = {
  title: "Petite Driver",
  description:
    "Caso de estudio: identidad, sistema visual y contenido de Petite Driver, la plataforma creativa de María Alejandra Tavera sobre cultura automotriz.",
  alternates: { canonical: "/trabajo/petite-driver" },
  openGraph: { images: [{ url: "/sitio/petite-driver/manual-01.jpg", alt: "Petite Driver" }] },
};

const pilares = [
  { icono: "speed", titulo: "La potencia", texto: "Lo que se siente al salir de una curva: respuesta, chasis y sonido auténtico." },
  { icono: "design_services", titulo: "El diseño", texto: "Los carros como escultura rodante: proporciones, cabina, acabados y estilo motorsport." },
  { icono: "movie", titulo: "La narrativa", texto: "Lugares, personas y comunidad: historias audiovisuales que perduran y conectan con marcas." },
];

const sistema = [
  { src: "/sitio/petite-driver/manual-07.jpg", alt: "Sistema de logo de Petite Driver: apilado, horizontal y con marco", nombre: "Sistema de logo" },
  { src: "/sitio/petite-driver/manual-10.jpg", alt: "Monograma Pd con destello rosa", nombre: "Monograma" },
  { src: "/sitio/petite-driver/manual-19.jpg", alt: "Paleta de color: rosa, carbón, plum, marfil y blush", nombre: "Color" },
  { src: "/sitio/petite-driver/manual-21.jpg", alt: "Tipografías: Big Shoulders Display, Archivo y JetBrains Mono", nombre: "Tipografía" },
  { src: "/sitio/petite-driver/manual-25.jpg", alt: "Línea gráfica racing con banderas, números y texto en contorno", nombre: "Línea gráfica racing" },
  { src: "/sitio/petite-driver/manual-15.jpg", alt: "Logo en versiones de vidrio sobre fotografía", nombre: "Glass design" },
];

const aplicaciones = [
  { src: "/sitio/petite-driver/manual-26.jpg", alt: "Dirección de fotografía de la marca", nombre: "Fotografía" },
  { src: "/sitio/petite-driver/manual-29.jpg", alt: "Plantillas de carrusel para Instagram", nombre: "Carruseles" },
  { src: "/sitio/petite-driver/manual-30.jpg", alt: "Plantillas de historias para Instagram", nombre: "Historias" },
  { src: "/sitio/petite-driver/manual-32.jpg", alt: "Sitio web y media kit de Petite Driver", nombre: "Web y media kit" },
  { src: "/sitio/petite-driver/manual-33.jpg", alt: "Papelería, tarjetas y firma de correo", nombre: "Papelería y firma" },
];

const publicaciones = [
  { src: "/sitio/petite-driver/gasolina-1.jpg", alt: "Carrusel De gasolina a eléctrico, portada" },
  { src: "/sitio/petite-driver/gasolina-2.jpg", alt: "Carrusel De gasolina a eléctrico, lámina 2" },
  { src: "/sitio/petite-driver/gasolina-3.jpg", alt: "Carrusel De gasolina a eléctrico, lámina 3" },
  { src: "/sitio/petite-driver/gasolina-4.jpg", alt: "Carrusel De gasolina a eléctrico, lámina 4" },
  { src: "/sitio/petite-driver/bmw-1.jpg", alt: "Carrusel 8 generaciones del BMW Serie 3, portada" },
  { src: "/sitio/petite-driver/bmw-2.jpg", alt: "Carrusel 8 generaciones del BMW Serie 3, lámina 2" },
  { src: "/sitio/petite-driver/bmw-3.jpg", alt: "Carrusel 8 generaciones del BMW Serie 3, BMW 323 E21" },
  { src: "/sitio/petite-driver/bmw-4.jpg", alt: "Carrusel 8 generaciones del BMW Serie 3, BMW M3 E30" },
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
        intro="Mi plataforma creativa sobre cultura automotriz: una mujer que maneja, modifica y habla de carros con criterio. Diseñé la identidad completa, el sistema visual y las plantillas, y produzco el contenido: fotografía, video, carruseles e historias."
        datos={[
          { etiqueta: "Mi rol", valor: "Marca, dirección de arte y contenido" },
          { etiqueta: "Año", valor: "2026" },
          { etiqueta: "Entregables", valor: "Manual de 34 páginas, kit de marca y parrilla" },
          { etiqueta: "Herramientas", valor: "Figma, Canva, edición de video" },
        ]}
      />

      <div className={`${contenedor} mt-14`}>
        <Figura src="/sitio/petite-driver/manual-01.jpg" alt="Portada del manual de marca de Petite Driver" ancho={1600} alto={900} prioridad />
      </div>

      <Seccion etiqueta="La idea" titulo="El carro cambia. El skill permanece." enfasis="El skill permanece.">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="grid gap-5 text-lg leading-relaxed">
            <p>
              Petite Driver nace para romper la idea de que el mundo motor es un club cerrado. Para las marcas es una voz
              que conecta con audiencias nuevas y convierte cada lanzamiento en historia.
            </p>
            <p>
              El propósito es pasar de “mira este carro” a “ven a vivir esta experiencia conmigo”: contar la cultura
              automotriz desde la cabina, con criterio y sin filtros.
            </p>
          </div>
          <Figura src="/sitio/petite-driver/manual-03.jpg" alt="Esencia de marca: cambiando el paradigma del mundo motor" ancho={1600} alto={900} />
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
      </Seccion>

      <Seccion etiqueta="Sistema visual" titulo="Una identidad con actitud racing" enfasis="racing">
        <p className="max-w-3xl text-lg leading-relaxed">
          Logo en tres formatos con un destello rosa como firma, monograma Pd, paleta de rosa, carbón y plum, y una línea
          gráfica tomada de las carreras: banderas, números en contorno y telemetría. Todo documentado para que cualquier
          pieza nueva salga coherente.
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {sistema.map((s) => (
            <li key={s.src}>
              <Figura src={s.src} alt={s.alt} ancho={1600} alto={900} pie={s.nombre} />
            </li>
          ))}
        </ul>
      </Seccion>

      <section className="bg-cera/60 py-16 md:py-20">
        <div className={contenedor}>
          <p className="etiqueta">Contenido</p>
          <h2 className="mt-4 text-[34px] leading-tight md:text-5xl">
            Historias que se <span className="enfasis">deslizan</span>
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed">
            Carruseles como “De gasolina a eléctrico” y “8 generaciones del BMW Serie 3”: investigación, fotografía propia,
            diseño y texto en cada lámina.
          </p>
        </div>
        <ul className={`${contenedor} mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4`}>
          {publicaciones.map((p) => (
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
      </section>

      <Seccion etiqueta="Aplicaciones" titulo="Del feed a la tarjeta" enfasis="tarjeta">
        <div className="grid gap-6 lg:grid-cols-[1fr_.45fr] lg:items-start">
          <ul className="grid gap-6 sm:grid-cols-2">
            {aplicaciones.map((a) => (
              <li key={a.src}>
                <Figura src={a.src} alt={a.alt} ancho={1600} alto={900} pie={a.nombre} />
              </li>
            ))}
          </ul>
          <Figura src="/sitio/petite-driver/historia-sia.jpg" alt="Historia del último día del Salón Internacional del Automóvil" ancho={1080} alto={1920} pie="Historia · Salón Internacional del Automóvil" />
        </div>
      </Seccion>

      <SiguienteCaso href="/trabajo/santuario" nombre="Santuario App" />
    </article>
  );
}

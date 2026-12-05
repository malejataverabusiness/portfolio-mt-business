import type { Metadata } from "next";
import { Abeja } from "@/components/sitio/Abeja";
import { Boton } from "@/components/sitio/Boton";
import { CasoCabecera, Figura, Seccion, SiguienteCaso, contenedor } from "@/components/sitio/Caso";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { PasosProceso } from "@/components/sitio/PasosProceso";
import { honeycombDe } from "@/content/honeycomb";
import { esIdioma, meta, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/trabajo/honeycomb", {
    title: "Honeycomb",
    description: t(
      idioma,
      "Caso de estudio: Honeycomb, el sistema de marca y de diseño de mtb labs 2027. Concepto, abeja reina, color, tipografía, íconos, componentes y movimiento.",
      "Case study: Honeycomb, the brand and design system of mtb labs 2027. Concept, queen bee, color, typography, icons, components and motion.",
    ),
    imagen: { url: "/sitio/honeycomb/logo-sello.webp", alt: t(idioma, "Logo y sello de mtb labs", "mtb labs logo and seal") },
  });
}

export default async function Honeycomb({ params }: Props) {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  const { abeja, aplicaciones, colores, concepto, direcciones, iconos, movimiento, paletas, reglasColor, tipos } = honeycombDe(idioma);
  return (
    <article>
      <CasoCabecera
        ruta={[
          { nombre: t(idioma, "Inicio", "Home"), href: "/" },
          { nombre: t(idioma, "Trabajo", "Work"), href: "/trabajo" },
          { nombre: "Honeycomb", href: "/trabajo/honeycomb" },
        ]}
        etiqueta={t(idioma, "Caso · Proyecto propio", "Case study · Personal project")}
        titulo="Honeycomb"
        lema={t(idioma, "El sistema detrás de mi marca", "The system behind my brand")}
        intro={t(idioma, "El rediseño de mtb labs para 2027: concepto, abeja reina, color, tipografía, íconos y componentes. Lo diseñé en Figma y lo llevé a código; este sitio está hecho con él.", "The 2027 redesign of mtb labs: concept, queen bee, color, typography, icons and components. I designed it in Figma and took it to code; this site is built with it.")}
        idioma={idioma}
        datos={[
          { etiqueta: t(idioma, "Mi rol", "My role"), valor: t(idioma, "Marca, sistema y código", "Brand, system and code") },
          { etiqueta: t(idioma, "Herramientas", "Tools"), valor: "Figma, Next.js, Tailwind" },
          { etiqueta: t(idioma, "Año", "Year"), valor: "2026" },
          { etiqueta: t(idioma, "Se usa en", "Used in"), valor: t(idioma, "Sitio, redes, CV y manual", "Website, social, résumé and manual") },
        ]}
      />

      <div className={`${contenedor} mt-14`}>
        <Figura src="/sitio/honeycomb/logo-sello.webp" alt={t(idioma, "Familia de logos de mtb labs: palabra, abeja y sello hexagonal", "mtb labs logo family: wordmark, bee and hexagonal seal")} ancho={1800} alto={1491} prioridad />
      </div>

      <Seccion etiqueta={t(idioma, "Concepto", "Concept")} titulo={t(idioma, "Una colmena con una sola reina", "A hive with a single queen")} enfasis={t(idioma, "reina", "queen")}>
        <p className="max-w-2xl text-lg leading-relaxed">
          {t(idioma, "Cuatro ideas fijas que no se mueven. Todo lo demás se decide a partir de ellas: profesional, elegante y organizado; delicado y fluido, pero con propósito y fuerza.", "Four fixed ideas that don’t move. Everything else is decided from them: professional, elegant and organized; delicate and fluid, but with purpose and strength.")}
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {concepto.map((c) => (
            <li key={c.icono} className="rounded-[20px] border border-panal bg-cera p-6">
              <IconoPanal icono={c.icono} />
              <h3 className="mt-5 text-2xl">{c.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{c.texto}</p>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Exploración", "Exploration")} titulo={t(idioma, "Cuatro caminos antes de elegir uno", "Four paths before choosing one")} enfasis={t(idioma, "caminos", "paths")}>
        <p className="mb-8 max-w-2xl text-lg leading-relaxed">
          {t(idioma, "Cada dirección se mostró aplicada a piezas reales (sitio, papelería, redes) para decidir viéndola en uso y no en abstracto.", "Each direction was shown applied to real pieces (website, stationery, social) so the decision was made seeing it in use, not in the abstract.")}
        </p>
        <PasosProceso nombre="direcciones" pasos={direcciones} />
      </Seccion>

      <Seccion etiqueta={t(idioma, "Abeja reina", "Queen bee")} titulo={t(idioma, "Nueve versiones para la misma abeja", "Nine versions of the same bee")} enfasis={t(idioma, "abeja", "bee")}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-2xl text-lg leading-relaxed">
            {t(idioma, "La abeja grabada viene de la marca anterior, así que el reto era redibujarla en vector sin que nadie notara el cambio. Ronda por ronda se comparó contra el original.", "The engraved bee comes from the previous brand, so the challenge was to redraw it as a vector without anyone noticing the change. Round by round it was compared against the original.")}
          </p>
          <Abeja className="abeja-ronda relative w-24 shrink-0" />
        </div>
        <PasosProceso nombre="abeja" pasos={abeja} />
      </Seccion>

      <Seccion etiqueta="Color" titulo={t(idioma, "Rosa empolvado, tono sobre tono", "Powder pink, tone on tone")} enfasis={t(idioma, "tono sobre tono", "tone on tone")}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {colores.map((c) => (
            <li key={c.nombre} className="overflow-hidden rounded-[18px] border border-panal bg-cera">
              <div className="flex h-28 items-end p-4" style={{ background: `var(${c.var})` }}>
                <span className={`font-[family-name:var(--font-prata)] text-xl ${c.oscuro ? "text-cera" : "text-reina"}`}>Aa</span>
              </div>
              <div className="p-4">
                <p className="text-[15px] font-normal text-reina">{c.nombre}</p>
                <p className="mt-0.5 text-sm text-sello tabular-nums">{c.hex}</p>
                <p className="mt-2 text-sm">{c.uso}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-center gap-4 rounded-[18px] border border-panal bg-cera p-4">
          <span className="size-10 shrink-0 rounded-full" style={{ background: "var(--nectar)" }} />
          <p className="text-[15px]">
            <span className="text-reina">Néctar · #F49CBB.</span>{" "}
            {t(idioma, "El único rosa brillante. Solo para detalles diminutos y hovers, nunca en botones, textos ni en la abeja.", "The only bright pink. Only for tiny details and hovers, never on buttons, text or the bee.")}
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-[20px] border border-panal bg-cera p-6">
            <p className="etiqueta">{t(idioma, "Sí", "Do")}</p>
            <ul className="mt-4 space-y-2.5">
              {reglasColor.si.map((r) => (
                <li key={r} className="flex gap-3 text-[15px]">
                  <span className="material-symbols-outlined text-[18px] text-jalea" aria-hidden>
                    check
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[20px] border border-panal bg-cera p-6">
            <p className="etiqueta">{t(idioma, "Nunca", "Never")}</p>
            <ul className="mt-4 space-y-2.5">
              {reglasColor.nunca.map((r) => (
                <li key={r} className="flex gap-3 text-[15px]">
                  <span className="material-symbols-outlined text-[18px] text-sello" aria-hidden>
                    close
                  </span>
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="subtitulo mt-14">{t(idioma, "Cómo se llegó a la paleta", "How we got to the palette")}</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {paletas.map((p, i) => (
            <Figura key={p.src} src={p.src} alt={p.alt} ancho={p.ancho} alto={p.alto} pie={i === 0 ? t(idioma, "Primera ronda: vinos y rosas con mucho contraste.", "First round: wines and pinks with a lot of contrast.") : t(idioma, "Segunda ronda: una sola familia de rosa empolvado.", "Second round: a single family of powder pink.")} />
          ))}
        </div>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Tipografía", "Typography")} titulo={t(idioma, "Tres familias, cuatro papeles", "Three families, four roles")} enfasis={t(idioma, "cuatro papeles", "four roles")}>
        <div className="overflow-hidden rounded-[22px] border border-panal bg-cera">
          <div className="border-b border-panal p-6 md:p-9">
            <p className="font-[family-name:var(--font-prata)] text-[40px] leading-[1.08] text-reina md:text-6xl">
              {t(
                idioma,
                <>
                  Diseño, construyo y <span className="enfasis">cuento</span> productos digitales.
                </>,
                <>
                  I design, build and <span className="enfasis">tell</span> digital products.
                </>,
              )}
            </p>
            <p className="subtitulo mt-5">{t(idioma, "Del Figma al código", "From Figma to code")}</p>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed">
              {t(idioma, "Investigo, diseño la interfaz, la construyo en código y me aseguro de que la gente la entienda.", "I research, design the interface, build it in code and make sure people understand it.")}
            </p>
            <p className="etiqueta mt-6">{t(idioma, "Diseño · Código · Historia", "Design · Code · Story")}</p>
          </div>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4">
            {tipos.map((x) => (
              <div key={x.fuente + x.rol} className="border-panal p-6 max-lg:border-b sm:odd:border-r lg:border-r lg:last:border-r-0">
                <dt className="etiqueta !text-[11px]">{x.rol}</dt>
                <dd className="mt-2">
                  <span className="block text-xl text-reina">{x.fuente}</span>
                  <span className="mt-1 block text-sm leading-relaxed">{x.regla}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <Figura className="mt-8" src="/sitio/honeycomb/tipos-2.webp" alt={t(idioma, "Pruebas de tipografía para títulos", "Type tests for titles")} ancho={1800} alto={1692} pie={t(idioma, "Pruebas de títulos. Italiana se descartó como título porque a tamaño grande perdía lectura.", "Title tests. Italiana was ruled out for titles because it lost legibility at large sizes.")} />
      </Seccion>

      <Seccion etiqueta={t(idioma, "Íconos", "Icons")} titulo={t(idioma, "Cada ícono en su celda", "Every icon in its cell")} enfasis={t(idioma, "celda", "cell")}>
        <p className="max-w-2xl text-lg leading-relaxed">
          {t(idioma, "Material Symbols Rounded centrados en un hexágono de esquinas suaves, en dos y tres colores, con fondo positivo, negativo o sin fondo. El punto Néctar es el detalle integrado.", "Material Symbols Rounded centered in a soft-cornered hexagon, in two and three colors, on a positive, negative or no background. The Néctar dot is the built-in detail.")}
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="flex flex-wrap gap-3 rounded-[20px] border border-panal bg-cera p-6">
            {iconos.map((i) => (
              <IconoPanal key={i} icono={i} />
            ))}
          </div>
          <div className="flex flex-wrap gap-3 rounded-[20px] bg-reina p-6">
            {iconos.map((i) => (
              <IconoPanal key={i} icono={i} fondo="negativo" />
            ))}
          </div>
        </div>
        <Figura className="mt-8" src="/sitio/honeycomb/iconos-2.webp" alt={t(idioma, "Colección de íconos en hexágono: positivo, negativo y sin fondo", "Hexagon icon collection: positive, negative and no background")} ancho={1800} alto={1013} pie={t(idioma, "La colección completa en sus tres fondos.", "The full collection on its three backgrounds.")} />
      </Seccion>

      <Seccion etiqueta={t(idioma, "Componentes y movimiento", "Components and motion")} titulo={t(idioma, "Del Figma al código, sin perder nada", "From Figma to code, without losing anything")} enfasis={t(idioma, "código", "code")}>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[22px] border border-panal bg-cera p-6 md:p-8">
            <p className="etiqueta">{t(idioma, "Componentes vivos", "Live components")}</p>
            <p className="mt-3 text-[15px] leading-relaxed">
              {t(idioma, "Los mismos nombres de variables en Figma y en el código: Pétalo, Cera, Flor, Panal, Reina, Jalea, Sello, Tinta y Néctar. Pasa el cursor por los botones.", "The same variable names in Figma and in code: Pétalo, Cera, Flor, Panal, Reina, Jalea, Sello, Tinta and Néctar. Hover over the buttons.")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Boton href="/contacto">{t(idioma, "Hablemos", "Let’s talk")}</Boton>
              <Boton href="/trabajo" variante="secundario">
                {t(idioma, "Ver trabajo", "See work")}
              </Boton>
            </div>
            <div className="mt-6 rounded-[16px] border border-panal bg-petalo p-5">
              <p className="etiqueta !text-[11px]">{t(idioma, "Etiqueta", "Label")}</p>
              <p className="mt-2 font-[family-name:var(--font-prata)] text-2xl text-reina">{t(idioma, "Tarjeta de proyecto", "Project card")}</p>
              <p className="mt-1 text-sm">{t(idioma, "Borde de 1 px en Panal, fondo Cera y radio de 20 px.", "1 px border in Panal, Cera background and 20 px radius.")}</p>
            </div>
          </div>
          <div data-progreso className="relative overflow-hidden rounded-[22px] border border-panal bg-cera p-6 md:p-8">
            <PanalDibujo />
            <div className="relative">
              <p className="etiqueta">{t(idioma, "Movimiento", "Motion")}</p>
              <ul className="mt-4 space-y-4">
                {movimiento.map((m) => (
                  <li key={m.nombre}>
                    <p className="text-reina">{m.nombre}</p>
                    <p className="text-sm leading-relaxed">{m.detalle}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-sello">{t(idioma, "Sin librerías. Si el dispositivo pide reducir movimiento, todo queda quieto.", "No libraries. If the device asks for reduced motion, everything stays still.")}</p>
            </div>
          </div>
        </div>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Aplicaciones", "Applications")} titulo={t(idioma, "Una sola línea en cada pieza", "One line across every piece")} enfasis={t(idioma, "línea", "line")}>
        <div className="grid gap-8">
          {aplicaciones.map((a) => (
            <Figura key={a.src} src={a.src} alt={a.alt} ancho={a.ancho} alto={a.alto} pie={a.pie} />
          ))}
        </div>
      </Seccion>

      <SiguienteCaso href="/trabajo/santuario" nombre="Santuario App" idioma={idioma} />
    </article>
  );
}

// Panal que se dibuja mientras la tarjeta avanza en pantalla (ver .panal-trazo en globals.css).
function PanalDibujo() {
  const r = 34;
  const w = r * Math.sqrt(3);
  const hex = (cx: number, cy: number) =>
    Array.from({ length: 6 }, (_, k) => {
      const a = (Math.PI / 3) * k + Math.PI / 6;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  const celdas: [number, number][] = [];
  for (let fila = 0; fila < 5; fila++) for (let col = 0; col < 4; col++) if ((fila * 2 + col) % 4 !== 3) celdas.push([col * w + (fila % 2) * (w / 2) + 30, fila * 51 + 36]);
  return (
    <svg aria-hidden viewBox="0 0 280 290" className="panal-trazo pointer-events-none absolute -right-10 -top-4 w-[260px] opacity-80">
      {celdas.map(([x, y], i) => (
        <path key={i} d={`M${hex(x, y)}Z`} pathLength={1} fill="none" stroke="var(--panal)" strokeWidth="1.2" style={{ "--d": (i * 0.08).toFixed(2) } as React.CSSProperties} />
      ))}
    </svg>
  );
}

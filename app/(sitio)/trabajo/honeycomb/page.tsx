import type { Metadata } from "next";
import { Abeja } from "@/components/sitio/Abeja";
import { Boton } from "@/components/sitio/Boton";
import { CasoCabecera, Figura, Seccion, SiguienteCaso, contenedor } from "@/components/sitio/Caso";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { PasosProceso } from "@/components/sitio/PasosProceso";
import { abeja, aplicaciones, colores, concepto, direcciones, iconos, movimiento, paletas, reglasColor, tipos } from "@/content/honeycomb";

export const metadata: Metadata = {
  title: "Honeycomb",
  description:
    "Caso de estudio: Honeycomb, el sistema de marca y de diseño de mtb labs 2027. Concepto, abeja reina, color, tipografía, íconos, componentes y movimiento.",
  alternates: { canonical: "/trabajo/honeycomb" },
  openGraph: { images: [{ url: "/sitio/honeycomb/logo-sello.webp", alt: "Logo y sello de mtb labs" }] },
};

export default function Honeycomb() {
  return (
    <article>
      <CasoCabecera
        ruta={[
          { nombre: "Inicio", href: "/" },
          { nombre: "Trabajo", href: "/trabajo" },
          { nombre: "Honeycomb", href: "/trabajo/honeycomb" },
        ]}
        etiqueta="Caso · Proyecto propio"
        titulo="Honeycomb"
        lema="El sistema detrás de mi marca"
        intro="El rediseño de mtb labs para 2027: concepto, abeja reina, color, tipografía, íconos y componentes. Lo diseñé en Figma y lo llevé a código; este sitio está hecho con él."
        datos={[
          { etiqueta: "Mi rol", valor: "Marca, sistema y código" },
          { etiqueta: "Herramientas", valor: "Figma, Next.js, Tailwind" },
          { etiqueta: "Año", valor: "2026" },
          { etiqueta: "Se usa en", valor: "Sitio, redes, CV y manual" },
        ]}
      />

      <div className={`${contenedor} mt-14`}>
        <Figura src="/sitio/honeycomb/logo-sello.webp" alt="Familia de logos de mtb labs: palabra, abeja y sello hexagonal" ancho={1800} alto={1491} prioridad />
      </div>

      <Seccion etiqueta="Concepto" titulo="Una colmena con una sola reina" enfasis="reina">
        <p className="max-w-2xl text-lg leading-relaxed">
          Cuatro ideas fijas que no se mueven. Todo lo demás se decide a partir de ellas: profesional, elegante y organizado; delicado y fluido, pero con propósito y fuerza.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {concepto.map((c) => (
            <li key={c.titulo} className="rounded-[20px] border border-panal bg-cera p-6">
              <IconoPanal icono={c.icono} />
              <h3 className="mt-5 text-2xl">{c.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{c.texto}</p>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion etiqueta="Exploración" titulo="Cuatro caminos antes de elegir uno" enfasis="caminos">
        <p className="mb-8 max-w-2xl text-lg leading-relaxed">
          Cada dirección se mostró aplicada a piezas reales (sitio, papelería, redes) para decidir viéndola en uso y no en abstracto.
        </p>
        <PasosProceso nombre="direcciones" pasos={direcciones} />
      </Seccion>

      <Seccion etiqueta="Abeja reina" titulo="Nueve versiones para la misma abeja" enfasis="abeja">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-2xl text-lg leading-relaxed">
            La abeja grabada viene de la marca anterior, así que el reto era redibujarla en vector sin que nadie notara el cambio. Ronda por ronda se comparó contra el original.
          </p>
          <Abeja className="abeja-ronda relative w-24 shrink-0" />
        </div>
        <PasosProceso nombre="abeja" pasos={abeja} />
      </Seccion>

      <Seccion etiqueta="Color" titulo="Rosa empolvado, tono sobre tono" enfasis="tono sobre tono">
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
            <span className="text-reina">Néctar · #F49CBB.</span> El único rosa brillante. Solo para detalles diminutos y hovers, nunca en botones, textos ni en la abeja.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-[20px] border border-panal bg-cera p-6">
            <p className="etiqueta">Sí</p>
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
            <p className="etiqueta">Nunca</p>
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
        <p className="subtitulo mt-14">Cómo se llegó a la paleta</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {paletas.map((p, i) => (
            <Figura key={p.src} src={p.src} alt={p.alt} ancho={p.ancho} alto={p.alto} pie={i === 0 ? "Primera ronda: vinos y rosas con mucho contraste." : "Segunda ronda: una sola familia de rosa empolvado."} />
          ))}
        </div>
      </Seccion>

      <Seccion etiqueta="Tipografía" titulo="Tres familias, cuatro papeles" enfasis="cuatro papeles">
        <div className="overflow-hidden rounded-[22px] border border-panal bg-cera">
          <div className="border-b border-panal p-6 md:p-9">
            <p className="font-[family-name:var(--font-prata)] text-[40px] leading-[1.08] text-reina md:text-6xl">
              Diseño, construyo y <span className="enfasis">cuento</span> productos digitales.
            </p>
            <p className="subtitulo mt-5">Del Figma al código</p>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed">
              Investigo, diseño la interfaz, la construyo en código y me aseguro de que la gente la entienda.
            </p>
            <p className="etiqueta mt-6">Diseño · Código · Historia</p>
          </div>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4">
            {tipos.map((t) => (
              <div key={t.rol} className="border-panal p-6 max-lg:border-b sm:odd:border-r lg:border-r lg:last:border-r-0">
                <dt className="etiqueta !text-[11px]">{t.rol}</dt>
                <dd className="mt-2">
                  <span className="block text-xl text-reina">{t.fuente}</span>
                  <span className="mt-1 block text-sm leading-relaxed">{t.regla}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <Figura className="mt-8" src="/sitio/honeycomb/tipos-2.webp" alt="Pruebas de tipografía para títulos" ancho={1800} alto={1692} pie="Pruebas de títulos. Italiana se descartó como título porque a tamaño grande perdía lectura." />
      </Seccion>

      <Seccion etiqueta="Íconos" titulo="Cada ícono en su celda" enfasis="celda">
        <p className="max-w-2xl text-lg leading-relaxed">
          Material Symbols Rounded centrados en un hexágono de esquinas suaves, en dos y tres colores, con fondo positivo, negativo o sin fondo. El punto Néctar es el detalle integrado.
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
        <Figura className="mt-8" src="/sitio/honeycomb/iconos-2.webp" alt="Colección de íconos en hexágono: positivo, negativo y sin fondo" ancho={1800} alto={1013} pie="La colección completa en sus tres fondos." />
      </Seccion>

      <Seccion etiqueta="Componentes y movimiento" titulo="Del Figma al código, sin perder nada" enfasis="código">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[22px] border border-panal bg-cera p-6 md:p-8">
            <p className="etiqueta">Componentes vivos</p>
            <p className="mt-3 text-[15px] leading-relaxed">
              Los mismos nombres de variables en Figma y en el código: Pétalo, Cera, Flor, Panal, Reina, Jalea, Sello, Tinta y Néctar. Pasa el cursor por los botones.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Boton href="/contacto">Hablemos</Boton>
              <Boton href="/trabajo" variante="secundario">
                Ver trabajo
              </Boton>
            </div>
            <div className="mt-6 rounded-[16px] border border-panal bg-petalo p-5">
              <p className="etiqueta !text-[11px]">Etiqueta</p>
              <p className="mt-2 font-[family-name:var(--font-prata)] text-2xl text-reina">Tarjeta de proyecto</p>
              <p className="mt-1 text-sm">Borde de 1 px en Panal, fondo Cera y radio de 20 px.</p>
            </div>
          </div>
          <div data-progreso className="relative overflow-hidden rounded-[22px] border border-panal bg-cera p-6 md:p-8">
            <PanalDibujo />
            <div className="relative">
              <p className="etiqueta">Movimiento</p>
              <ul className="mt-4 space-y-4">
                {movimiento.map((m) => (
                  <li key={m.nombre}>
                    <p className="text-reina">{m.nombre}</p>
                    <p className="text-sm leading-relaxed">{m.detalle}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-sello">Sin librerías. Si el dispositivo pide reducir movimiento, todo queda quieto.</p>
            </div>
          </div>
        </div>
      </Seccion>

      <Seccion etiqueta="Aplicaciones" titulo="Una sola línea en cada pieza" enfasis="línea">
        <div className="grid gap-8">
          {aplicaciones.map((a) => (
            <Figura key={a.src} src={a.src} alt={a.alt} ancho={a.ancho} alto={a.alto} pie={a.pie} />
          ))}
        </div>
      </Seccion>

      <SiguienteCaso href="/trabajo/santuario" nombre="Santuario App" />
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

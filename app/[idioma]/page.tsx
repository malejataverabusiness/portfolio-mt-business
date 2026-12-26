import Image from "next/image";
import { EscenaAvatar } from "@/components/sitio/EscenaAvatar";
import { escena } from "@/content/escenas";
import { Enlace as Link } from "@/components/sitio/Enlace";
import { Boton } from "@/components/sitio/Boton";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { hitos, oficios, sitio } from "@/content/sitio";
import { trabajoDe } from "@/content/trabajo";
import type { Metadata } from "next";
import { esIdioma, meta, t, type Idioma } from "@/lib/idioma";
import { TarjetaProyecto } from "@/components/sitio/TarjetaProyecto";
import { VueloAbeja } from "@/components/sitio/VueloAbeja";
import { VentanaCodigo } from "@/components/sitio/VentanaCodigo";
import { Abeja } from "@/components/sitio/Abeja";


const contenedor = "mx-auto w-full max-w-6xl px-4 md:px-8";

// Patrón de pixeles: solo un detalle delicado de fondo (o = vacío, x = Flor, n = Néctar suave).
const pixeles = "ooooxxnxnooooooxxxoooooxnxxoooooooxnooooooxoxoooooooox";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/", {
    description: t(
      idioma,
      "Design Engineer en Medellín: diseño de producto UX/UI, frontend y contenido de marca desde 2012. Investigo, diseño la interfaz y la construyo en código.",
      "Design Engineer in Medellín, Colombia: UX/UI product design, frontend development and brand content since 2012. I research, design the interface and build it in code.",
    ),
  });
}

export default async function Inicio({ params }: Props) {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return (
    <>
      <Heroe idioma={idioma} />
      <div data-progreso className="relative">
        <VueloAbeja />
        <Empresas idioma={idioma} />
        <Destacados idioma={idioma} />
      </div>
      <Oficios idioma={idioma} />
      <Trayectoria idioma={idioma} />
      <EscenaAvatar {...escena("inicio", idioma)} />
      <Hablemos idioma={idioma} />
    </>
  );
}

type I = { idioma: Idioma };

function Heroe({ idioma }: I) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        data-parallax="0.3"
        className="pointer-events-none absolute -right-40 -top-48 h-[640px] w-[780px] bg-[radial-gradient(closest-side,rgba(244,156,187,.22),transparent)]"
      />
      <div
        aria-hidden
        data-parallax="0.22"
        className="pointer-events-none absolute right-6 top-6 hidden grid-cols-9 gap-1 opacity-60 lg:grid"
      >
        {pixeles.split("").map((c, i) => (
          <i
            key={i}
            className="block size-3"
            style={{
              background: c === "x" ? "var(--flor)" : c === "n" ? "#F6C6D7" : "transparent",
            }}
          />
        ))}
      </div>

      <div className={`${contenedor} relative grid items-center gap-14 py-16 md:grid-cols-[1.35fr_.65fr] md:py-24`}>
        <div>
          <p className="etiqueta">{sitio.rol} · {t(idioma, "Desde 2012", "Since 2012")}</p>
          <h1 className="mt-6 text-[44px] leading-[1.05] tracking-[-0.01em] sm:text-6xl lg:text-7xl">
            <Palabras texto={t(idioma, "Diseño, construyo y *cuento* productos digitales.", "I design, build and *tell* digital products.")} />
          </h1>
          <p className="subtitulo mt-6">{t(idioma, "Entre el diseño y el código", "Between design and code")}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
            {t(
              idioma,
              `Soy ${sitio.nombre}. Investigo, diseño la interfaz, la programo y me aseguro de que la gente la entienda. 14 años de experiencia digital en producto, e-commerce y marcas.`,
              `I’m ${sitio.nombre}. I research, design the interface, code it and make sure people understand it. 14 years of digital experience across products, e-commerce and brands.`,
            )}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Boton href="#trabajo">
              {t(idioma, "Ver mi trabajo", "See my work")}
              <span className="material-symbols-outlined text-[20px]" aria-hidden>
                arrow_forward
              </span>
            </Boton>
            <Boton href={sitio.agenda} variante="secundario">
              <span className="material-symbols-outlined text-[20px]" aria-hidden>
                calendar_month
              </span>
              {t(idioma, "Agenda 30 min", "Book 30 min")}
            </Boton>
          </div>
        </div>

        <div data-parallax="-0.08">
          <Retrato idioma={idioma} />
        </div>
      </div>
    </section>
  );
}

// Título que entra palabra por palabra. *palabra* va en énfasis.
function Palabras({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(" ").map((w, i) => {
        const enfasis = w.startsWith("*");
        const limpia = w.replace(/\*/g, "");
        return (
          <span key={i}>
            <span className="palabra" style={{ "--i": i } as React.CSSProperties}>
              <span className={enfasis ? "enfasis" : undefined}>{limpia}</span>
            </span>{" "}
          </span>
        );
      })}
    </>
  );
}

function Retrato({ idioma }: I) {
  return (
    <div className="relative mx-auto w-full max-w-[340px] md:mx-0 md:justify-self-end lg:max-w-[380px]">
      {/* Borde holográfico de 1px alrededor del arco */}
      <div
        aria-hidden
        className="absolute -inset-[7px] rounded-t-[200px] rounded-b-[28px] p-px"
        style={{
          background:
            "linear-gradient(140deg, var(--panal), #f6c6d7 30%, #efe3f2 55%, var(--panal) 80%, #f6c6d7)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
            <Image
        src="/sitio/maria-avatar.webp"
        alt="María Alejandra Tavera"
        width={1136}
        height={1408}
        priority
        className="aspect-[38/50] w-full rounded-t-[190px] rounded-b-[22px] object-cover object-top"
      />
      {/* Ventana de código en vidrio oscuro */}
      <div data-parallax="0.12" className="absolute left-3 bottom-8 w-[230px] rounded-2xl border border-white/15 bg-[rgba(46,34,38,.78)] p-4 text-[12.5px] leading-relaxed text-[#f3e6ea] shadow-[0_24px_40px_-24px_rgba(46,34,38,.7)] backdrop-blur-md sm:-left-14 sm:bottom-10 sm:w-[280px]">
        <div className="mb-3 flex gap-1.5" aria-hidden>
          <i className="size-2 rounded-full bg-[#f6c6d7]" />
          <i className="size-2 rounded-full bg-white/30" />
          <i className="size-2 rounded-full bg-white/30" />
        </div>
        <VentanaCodigo idioma={idioma} />
      </div>
      {/* La abeja ronda el retrato al cargar y se va al hacer scroll */}
      <Abeja className="abeja-ronda absolute -left-10 top-6 w-16" />
    </div>
  );
}

function Empresas({ idioma }: I) {
  const fila = (lista: readonly string[], sentido: "" | "inversa") => (
    <div className="cinta overflow-hidden">
      <ul data-sin-rv className={`cinta-pista ${sentido} flex w-max`}>
        {[...lista, ...lista].map((e, i) => (
          <li key={i} aria-hidden={i >= lista.length || undefined} className="etiqueta flex items-center gap-8 whitespace-nowrap pr-8 !text-reina/80">
            {e}
            <span className="size-1 rounded-full bg-nectar" aria-hidden />
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section aria-labelledby="empresas" className="border-y border-panal">
      <div className={`${contenedor} grid items-center gap-x-9 gap-y-3 py-6 md:grid-cols-[auto_1fr]`}>
        <h2 id="empresas" data-sin-rv className="!font-[family-name:var(--font-jost)] text-sm !font-light !text-sello">
          {t(idioma, "He trabajado con", "I’ve worked with")}
        </h2>
        <div className="grid min-w-0 gap-3">
          {fila(sitio.empresas, "")}
          {fila(sitio.marcas, "inversa")}
        </div>
      </div>
    </section>
  );
}

function Destacados({ idioma }: I) {
  const destacados = trabajoDe(idioma).filter((p) => p.caso && p.imagen).slice(0, 3);
  return (
    <section id="trabajo" className={`${contenedor} scroll-mt-24 py-16 md:py-28`}>
      <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl leading-tight md:text-5xl">
            {t(idioma, "Casos donde diseño y código ", "Case studies where design and code ")}
            <span className="enfasis">{t(idioma, "van juntos", "go together")}</span>
          </h2>
        </div>
        <Link
          href="/trabajo"
          className="border-b border-panal pb-1 text-reina transition-colors hover:border-nectar"
        >
          {t(idioma, "Ver todo el trabajo", "See all work")}
        </Link>
      </div>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {destacados.map((p) => (
          <li key={p.slug}>
            <TarjetaProyecto p={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Oficios({ idioma }: I) {
  return (
    <section data-progreso className="relative overflow-hidden bg-cera/60">
      <PanalFondo />
      <div className={`${contenedor} relative border-t border-panal py-16 md:py-28`}>
        <h2 className="text-4xl md:text-5xl">
          {t(idioma, "Una sola persona, ", "One person, ")}
          <span className="enfasis">{t(idioma, "tres", "three")}</span>
          {t(idioma, " oficios", " crafts")}
        </h2>
        <p className="subtitulo mt-4">{t(idioma, "Como en la colmena, cada celda con su propósito", "Like in a hive, every cell has a purpose")}</p>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {oficios.map((o) => (
            <li key={o.icono} className="border-t border-panal pt-8">
              <IconoPanal icono={o.icono} />
              <h3 className="mt-6 text-2xl">{o.titulo[idioma]}</h3>
              <p className="mt-3 leading-relaxed">{o.texto[idioma]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Celdas de panal que se dibujan solas mientras se recorre la sección.
function PanalFondo() {
  const hex = (cx: number, cy: number, r = 46) =>
    Array.from({ length: 6 }, (_, k) => {
      const a = (Math.PI / 3) * k + Math.PI / 6;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  const w = 46 * Math.sqrt(3);
  const celdas: [number, number][] = [];
  for (let fila = 0; fila < 4; fila++)
    for (let col = 0; col < 5; col++) if ((fila + col) % 3 !== 1) celdas.push([col * w + (fila % 2) * (w / 2) + 40, fila * 69 + 50]);
  return (
    <svg aria-hidden viewBox="0 0 480 330" className="panal-trazo pointer-events-none absolute -right-16 top-6 hidden w-[520px] lg:block">
      {celdas.map(([x, y], i) => (
        <path key={i} d={`M${hex(x, y)}Z`} pathLength={1} fill="none" stroke="var(--panal)" strokeWidth="1.2" style={{ "--d": (i * 0.09).toFixed(2) } as React.CSSProperties} />
      ))}
    </svg>
  );
}

function Trayectoria({ idioma }: I) {
  return (
    <section data-progreso className={`${contenedor} py-16 md:py-28`}>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl">
            {t(
              idioma,
              <>
                Desde 2012 <span className="enfasis">construyendo</span>
              </>,
              <>
                <span className="enfasis">Building</span> since 2012
              </>,
            )}
          </h2>
        </div>
        <Link
          href="/sobre-mi"
          className="border-b border-panal pb-1 text-reina transition-colors hover:border-nectar"
        >
          {t(idioma, "Ver trayectoria completa", "See full background")}
        </Link>
      </div>
      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
        <span aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-panal lg:block" />
        <span aria-hidden className="linea-progreso absolute left-0 right-0 top-[7px] hidden h-px bg-reina lg:block" />
        {hitos.map((h, i) => {
          const actual = i === hitos.length - 1;
          return (
            <li key={h.lugar} data-umbral={((i + 0.5) / hitos.length).toFixed(2)} className="relative grid gap-2 border-l border-panal pl-5 lg:border-l-0 lg:pl-0 lg:pt-8">
              <span
                aria-hidden
                className={`hito-punto absolute -left-[7px] top-1 size-[13px] rounded-full border lg:left-0 lg:top-0 ${
                  actual ? "border-reina bg-nectar" : "border-panal bg-petalo"
                }`}
              />
              <span className="font-[family-name:var(--font-prata)] text-2xl text-jalea">{h.anio[idioma]}</span>
              <span className="font-normal text-reina">{h.lugar}</span>
              <span className="text-sm text-sello">{h.rol[idioma]}</span>
            </li>
          );
        })}
      </ol>
      <div className="mt-12">
        <Boton href={sitio.cv} variante="secundario">
          <span className="material-symbols-outlined text-[20px]" aria-hidden>
            download
          </span>
          {t(idioma, "Ver y descargar CV", "View and download résumé")}
        </Boton>
      </div>
    </section>
  );
}

function Hablemos({ idioma }: I) {
  return (
    <section className={`${contenedor} pb-16 md:pb-28`}>
      <div className="relative overflow-hidden rounded-[28px] bg-reina px-5 py-12 text-cera sm:px-6 sm:py-16 md:px-16 md:py-20">
        <div className="relative grid gap-10 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <div>
            <h2 className="text-[30px] leading-tight !text-cera sm:text-4xl md:text-5xl">
              {t(idioma, "Cuéntame en qué ", "Tell me what ")}
              <span className="text-flor">{t(idioma, "estás trabajando", "you’re working on")}</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-flor">
              {t(idioma, "Escríbeme o agenda media hora. Te respondo yo.", "Write to me or book half an hour. I’ll answer myself.")}
            </p>
          </div>
          <div className="grid gap-4">
            <Link
              href={sitio.agenda}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cera px-6 py-3.5 text-reina transition hover:shadow-[inset_0_-1px_0_0_var(--nectar)]"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden>
                calendar_month
              </span>
              {t(idioma, "Agenda 30 minutos", "Book 30 minutes")}
            </Link>
            <a
              href={`mailto:${sitio.correo}`}
              className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-3.5 text-[14px] text-cera transition hover:border-nectar sm:px-6 sm:text-base"
            >
              <span className="material-symbols-outlined shrink-0 text-[20px]" aria-hidden>
                mail
              </span>
              <span className="min-w-0 truncate">{sitio.correo}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Boton } from "@/components/sitio/Boton";
import { HoraMedellin } from "@/components/sitio/HoraMedellin";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { casosDestacados, hitos, oficios, sitio, type Caso } from "@/content/sitio";

// Mientras se construye /trabajo/[caso], los casos enlazan a las páginas que ya existen.
const enlaceCaso: Record<string, string | undefined> = {
  santuario: "/santuario",
  tiendapp: "/tiendapp",
};

const contenedor = "mx-auto w-full max-w-6xl px-4 md:px-8";

// Patrón de pixeles: solo un detalle delicado de fondo (o = vacío, x = Flor, n = Néctar suave).
const pixeles = "ooooxxnxnooooooxxxoooooxnxxoooooooxnooooooxoxoooooooox";

export default function Inicio() {
  return (
    <>
      <Heroe />
      <Empresas />
      <Destacados />
      <Oficios />
      <Trayectoria />
      <Hablemos />
    </>
  );
}

function Heroe() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-48 h-[640px] w-[780px] bg-[radial-gradient(closest-side,rgba(244,156,187,.22),transparent)]"
      />
      <div
        aria-hidden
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
          <p className="etiqueta">{sitio.rol} · Desde 2012</p>
          <h1 className="mt-6 text-[44px] leading-[1.05] tracking-[-0.01em] sm:text-6xl lg:text-7xl">
            Diseño, construyo y <span className="enfasis">cuento</span> productos digitales.
          </h1>
          <p className="subtitulo mt-6">Entre el diseño y el código</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
            Soy {sitio.nombre}. Investigo, diseño la interfaz, la construyo en React y me aseguro de que la gente
            la entienda. Más de 10 años haciéndolo para producto, e-commerce y marcas.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Boton href="#trabajo">
              Ver mi trabajo
              <span className="material-symbols-outlined text-[20px]" aria-hidden>
                arrow_forward
              </span>
            </Boton>
            <Boton href={sitio.agenda} variante="secundario">
              <span className="material-symbols-outlined text-[20px]" aria-hidden>
                calendar_month
              </span>
              Agenda 30 min
            </Boton>
          </div>
        </div>

        <Retrato />
      </div>
    </section>
  );
}

function Retrato() {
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
      {/* PENDIENTE: foto retrato definitiva */}
      <Image
        src="/sitio/maria-arco.jpg"
        alt="María Alejandra Tavera"
        width={640}
        height={840}
        priority
        className="aspect-[38/50] w-full rounded-t-[190px] rounded-b-[22px] object-cover"
      />
      {/* Ventana de código en vidrio oscuro */}
      <div className="absolute left-3 bottom-8 w-[230px] rounded-2xl border border-white/15 bg-[rgba(46,34,38,.78)] p-4 text-[12.5px] leading-relaxed text-[#f3e6ea] shadow-[0_24px_40px_-24px_rgba(46,34,38,.7)] backdrop-blur-md sm:-left-14 sm:bottom-10 sm:w-[280px]">
        <div className="mb-3 flex gap-1.5" aria-hidden>
          <i className="size-2 rounded-full bg-[#f6c6d7]" />
          <i className="size-2 rounded-full bg-white/30" />
          <i className="size-2 rounded-full bg-white/30" />
        </div>
        <code className="block font-mono">
          <span className="text-[#f6c6d7]">&lt;DesignEngineer</span>
          <br />
          &nbsp;&nbsp;desde=<span className="text-[#efdce1]">&quot;2012&quot;</span>
          <br />
          &nbsp;&nbsp;oficios=<span className="text-[#efdce1]">{"{3}"}</span>
          <br />
          <span className="text-[#f6c6d7]">/&gt;</span>
        </code>
      </div>
      {/* Insignia con hora local */}
      <div className="absolute -right-3 top-14 flex items-center gap-2 rounded-full border border-panal bg-cera/90 px-4 py-2 text-[13px] text-reina shadow-sm backdrop-blur">
        <b className="size-2 rounded-full bg-nectar" aria-hidden />
        Medellín · <HoraMedellin />
      </div>
    </div>
  );
}

function Empresas() {
  return (
    <section aria-labelledby="empresas" className="border-y border-panal">
      <div className={`${contenedor} flex flex-wrap items-center gap-x-9 gap-y-3 py-6`}>
        <h2 id="empresas" className="!font-[family-name:var(--font-jost)] text-sm !font-light !text-sello">
          He trabajado con
        </h2>
        <ul className="flex flex-wrap gap-x-9 gap-y-3">
          {sitio.empresas.map((e) => (
            <li key={e} className="etiqueta !text-reina/80">
              {e}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Destacados() {
  const [principal, ...resto] = casosDestacados;
  return (
    <section id="trabajo" className={`${contenedor} scroll-mt-24 py-24 md:py-28`}>
      <div className="mb-11 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="etiqueta">Trabajo destacado</p>
          <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
            Casos donde diseño y código <span className="enfasis">van juntos</span>
          </h2>
        </div>
        <Link
          href="/trabajo"
          className="border-b border-panal pb-1 text-reina transition-colors hover:border-nectar"
        >
          Ver todo el trabajo
        </Link>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <TarjetaCaso caso={principal} grande />
        <div className="grid gap-6">
          {resto.map((c) => (
            <TarjetaCaso key={c.slug} caso={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TarjetaCaso({ caso, grande = false }: { caso: Caso; grande?: boolean }) {
  const href = enlaceCaso[caso.slug];
  const contenido = (
    <>
      <div className={`relative overflow-hidden bg-flor ${grande ? "aspect-[4/3] lg:aspect-auto lg:min-h-[460px] lg:flex-1" : "aspect-[16/9]"}`}>
        {caso.imagen ? (
          <Image
            src={caso.imagen.src}
            alt={caso.imagen.alt}
            fill
            sizes={grande ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 480px, 100vw"}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="grid h-full place-items-center p-6 text-center">
            <div className="grid justify-items-center gap-3">
              <IconoPanal icono="hive" />
              <p className="text-sm text-sello">{caso.pendiente}</p>
            </div>
          </div>
        )}
      </div>
      <div className="p-7 md:p-8">
        <p className="etiqueta">{caso.etiqueta}</p>
        <h3 className={`mt-3 ${grande ? "text-3xl" : "text-2xl"}`}>{caso.nombre}</h3>
        <p className="mt-3 leading-relaxed">{caso.resumen}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {caso.etiquetas.map((t) => (
            <li key={t} className="rounded-full border border-panal px-3 py-1 text-[13px] text-reina">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
  const clases =
    "group flex flex-col overflow-hidden rounded-[20px] border border-panal bg-cera shadow-[0_24px_40px_-30px_rgba(90,58,69,.45)] transition-colors";
  return href ? (
    <Link href={href} className={`${clases} hover:border-nectar`}>
      {contenido}
    </Link>
  ) : (
    <article className={clases}>{contenido}</article>
  );
}

function Oficios() {
  return (
    <section className="bg-cera/60">
      <div className={`${contenedor} border-t border-panal py-24 md:py-28`}>
        <p className="etiqueta">Cómo trabajo</p>
        <h2 className="mt-4 text-4xl md:text-5xl">
          Una sola persona, <span className="enfasis">tres</span> oficios
        </h2>
        <p className="subtitulo mt-4">Como en la colmena, cada celda con su propósito</p>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {oficios.map((o) => (
            <li key={o.titulo} className="rounded-[20px] border border-panal bg-cera p-8">
              <IconoPanal icono={o.icono} />
              <h3 className="mt-6 text-2xl">{o.titulo}</h3>
              <p className="mt-3 leading-relaxed">{o.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Trayectoria() {
  return (
    <section className={`${contenedor} py-24 md:py-28`}>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="etiqueta">Trayectoria</p>
          <h2 className="mt-4 text-4xl md:text-5xl">
            Desde 2012 <span className="enfasis">construyendo</span>
          </h2>
        </div>
        <Link
          href="/sobre-mi"
          className="border-b border-panal pb-1 text-reina transition-colors hover:border-nectar"
        >
          Ver trayectoria completa
        </Link>
      </div>
      <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
        <span aria-hidden className="absolute left-0 right-0 top-[7px] hidden h-px bg-panal lg:block" />
        {hitos.map((h, i) => {
          const actual = i === hitos.length - 1;
          return (
            <li key={h.anio} className="relative grid gap-2 border-l border-panal pl-5 lg:border-l-0 lg:pl-0 lg:pt-8">
              <span
                aria-hidden
                className={`absolute -left-[7px] top-1 size-[13px] rounded-full border lg:left-0 lg:top-0 ${
                  actual ? "border-reina bg-nectar" : "border-panal bg-petalo"
                }`}
              />
              <span className="font-[family-name:var(--font-prata)] text-2xl text-jalea">{h.anio}</span>
              <span className="font-normal text-reina">{h.lugar}</span>
              <span className="text-sm text-sello">{h.rol}</span>
            </li>
          );
        })}
      </ol>
      <div className="mt-12">
        <Boton href={sitio.cv} variante="secundario">
          <span className="material-symbols-outlined text-[20px]" aria-hidden>
            download
          </span>
          Ver y descargar CV
        </Boton>
      </div>
    </section>
  );
}

function Hablemos() {
  return (
    <section className={`${contenedor} pb-24 md:pb-28`}>
      <div className="relative overflow-hidden rounded-[28px] bg-reina px-6 py-16 text-cera md:px-16 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 size-[420px] bg-[radial-gradient(closest-side,rgba(244,156,187,.28),transparent)]"
        />
        <div className="relative grid gap-10 md:grid-cols-[1.2fr_.8fr] md:items-end">
          <div>
            <p className="etiqueta !text-flor">Hablemos</p>
            <h2 className="mt-4 text-4xl leading-tight !text-cera md:text-5xl">
              ¿Construimos algo <span className="text-flor">juntos</span>?
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-flor">
              Cuéntame qué estás construyendo. Te respondo con ideas concretas y, si encajamos, agendamos una
              llamada.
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
              Agenda 30 minutos
            </Link>
            <a
              href={`mailto:${sitio.correo}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-cera transition hover:border-nectar"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden>
                mail
              </span>
              {sitio.correo}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

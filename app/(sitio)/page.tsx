import { Boton } from "@/components/sitio/Boton";
import { sitio } from "@/content/sitio";

const oficios = [
  { titulo: "Diseño", texto: "Investigación, flujos, interfaz y sistemas de diseño en Figma, pensados para escalar." },
  { titulo: "Código", texto: "React, Next.js y TypeScript. Lo que diseño lo construyo, accesible y rápido." },
  { titulo: "Historia", texto: "Audiovisual y marketing para que el producto se entienda y se quiera usar." },
];

export default function Inicio() {
  return (
    <>
      {/* Héroe */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-40 h-[620px] w-[760px] bg-[radial-gradient(closest-side,rgba(244,156,187,.22),transparent)]"
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-[1.45fr_.55fr] md:px-8 md:py-28">
          <div>
            <p className="etiqueta">{sitio.rol} · Desde 2012</p>
            <h1 className="mt-6 text-5xl leading-[1.05] md:text-7xl">
              Diseño, construyo y <span className="enfasis">cuento</span> productos digitales.
            </h1>
            <p className="subtitulo mt-6">Entre el diseño y el código</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
              Soy {sitio.nombre}. Investigo, diseño la interfaz, la construyo en React y me aseguro de que la
              gente la entienda.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Boton href="/trabajo">Ver mi trabajo</Boton>
              <Boton href={sitio.agenda} variante="secundario">
                Agenda 30 min
              </Boton>
            </div>
          </div>
          {/* PENDIENTE: foto retrato en arco */}
          <div
            aria-label="Foto de María (pendiente)"
            className="hidden aspect-[38/50] w-full max-w-[380px] justify-self-end rounded-t-[190px] rounded-b-[22px] border border-panal bg-flor md:block"
          />
        </div>
      </section>

      {/* Empresas */}
      <section className="border-y border-panal">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-9 gap-y-3 px-4 py-6 md:px-8">
          <span className="text-sm text-sello">He trabajado con</span>
          {sitio.empresas.map((e) => (
            <span key={e} className="etiqueta text-reina/80">
              {e}
            </span>
          ))}
        </div>
      </section>

      {/* Cómo trabajo */}
      <section className="mx-auto max-w-6xl px-4 py-24 md:px-8">
        <p className="etiqueta">Cómo trabajo</p>
        <h2 className="mt-4 text-4xl md:text-5xl">
          Una sola persona, <span className="enfasis">tres</span> oficios
        </h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {oficios.map((o) => (
            <li key={o.titulo} className="rounded-2xl border border-panal bg-cera p-8">
              <h3 className="text-2xl">{o.titulo}</h3>
              <p className="mt-3 leading-relaxed">{o.texto}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

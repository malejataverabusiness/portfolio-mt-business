import type { Metadata } from "next";
import { EscenaAvatar } from "@/components/sitio/EscenaAvatar";
import { escena } from "@/content/escenas";
import { Abeja } from "@/components/sitio/Abeja";
import { Boton } from "@/components/sitio/Boton";
import { contenedor } from "@/components/sitio/Caso";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { TrayectoriaCompleta } from "@/components/sitio/Trayectoria";
import { perfilDe } from "@/content/perfil";
import { esIdioma, meta, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/sobre-mi", {
    title: t(idioma, "Sobre mí", "About"),
    description: t(
      idioma,
      "María Alejandra Tavera, Design Engineer en Medellín. Diseño de producto UX/UI y frontend desde 2012: trayectoria, habilidades y formación.",
      "María Alejandra Tavera, Design Engineer in Medellín, Colombia. UX/UI product design and frontend since 2012: experience, skills and education.",
    ),
  });
}

export default async function SobreMi({ params }: Props) {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  const { bio, comunidad, educacion, habilidades, idiomas } = perfilDe(idioma);
  return (
    <>
      <EscenaAvatar {...escena("sobre-mi", idioma)} />
      {/* Intro en dos columnas: título y botones a la izquierda, historia y datos a la derecha.
          En celular se lee en orden: título, historia, datos, botones. */}
      <section className={`${contenedor} pb-14 pt-2 md:pb-20`}>
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:row-start-1">
            <p className="etiqueta">{t(idioma, "Sobre mí", "About")}</p>
            <h1 className="mt-5 text-[40px] leading-[1.08] md:text-6xl">
              {t(
                idioma,
                <>
                  Del <span className="enfasis">porqué</span> al código
                </>,
                <>
                  From the <span className="enfasis">why</span> to the code
                </>,
              )}
            </h1>
            <p className="subtitulo mt-5">{t(idioma, "Diseño, código e historia en la misma colmena", "Design, code and story in the same hive")}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:border-l lg:border-panal lg:pl-12 lg:pt-10">
            <div className="grid gap-5 text-lg leading-relaxed">
              {bio.map((p, n) => (
                <p key={p} className={n === 0 ? "text-xl leading-relaxed text-reina" : undefined}>
                  {p}
                </p>
              ))}
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-panal pt-6">
              {[
                ["14", t(idioma, "Años de experiencia digital", "Years of digital experience")],
                ["100+", t(idioma, "Sitios entregados", "Websites delivered")],
                ["20+", t(idioma, "Aplicaciones", "Apps")],
              ].map(([valor, etiqueta]) => (
                <div key={valor} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-[13px] leading-snug text-sello">{etiqueta}</dt>
                  <dd className="text-3xl text-reina md:text-4xl" style={{ fontFamily: "var(--font-titulo)" }}>{valor}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-wrap gap-4 lg:col-span-5 lg:row-start-2 lg:self-end">
            <Boton href="/contacto">{t(idioma, "Hablemos", "Let’s talk")}</Boton>
            <Boton href="/cv" variante="secundario">{t(idioma, "Ver CV", "See résumé")}</Boton>
          </div>
        </div>
      </section>

      <section id="nombre" className="scroll-mt-24">
        <div className={`${contenedor} grid gap-12 border-t border-panal py-20 lg:grid-cols-[1fr_auto] lg:items-center`}>
          <div>
            <p className="etiqueta">{t(idioma, "Por qué mtb labs", "Why mtb labs")}</p>
            <h2 className="mt-4 text-4xl md:text-5xl">
              {t(
                idioma,
                <>
                  Dilo en voz alta: em·ti·<span className="enfasis">bee</span>
                </>,
                <>
                  Say it out loud: em·ti·<span className="enfasis">bee</span>
                </>,
              )}
            </h2>
            <p className="subtitulo mt-5">{t(idioma, "Mi nombre, con una abeja escondida", "My name, with a bee hidden inside")}</p>
            <div className="mt-8 grid max-w-2xl gap-5 text-lg leading-relaxed">
              {t(
                idioma,
                <>
                  <p>
                    Hace años esta marca nació como MT Business, y la B era de <em>business</em>. Un día la dije en inglés y
                    escuché otra cosa: em-ti-bee. <em>Bee</em>, abeja. Desde entonces mtb es María Tavera + bee.
                  </p>
                  <p>
                    La abeja no está de adorno: investiga antes de construir, trabaja con orden y deja todo mejor de lo que
                    lo encontró. Labs es el laboratorio donde pruebo, mido y vuelvo a intentar. Una sola persona, con
                    método de colmena.
                  </p>
                </>,
                <>
                  <p>
                    Years ago this brand started as MT Business, and the B stood for <em>business</em>. One day I said it
                    out loud in English and heard something else: em-ti-bee. A bee. Since then, mtb has meant María
                    Tavera + bee.
                  </p>
                  <p>
                    The bee isn’t decoration: it researches before it builds, works with order and leaves everything
                    better than it found it. Labs is the lab where I test, measure and try again. One person, working
                    like a hive.
                  </p>
                </>,
              )}
            </div>
          </div>
          <div aria-hidden className="hidden w-36 shrink-0 lg:block">
            <Abeja className="relative w-full" />
          </div>
        </div>
      </section>

      <section id="trayectoria" className={`${contenedor} scroll-mt-24 py-14 md:py-20`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="etiqueta">{t(idioma, "Trayectoria", "Experience")}</p>
              <h2 className="mt-4 text-4xl md:text-5xl">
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
          </div>
          <div className="lg:col-span-8">
            <TrayectoriaCompleta idioma={idioma} />
          </div>
        </div>
      </section>

      <section className="bg-cera/60">
        <div className={`${contenedor} border-t border-panal py-14 md:py-20`}>
          <p className="etiqueta">{t(idioma, "Habilidades", "Skills")}</p>
          <h2 className="mt-4 text-4xl md:text-5xl">
            {t(idioma, "Lo que traigo a la ", "What I bring to the ")}
            <span className="enfasis">{t(idioma, "colmena", "hive")}</span>
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-12 md:gap-5 lg:grid-cols-3">
            {habilidades.map((h) => (
              <li key={h.icono} className="rounded-[20px] border border-panal bg-cera p-6">
                <IconoPanal icono={h.icono} />
                <h3 className="mt-4 text-xl">{h.grupo}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {h.items.map((i) => (
                    <li key={i} className="rounded-full border border-panal px-3 py-1 text-[13px] text-reina">{i}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${contenedor} grid gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-14`}>
        <div>
          <p className="etiqueta">{t(idioma, "Comunidad y liderazgo", "Community and leadership")}</p>
          <ul className="mt-6 grid gap-5">
            {comunidad.map((c) => (
              <li key={c.nombre} className="rounded-[20px] border border-panal bg-cera p-6">
                <p className="etiqueta !text-[11px]">{c.periodo}</p>
                <h3 className="mt-1 text-xl">{c.nombre}</h3>
                <p className="mt-1 text-reina">{c.rol}</p>
                <p className="mt-2 text-[15px] leading-relaxed">{c.texto}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid content-start gap-10">
          <div>
            <p className="etiqueta">{t(idioma, "Formación", "Education")}</p>
            <ul className="mt-6 grid gap-4">
              {educacion.map((e) => (
                <li key={e.titulo} className="border-b border-panal pb-4">
                  <p className="text-reina">{e.titulo}</p>
                  <p className="text-sm text-sello">{e.lugar}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="etiqueta">{t(idioma, "Idiomas", "Languages")}</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {idiomas.map((i) => (
                <li key={i.idioma} className="rounded-full border border-panal bg-cera px-4 py-2 text-reina">
                  {i.idioma} · <span className="text-sello">{i.nivel}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

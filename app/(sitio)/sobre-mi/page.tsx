import type { Metadata } from "next";
import Image from "next/image";
import { Boton } from "@/components/sitio/Boton";
import { contenedor } from "@/components/sitio/Caso";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { TrayectoriaCompleta } from "@/components/sitio/Trayectoria";
import { bio, cifras, comunidad, educacion, habilidades, idiomas } from "@/content/perfil";
import { sitio } from "@/content/sitio";

export const metadata: Metadata = {
  title: "Sobre mí",
  description:
    "María Alejandra Tavera, Design Engineer en Medellín. Diseño de producto UX/UI y frontend desde 2012: trayectoria, habilidades y formación.",
  alternates: { canonical: "/sobre-mi" },
};

export default function SobreMi() {
  return (
    <>
      <section className={`${contenedor} grid gap-12 pb-16 pt-16 md:grid-cols-[1.25fr_.75fr] md:items-center md:pt-20`}>
        <div>
          <p className="etiqueta">Sobre mí</p>
          <h1 className="mt-5 text-[40px] leading-[1.08] md:text-6xl">
            Una sola persona, del <span className="enfasis">porqué</span> al código
          </h1>
          <p className="subtitulo mt-5">Diseño, código e historia en la misma colmena</p>
          <div className="mt-8 grid max-w-2xl gap-5 text-lg leading-relaxed">
            {bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Boton href="/contacto">Hablemos</Boton>
            <Boton href="/cv" variante="secundario">Ver CV</Boton>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[340px]">
          {/* PENDIENTE: foto retrato definitiva */}
          <Image
            src="/sitio/maria-arco.jpg"
            alt={sitio.nombre}
            width={640}
            height={840}
            priority
            className="aspect-[38/50] w-full rounded-t-[190px] rounded-b-[22px] border border-panal object-cover"
          />
        </div>
      </section>

      <section className="border-y border-panal bg-cera/60">
        <dl className={`${contenedor} grid gap-8 py-12 sm:grid-cols-3`}>
          {cifras.map((c) => (
            <div key={c.etiqueta}>
              <dt className="sr-only">{c.etiqueta}</dt>
              <dd>
                <span className="block font-[family-name:var(--font-prata)] text-5xl text-jalea">{c.valor}</span>
                <span className="mt-2 block text-sello">{c.etiqueta}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="trayectoria" className={`${contenedor} scroll-mt-24 py-20`}>
        <p className="etiqueta">Trayectoria</p>
        <h2 className="mt-4 text-4xl md:text-5xl">
          Desde 2012 <span className="enfasis">construyendo</span>
        </h2>
        <div className="mt-12">
          <TrayectoriaCompleta />
        </div>
      </section>

      <section className="bg-cera/60">
        <div className={`${contenedor} border-t border-panal py-20`}>
          <p className="etiqueta">Habilidades</p>
          <h2 className="mt-4 text-4xl md:text-5xl">
            Lo que traigo a la <span className="enfasis">colmena</span>
          </h2>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {habilidades.map((h) => (
              <li key={h.grupo} className="rounded-[20px] border border-panal bg-cera p-6">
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

      <section className={`${contenedor} grid gap-14 py-20 lg:grid-cols-2`}>
        <div>
          <p className="etiqueta">Comunidad y liderazgo</p>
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
            <p className="etiqueta">Formación</p>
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
            <p className="etiqueta">Idiomas</p>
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

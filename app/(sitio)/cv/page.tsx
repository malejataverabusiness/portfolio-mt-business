import type { Metadata } from "next";
import { contenedor } from "@/components/sitio/Caso";
import { TrayectoriaCompleta } from "@/components/sitio/Trayectoria";
import { educacion, habilidades, idiomas } from "@/content/perfil";

export const metadata: Metadata = {
  title: "CV",
  description: "CV de María Alejandra Tavera, Design Engineer: experiencia, habilidades y formación. Descarga en español e inglés.",
  alternates: { canonical: "/cv" },
};

const descargas = [
  { href: "/descargas/CV-Maria-Alejandra-Tavera-ES.pdf", texto: "CV en español", detalle: "PDF" },
  { href: "/descargas/CV-Maria-Alejandra-Tavera-EN.pdf", texto: "CV in English", detalle: "PDF" },
];

export default function CV() {
  return (
    <section className={`${contenedor} pb-24 pt-16 md:pt-20`}>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="etiqueta">CV</p>
          <h1 className="mt-5 text-[40px] leading-[1.08] md:text-6xl">
            María Alejandra <span className="enfasis">Tavera</span>
          </h1>
          <p className="subtitulo mt-4">Design Engineer · Diseño de producto UX/UI + frontend</p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {descargas.map((d) => (
            <li key={d.href}>
              <a
                href={d.href}
                download
                className="inline-flex items-center gap-2 rounded-full bg-reina px-5 py-3 text-cera transition hover:bg-jalea hover:shadow-[inset_0_-1px_0_0_var(--nectar)]"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden>download</span>
                {d.texto} <span className="text-flor">{d.detalle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16 grid gap-14 lg:grid-cols-[1.4fr_.6fr]">
        <div>
          <h2 className="text-3xl">Experiencia</h2>
          <div className="mt-8">
            <TrayectoriaCompleta compacta />
          </div>
        </div>
        <aside className="grid content-start gap-10">
          <div>
            <h2 className="text-2xl">Habilidades</h2>
            <dl className="mt-5 grid gap-4">
              {habilidades.map((h) => (
                <div key={h.grupo}>
                  <dt className="etiqueta !text-[11px]">{h.grupo}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed">{h.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-2xl">Formación</h2>
            <ul className="mt-5 grid gap-3 text-[15px]">
              {educacion.map((e) => (
                <li key={e.titulo}>
                  <span className="text-reina">{e.titulo}</span>
                  <span className="block text-sm text-sello">{e.lugar}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl">Idiomas</h2>
            <p className="mt-3 text-[15px]">{idiomas.map((i) => `${i.idioma}: ${i.nivel}`).join(" · ")}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { contenedor } from "@/components/sitio/Caso";
import { TrayectoriaCompleta } from "@/components/sitio/Trayectoria";
import { perfilDe } from "@/content/perfil";
import { sitio } from "@/content/sitio";
import { esIdioma, meta, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/cv", {
    title: t(idioma, "CV", "Résumé"),
    description: t(
      idioma,
      "CV de María Alejandra Tavera, Design Engineer: experiencia, habilidades y formación. Descarga en español e inglés.",
      "Résumé of María Alejandra Tavera, Design Engineer: experience, skills and education. Download it in English or Spanish.",
    ),
  });
}

const descargas = [
  { href: "/descargas/CV-Maria-Alejandra-Tavera-ES.pdf", texto: "CV en español", detalle: "PDF" },
  { href: "/descargas/CV-Maria-Alejandra-Tavera-EN.pdf", texto: "CV in English", detalle: "PDF" },
];

export default async function CV({ params }: Props) {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  const { educacion, habilidades, idiomas } = perfilDe(idioma);
  // En inglés, primero el CV en inglés.
  const lista = idioma === "en" ? [...descargas].reverse() : descargas;
  return (
    <section className={`${contenedor} pb-24 pt-16 md:pt-20`}>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="etiqueta">{t(idioma, "CV", "Résumé")}</p>
          <h1 className="mt-5 text-[40px] leading-[1.08] md:text-6xl">
            María Alejandra <span className="enfasis">Tavera</span>
          </h1>
          <p className="subtitulo mt-4">{sitio.rolLargo[idioma]}</p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {lista.map((d) => (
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
          <h2 className="text-3xl">{t(idioma, "Experiencia", "Experience")}</h2>
          <div className="mt-8">
            <TrayectoriaCompleta compacta idioma={idioma} />
          </div>
        </div>
        <aside className="grid content-start gap-10">
          <div>
            <h2 className="text-2xl">{t(idioma, "Habilidades", "Skills")}</h2>
            <dl className="mt-5 grid gap-4">
              {habilidades.map((h) => (
                <div key={h.icono}>
                  <dt className="etiqueta !text-[11px]">{h.grupo}</dt>
                  <dd className="mt-1 text-[15px] leading-relaxed">{h.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-2xl">{t(idioma, "Formación", "Education")}</h2>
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
            <h2 className="text-2xl">{t(idioma, "Idiomas", "Languages")}</h2>
            <p className="mt-3 text-[15px]">{idiomas.map((i) => `${i.idioma}: ${i.nivel}`).join(" · ")}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

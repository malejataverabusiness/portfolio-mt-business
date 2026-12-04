import type { Metadata } from "next";
import { contenedor } from "@/components/sitio/Caso";
import { Laboratorio } from "@/components/sitio/Laboratorio";
import { conocimientoDe, sinonimos, sugerencias, sugerenciasEn } from "@/content/laboratorio";
import { esIdioma, meta, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/laboratorio", {
    title: t(idioma, "Laboratorio", "Lab"),
    description: t(
      idioma,
      "Pregúntale al laboratorio: escribe o dicta una habilidad, un rol o un tipo de proyecto y mira dónde lo ha aplicado María Alejandra Tavera.",
      "Ask the lab: type or say a skill, a role or a type of project and see where María Alejandra Tavera has applied it.",
    ),
  });
}

export default async function PaginaLaboratorio({ params }: Props) {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return (
    <section className={`${contenedor} pb-24 pt-16 md:pt-20`}>
      <p className="etiqueta">{t(idioma, "Laboratorio", "Lab")}</p>
      <h1 className="mt-5 max-w-3xl text-[40px] leading-[1.08] md:text-6xl">
        {t(idioma, "Pregúntale al ", "Ask the ")}
        <span className="enfasis">{t(idioma, "laboratorio", "lab")}</span>
      </h1>
      <p className="subtitulo mt-5">{t(idioma, "Escribe o dicta lo que buscas", "Type or say what you’re looking for")}</p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">
        {t(
          idioma,
          "Busca en mis proyectos, mi trayectoria y mis habilidades, y te muestra dónde he hecho lo que necesitas. Responde solo con lo que está en este sitio.",
          "It searches my projects, experience and skills, and shows you where I’ve done what you need. It only answers with what’s on this site.",
        )}
      </p>
      <div className="mt-12 max-w-4xl">
        <Laboratorio conocimiento={conocimientoDe(idioma)} sinonimos={sinonimos} sugerencias={idioma === "en" ? sugerenciasEn : sugerencias} />
      </div>
    </section>
  );
}

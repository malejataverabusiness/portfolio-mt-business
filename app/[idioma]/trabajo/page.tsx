import type { Metadata } from "next";
import { EscenaAvatar } from "@/components/sitio/EscenaAvatar";
import { escena } from "@/content/escenas";
import { IndiceTrabajo } from "@/components/sitio/IndiceTrabajo";
import { conPortadaDe, tiposDe } from "@/content/trabajo";
import { esIdioma, meta, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/trabajo", {
    title: t(idioma, "Trabajo", "Work"),
    description: t(
      idioma,
      "Casos de producto, sitios web, marcas y contenido diseñados y construidos por María Alejandra Tavera desde 2012.",
      "Product case studies, websites, brands and content designed and built by María Alejandra Tavera since 2012.",
    ),
  });
}

export default async function Trabajo({ params }: Props) {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10 md:px-8 md:pb-24 md:pt-20">
      <p className="etiqueta">{t(idioma, "Trabajo", "Work")}</p>
      <h1 className="mt-5 max-w-3xl text-[40px] leading-[1.08] md:text-6xl">
        {t(idioma, "Más de 10 años de ", "More than 10 years of ")}
        <span className="enfasis">{t(idioma, "producto", "product")}</span>
        {t(idioma, ", web y marca", ", web and brand")}
      </h1>
      <p className="subtitulo mt-5">{t(idioma, "Cada celda, un proyecto", "Every cell, a project")}</p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">
        {t(
          idioma,
          "Arriba están los casos completos, donde cuento el proceso de principio a fin. Abajo, el archivo: sitios, marcas y piezas que muestran el oficio.",
          "The full case studies come first, where I walk through the process from start to finish. Below is the archive: websites, brands and pieces that show the craft.",
        )}
      </p>
      <div className="-mx-4 md:-mx-8">
        <EscenaAvatar {...escena("trabajo", idioma)} />
      </div>
      <div className="mt-6 md:mt-12">
        <IndiceTrabajo proyectos={conPortadaDe(idioma)} tipos={tiposDe(idioma)} />
      </div>
    </section>
  );
}

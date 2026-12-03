import type { Metadata } from "next";
import { IndiceTrabajo } from "@/components/sitio/IndiceTrabajo";
import { conPortada, tipos } from "@/content/trabajo";

export const metadata: Metadata = {
  title: "Trabajo",
  description:
    "Casos de producto, sitios web, marcas y contenido diseñados y construidos por María Alejandra Tavera desde 2012.",
  alternates: { canonical: "/trabajo" },
};

export default function Trabajo() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-24 pt-16 md:px-8 md:pt-20">
      <p className="etiqueta">Trabajo</p>
      <h1 className="mt-5 max-w-3xl text-[40px] leading-[1.08] md:text-6xl">
        Más de 10 años de <span className="enfasis">producto</span>, web y marca
      </h1>
      <p className="subtitulo mt-5">Cada celda, un proyecto</p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">
        Arriba están los casos completos, donde cuento el proceso de principio a fin. Abajo, el archivo: sitios,
        marcas y piezas que muestran el oficio.
      </p>
      <div className="mt-12">
        <IndiceTrabajo proyectos={conPortada} tipos={tipos} />
      </div>
    </section>
  );
}

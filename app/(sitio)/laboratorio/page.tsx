import type { Metadata } from "next";
import { contenedor } from "@/components/sitio/Caso";
import { Laboratorio } from "@/components/sitio/Laboratorio";
import { conocimiento, sinonimos, sugerencias } from "@/content/laboratorio";

export const metadata: Metadata = {
  title: "Laboratorio",
  description:
    "Pregúntale al laboratorio: escribe o dicta una habilidad, un rol o un tipo de proyecto y mira dónde lo ha aplicado María Alejandra Tavera.",
  alternates: { canonical: "/laboratorio" },
};

export default function PaginaLaboratorio() {
  return (
    <section className={`${contenedor} pb-24 pt-16 md:pt-20`}>
      <p className="etiqueta">Laboratorio</p>
      <h1 className="mt-5 max-w-3xl text-[40px] leading-[1.08] md:text-6xl">
        Pregúntale al <span className="enfasis">laboratorio</span>
      </h1>
      <p className="subtitulo mt-5">Escribe o dicta lo que buscas</p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">
        Busca en mis proyectos, mi trayectoria y mis habilidades, y te muestra dónde he hecho lo que necesitas. Responde
        solo con lo que está en este sitio.
      </p>
      <div className="mt-12 max-w-4xl">
        <Laboratorio conocimiento={conocimiento} sinonimos={sinonimos} sugerencias={sugerencias} />
      </div>
    </section>
  );
}

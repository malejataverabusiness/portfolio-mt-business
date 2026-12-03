import type { Metadata } from "next";
import { Boton } from "@/components/sitio/Boton";
import { contenedor } from "@/components/sitio/Caso";
import { Encabezado } from "@/components/sitio/Encabezado";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { Pie } from "@/components/sitio/Pie";

export const metadata: Metadata = { title: "Página no encontrada" };

// 404 de todo el sitio, con la misma marca que las páginas de (sitio).
export default function NoEncontrada() {
  return (
    <div className="sitio flex min-h-dvh w-full flex-col">
      <Encabezado />
      <main className="flex-1">
        <section className={`${contenedor} grid min-h-[60vh] place-content-center py-24 text-center`}>
          <IconoPanal icono="hive" className="mx-auto" />
          <p className="etiqueta mt-8">Error 404</p>
          <h1 className="mt-4 text-[40px] leading-tight md:text-6xl">
            Esta celda está <span className="enfasis">vacía</span>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed">
            La página que buscas no existe o cambió de lugar. Todo el trabajo sigue aquí.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Boton href="/trabajo">Ver el trabajo</Boton>
            <Boton href="/" variante="secundario">
              Volver al inicio
            </Boton>
          </div>
        </section>
      </main>
      <Pie />
    </div>
  );
}

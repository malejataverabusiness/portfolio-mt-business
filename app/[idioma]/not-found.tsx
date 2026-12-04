"use client";

import { Boton } from "@/components/sitio/Boton";
import { contenedor } from "@/components/sitio/Caso";
import { useIdioma } from "@/components/sitio/Enlace";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { t } from "@/lib/idioma";

// 404 del sitio. El encabezado y el pie ya los pone el layout de [idioma].
export default function NoEncontrada() {
  const idioma = useIdioma();
  return (
    <section className={`${contenedor} grid min-h-[60vh] place-content-center py-24 text-center`}>
      <title>{t(idioma, "Página no encontrada · mtb labs", "Page not found · mtb labs")}</title>
      <IconoPanal icono="hive" className="mx-auto" />
      <p className="etiqueta mt-8">Error 404</p>
      <h1 className="mt-4 text-[40px] leading-tight md:text-6xl">
        {t(idioma, "Esta celda está ", "This cell is ")}
        <span className="enfasis">{t(idioma, "vacía", "empty")}</span>
      </h1>
      <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed">
        {t(idioma, "La página que buscas no existe o cambió de lugar. Todo el trabajo sigue aquí.", "The page you’re looking for doesn’t exist or has moved. All the work is still here.")}
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Boton href="/trabajo">{t(idioma, "Ver el trabajo", "See the work")}</Boton>
        <Boton href="/" variante="secundario">
          {t(idioma, "Volver al inicio", "Back to home")}
        </Boton>
      </div>
    </section>
  );
}

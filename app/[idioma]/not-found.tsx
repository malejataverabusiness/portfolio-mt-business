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
    <section className={`${contenedor} grid min-h-[60vh] items-center gap-10 py-20 text-center md:grid-cols-[1fr_minmax(0,380px)] md:text-left`}>
      <div>
      <title>{t(idioma, "Página no encontrada · mtb labs", "Page not found · mtb labs")}</title>
      <IconoPanal icono="hive" className="mx-auto md:mx-0" />
      <p className="etiqueta mt-8">Error 404</p>
      <h1 className="mt-4 text-[40px] leading-tight md:text-6xl">
        {t(idioma, "Esta celda está ", "This cell is ")}
        <span className="enfasis">{t(idioma, "vacía", "empty")}</span>
      </h1>
      <p className="mx-auto mt-5 max-w-md md:mx-0 text-lg leading-relaxed">
        {t(idioma, "La página que buscas no existe o cambió de lugar. Todo el trabajo sigue aquí.", "The page you’re looking for doesn’t exist or has moved. All the work is still here.")}
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3 md:justify-start">
        <Boton href="/trabajo">{t(idioma, "Ver el trabajo", "See the work")}</Boton>
        <Boton href="/" variante="secundario">
          {t(idioma, "Volver al inicio", "Back to home")}
        </Boton>
      </div>
      </div>
      {/* María de cuerpo completo: nunca se recorta */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/sitio/avatar-de-pie.webp"
        srcSet="/sitio/avatar-de-pie.webp 1024w, /sitio/avatar-de-pie@2x.webp 2048w"
        sizes="(min-width: 768px) 380px, 60vw"
        alt=""
        width={1024}
        height={1536}
        className="escena-figura is-completa mx-auto h-auto w-[60vw] max-w-[380px]"
        data-vive
      />
    </section>
  );
}

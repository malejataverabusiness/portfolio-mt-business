"use client";

import { Enlace as Link, useIdioma } from "@/components/sitio/Enlace";
import { t } from "@/lib/idioma";
import type { Proyecto } from "@/content/trabajo";
import { IconoPanal } from "./IconoPanal";
import { Portada } from "./Portada";

// Tarjeta única de proyecto: la misma en el inicio y en /trabajo.

export function TarjetaProyecto({ p }: { p: Proyecto }) {
  const idioma = useIdioma();
  return (
    <Link
      href={p.href}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-panal bg-cera transition-[border-color,box-shadow] duration-300 hover:border-nectar hover:shadow-[0_30px_50px_-40px_rgba(46,34,38,.6)]"
    >
      <div className="relative">
        {p.imagen ? (
          <Portada src={p.imagen} alt={t(idioma, `Portada de ${p.nombre}`, `${p.nombre} cover`)} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" />
        ) : (
          <div className="grid aspect-[4/3] place-items-center bg-flor">
            <IconoPanal icono="hive" />
          </div>
        )}
        {p.caso && (
          <span className="absolute left-[calc(6%+10px)] top-[calc(6%+10px)] rounded-full bg-cera/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[.14em] text-reina backdrop-blur">
            {t(idioma, "Caso completo", "Case study")}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6 pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="etiqueta truncate !text-[11px]">{p.categoria}</p>
          {p.anio && <span className="etiqueta shrink-0 !text-[11px] tabular-nums">{p.anio}</span>}
        </div>
        <h3 className="mt-2 line-clamp-2 text-[22px] leading-snug">{p.nombre}</h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed">{p.resumen}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm text-reina">
          {p.caso ? t(idioma, "Ver el caso", "Read the case study") : t(idioma, "Ver el proyecto", "See the project")}
          <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1" aria-hidden>
            arrow_forward
          </span>
        </span>
      </div>
    </Link>
  );
}

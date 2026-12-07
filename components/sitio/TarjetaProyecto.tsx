"use client";

import { Enlace as Link, useIdioma } from "@/components/sitio/Enlace";
import { t } from "@/lib/idioma";
import type { Proyecto } from "@/content/trabajo";
import { IconoPanal } from "./IconoPanal";
import { Portada } from "./Portada";

// Tarjeta única de proyecto: la misma en el inicio y en /trabajo.

// compacta: en celular, las piezas del archivo (no los casos completos) se ven en fila,
// con la portada a la izquierda, para que la lista de 31 proyectos no sea eterna.
export function TarjetaProyecto({ p, compacta = false }: { p: Proyecto; compacta?: boolean }) {
  const idioma = useIdioma();
  const fila = compacta && !p.caso;
  return (
    <Link
      href={p.href}
      className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] ${fila ? "max-sm:flex-row max-sm:rounded-[18px]" : ""} border border-panal bg-cera transition-[border-color,box-shadow] duration-300 hover:border-nectar hover:shadow-[0_30px_50px_-40px_rgba(46,34,38,.6)]`}
    >
      <div className={`relative ${fila ? "max-sm:w-[38%] max-sm:shrink-0" : ""}`}>
        {p.imagen ? (
          <Portada
            src={p.imagen}
            alt={t(idioma, `Portada de ${p.nombre}`, `${p.nombre} cover`)}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className={fila ? "aspect-[4/3] max-sm:h-full max-sm:aspect-auto max-sm:min-h-[132px]" : undefined}
          />
        ) : (
          <div className={`grid aspect-[4/3] place-items-center bg-flor ${fila ? "max-sm:h-full max-sm:aspect-auto" : ""}`}>
            <IconoPanal icono="hive" />
          </div>
        )}
        {p.caso && (
          <span className="absolute left-[calc(6%+10px)] top-[calc(6%+10px)] rounded-full bg-cera/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[.14em] text-reina backdrop-blur">
            {t(idioma, "Caso completo", "Case study")}
          </span>
        )}
      </div>
      <div className={`flex min-w-0 flex-1 flex-col p-6 pt-5 ${fila ? "max-sm:p-4" : ""}`}>
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          <p className="etiqueta min-w-0 truncate !text-[11px]">{p.categoria}</p>
          {p.anio && <span className="etiqueta shrink-0 !text-[11px] tabular-nums">{p.anio}</span>}
        </div>
        <h3 className={`mt-2 line-clamp-2 leading-snug ${fila ? "text-[19px] sm:text-[22px]" : "text-[22px]"}`}>{p.nombre}</h3>
        <p className={`mt-2 text-[15px] leading-relaxed ${fila ? "line-clamp-2 max-sm:text-[14px] sm:line-clamp-3" : "line-clamp-3"}`}>{p.resumen}</p>
        <span className={`mt-auto flex items-center gap-1.5 pt-5 text-sm text-reina ${fila ? "max-sm:pt-3" : ""}`}>
          {p.caso ? t(idioma, "Ver el caso", "Read the case study") : t(idioma, "Ver el proyecto", "See the project")}
          <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1" aria-hidden>
            arrow_forward
          </span>
        </span>
      </div>
    </Link>
  );
}

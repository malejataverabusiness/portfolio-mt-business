"use client";

import Image from "next/image";
import { useState } from "react";
import clsx from "clsx";

// Marco de navegador con pestañas para recorrer las páginas de un sitio.

type Vista = { nombre: string; ruta: string; src: string; nota: string };

export function Navegador({ dominio, vistas }: { dominio: string; vistas: Vista[] }) {
  const [actual, setActual] = useState(0);
  const v = vistas[actual];
  return (
    <div>
      <div role="tablist" aria-label="Páginas del sitio" className="flex flex-wrap gap-1.5">
        {vistas.map((x, i) => (
          <button
            key={x.ruta}
            type="button"
            role="tab"
            id={`pestana-${i}`}
            aria-selected={i === actual}
            aria-controls="vista-navegador"
            onClick={() => setActual(i)}
            className={clsx(
              "rounded-full border px-3.5 py-1.5 text-[13px] transition-colors",
              i === actual ? "border-reina bg-reina text-cera" : "border-panal bg-cera/70 text-reina hover:border-nectar",
            )}
          >
            {x.nombre}
          </button>
        ))}
      </div>

      <div
        id="vista-navegador"
        role="tabpanel"
        aria-labelledby={`pestana-${actual}`}
        className="mt-5 overflow-hidden rounded-[18px] border border-panal bg-cera shadow-[0_40px_60px_-50px_rgba(46,34,38,.6)]"
      >
        <div className="flex items-center gap-3 border-b border-panal px-4 py-3">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-panal" />
            <span className="size-2.5 rounded-full bg-panal" />
            <span className="size-2.5 rounded-full bg-panal" />
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-petalo px-4 py-1.5 text-[13px] text-sello">
            <span className="material-symbols-outlined text-[14px]" aria-hidden>
              lock
            </span>
            <span className="truncate">
              {dominio}
              {v.ruta}
            </span>
          </span>
        </div>
        <div key={actual} className="animate-[aparecer_.35s_ease-out]">
          <Image src={v.src} alt={`Página ${v.nombre} de ${dominio}`} width={1440} height={900} className="h-auto w-full" sizes="(min-width: 1152px) 1088px, 100vw" />
        </div>
      </div>
      <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-sello" aria-live="polite">
        <span className="text-reina">{v.nombre}. </span>
        {v.nota}
      </p>
    </div>
  );
}

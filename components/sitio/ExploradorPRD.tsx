"use client";

import { useState } from "react";
import { useIdioma } from "./Enlace";
import type { prd } from "@/content/santuarioProceso";

// Explorador del documento de producto de Santuario: índice a la izquierda, sección a la derecha.
export function ExploradorPRD({ secciones }: { secciones: typeof prd }) {
  const en = useIdioma() === "en";
  const [activa, setActiva] = useState(secciones[0].id);
  const s = secciones.find((x) => x.id === activa) ?? secciones[0];

  return (
    <div className="grid overflow-hidden rounded-[22px] border border-panal bg-cera md:grid-cols-[240px_1fr]">
      <div role="tablist" aria-label={en ? "Document sections" : "Secciones del documento"} className="flex gap-1 overflow-x-auto border-b border-panal p-3 md:flex-col md:overflow-visible md:border-b-0 md:border-r">
        {secciones.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            id={`prd-tab-${x.id}`}
            aria-selected={x.id === activa}
            aria-controls="prd-panel"
            onClick={() => setActiva(x.id)}
            className={`flex shrink-0 items-baseline gap-3 rounded-xl px-4 py-2.5 text-left text-[15px] transition-colors ${
              x.id === activa ? "bg-flor text-reina" : "text-tinta hover:bg-petalo"
            }`}
          >
            <span className="font-[family-name:var(--font-prata)] text-sm text-sello tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            {x.titulo}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="prd-panel" aria-labelledby={`prd-tab-${s.id}`} key={s.id} className="animate-[aparecer_.35s_ease-out] p-6 md:p-9">
        <p className="etiqueta">{en ? "Product document" : "Documento de producto"}</p>
        <h3 className="mt-3 text-3xl">{s.titulo}</h3>
        <p className="mt-2 text-lg text-reina">{s.intro}</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {s.grupos.map((g) => (
            <div key={g.nombre}>
              <p className="etiqueta !text-[11px]">{g.nombre}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it} className="rounded-full border border-panal bg-petalo px-3 py-1 text-[14px] text-reina">
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

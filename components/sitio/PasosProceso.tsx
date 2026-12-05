"use client";

import Image from "next/image";
import { useState } from "react";
import { useIdioma } from "./Enlace";

export type Paso = {
  id: string;
  etiqueta: string; // corto, va en la pestaña: "v1", "Opción 2"…
  titulo: string;
  texto: string;
  nota?: string; // lo que se corrigió o se decidió en ese paso
  src: string;
  ancho: number;
  alto: number;
  alt: string;
};

// Recorrido paso a paso de un proceso: pestañas arriba, lámina y explicación abajo.
export function PasosProceso({ pasos, nombre }: { pasos: Paso[]; nombre: string }) {
  const en = useIdioma() === "en";
  const [i, setI] = useState(0);
  const p = pasos[i];
  const ir = (n: number) => setI((n + pasos.length) % pasos.length);

  return (
    <div data-sin-rv className="overflow-hidden rounded-[22px] border border-panal bg-cera">
      <div role="tablist" aria-label={nombre} className="flex gap-1 overflow-x-auto border-b border-panal p-3">
        {pasos.map((x, k) => (
          <button
            key={x.id}
            role="tab"
            id={`${x.id}-tab`}
            aria-selected={k === i}
            aria-controls={`${nombre}-panel`}
            onClick={() => setI(k)}
            className={`shrink-0 rounded-xl px-4 py-2 text-[15px] transition-colors ${k === i ? "bg-flor text-reina" : "text-tinta hover:bg-petalo"}`}
          >
            {x.etiqueta}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${nombre}-panel`} aria-labelledby={`${p.id}-tab`} className="grid gap-8 p-5 md:p-8 lg:grid-cols-[1.45fr_.55fr] lg:items-center">
        <div key={p.id} className="animate-[aparecer_.35s_ease-out] overflow-hidden rounded-[16px] border border-panal bg-flor">
          <Image src={p.src} alt={p.alt} width={p.ancho} height={p.alto} className="h-auto w-full" sizes="(min-width: 1152px) 720px, 100vw" />
        </div>
        <div key={`${p.id}-t`} className="animate-[aparecer_.35s_ease-out]">
          <p className="etiqueta tabular-nums">
            {en ? `Step ${i + 1} of ${pasos.length}` : `Paso ${i + 1} de ${pasos.length}`}
          </p>
          <h3 className="mt-3 text-3xl">{p.titulo}</h3>
          <p className="mt-4 text-[17px] leading-relaxed">{p.texto}</p>
          {p.nota && (
            <p className="mt-5 border-l border-jalea/40 pl-4 text-[15px] leading-relaxed text-reina">
              <span className="etiqueta !text-[11px] block">{en ? "What changed" : "Lo que cambió"}</span>
              {p.nota}
            </p>
          )}
          <div className="mt-7 flex gap-2">
            <button onClick={() => ir(i - 1)} aria-label={en ? "Previous step" : "Paso anterior"} className="grid size-11 place-items-center rounded-full border border-panal bg-cera text-reina transition hover:border-nectar">
              <span className="material-symbols-outlined text-[20px]" aria-hidden>
                arrow_back
              </span>
            </button>
            <button onClick={() => ir(i + 1)} aria-label={en ? "Next step" : "Paso siguiente"} className="grid size-11 place-items-center rounded-full bg-reina text-cera transition hover:bg-jalea">
              <span className="material-symbols-outlined text-[20px]" aria-hidden>
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

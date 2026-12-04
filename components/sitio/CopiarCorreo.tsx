"use client";

import { useState } from "react";
import { useIdioma } from "./Enlace";

export function CopiarCorreo({ correo }: { correo: string }) {
  const [copiado, setCopiado] = useState(false);
  const en = useIdioma() === "en";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={`mailto:${correo}`} className="break-all font-[family-name:var(--font-prata)] text-xl text-reina hover:text-jalea md:text-2xl">
        {correo}
      </a>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(correo);
            setCopiado(true);
            setTimeout(() => setCopiado(false), 2000);
          } catch {
            setCopiado(false);
          }
        }}
        className="inline-flex items-center gap-1.5 rounded-full border border-panal bg-cera px-3 py-1.5 text-sm text-reina hover:border-nectar"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden>
          {copiado ? "check" : "content_copy"}
        </span>
        <span aria-live="polite">{copiado ? (en ? "Copied" : "Copiado") : en ? "Copy" : "Copiar"}</span>
      </button>
    </div>
  );
}

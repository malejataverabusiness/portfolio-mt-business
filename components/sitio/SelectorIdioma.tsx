"use client";

import { usePathname } from "next/navigation";
import { idiomaDeRuta, ruta, sinIdioma, sitioUrl } from "@/lib/idioma";

// Otros idiomas: traducción automática de Google sobre la versión en inglés.
const otros = [
  { codigo: "pt", nombre: "Português" },
  { codigo: "fr", nombre: "Français" },
  { codigo: "de", nombre: "Deutsch" },
  { codigo: "it", nombre: "Italiano" },
  { codigo: "nl", nombre: "Nederlands" },
  { codigo: "ja", nombre: "日本語" },
  { codigo: "ko", nombre: "한국어" },
  { codigo: "zh-CN", nombre: "中文" },
];

function recordar(idioma: "es" | "en") {
  try {
    document.cookie = `idioma=${idioma}; path=/; max-age=31536000; samesite=lax`;
  } catch {}
}

// Selector de idioma: español e inglés escritos a mano; el resto, traducción automática.
export function SelectorIdioma({ compacto = false }: { compacto?: boolean }) {
  const pathname = usePathname() ?? "/";
  const actual = idiomaDeRuta(pathname);
  const base = sinIdioma(pathname);
  const host = new URL(sitioUrl).host.replace(/\./g, "-");
  const traducir = (codigo: string) =>
    `https://${host}.translate.goog${ruta("en", base)}?_x_tr_sl=en&_x_tr_tl=${codigo}&_x_tr_hl=${codigo}`;

  return (
    <details className="group relative">
      <summary
        className={`flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-panal bg-cera text-[13px] font-medium uppercase tracking-[.12em] text-reina transition hover:border-nectar [&::-webkit-details-marker]:hidden ${
          compacto ? "size-11 justify-center" : "h-11 px-3.5"
        }`}
        aria-label={actual === "en" ? "Change language" : "Cambiar idioma"}
      >
        <span className="material-symbols-outlined text-[19px]" aria-hidden>
          translate
        </span>
        {!compacto && <span>{actual}</span>}
      </summary>
      <div className="absolute right-0 top-14 z-40 w-60 rounded-2xl border border-panal bg-cera p-2 shadow-[0_24px_40px_-24px_rgba(90,58,69,.45)]">
        <ul className="grid">
          <li>
            <a
              href={ruta("es", base)}
              hrefLang="es"
              lang="es"
              onClick={() => recordar("es")}
              aria-current={actual === "es" ? "true" : undefined}
              className="flex items-center justify-between rounded-xl px-4 py-2.5 text-reina hover:bg-flor aria-[current]:bg-flor"
            >
              Español <span className="text-xs text-sello">ES</span>
            </a>
          </li>
          <li>
            <a
              href={ruta("en", base)}
              hrefLang="en"
              lang="en"
              onClick={() => recordar("en")}
              aria-current={actual === "en" ? "true" : undefined}
              className="flex items-center justify-between rounded-xl px-4 py-2.5 text-reina hover:bg-flor aria-[current]:bg-flor"
            >
              English <span className="text-xs text-sello">EN</span>
            </a>
          </li>
        </ul>
        <p className="etiqueta mt-2 border-t border-panal px-4 pb-1 pt-3 !text-[10px]">
          {actual === "en" ? "Automatic translation" : "Traducción automática"}
        </p>
        <ul className="grid grid-cols-2">
          {otros.map((o) => (
            <li key={o.codigo}>
              <a href={traducir(o.codigo)} hrefLang={o.codigo} lang={o.codigo} rel="nofollow" className="block rounded-xl px-4 py-2 text-[14px] text-reina hover:bg-flor">
                {o.nombre}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

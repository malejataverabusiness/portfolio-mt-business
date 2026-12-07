"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useIdioma } from "./Enlace";

// Visor de un manual página por página: flechas, teclado, deslizar con el dedo,
// capítulos, miniaturas, pantalla completa y descarga del PDF.

type Pagina = { src: string; titulo: string };
type Capitulo = { nombre: string; desde: number }; // desde: índice de la primera página (0 = portada)

export function Hojeador({
  paginas,
  capitulos,
  pdf,
  ancho = 1600,
  alto = 900,
}: {
  paginas: Pagina[];
  capitulos: Capitulo[];
  pdf?: string;
  ancho?: number;
  alto?: number;
}) {
  const en = useIdioma() === "en";
  const [actual, setActual] = useState(0);
  const [sentido, setSentido] = useState<1 | -1>(1);
  const raiz = useRef<HTMLDivElement>(null);
  const tira = useRef<HTMLOListElement>(null);
  const toque = useRef<number | null>(null);
  const total = paginas.length;

  function ir(n: number) {
    const destino = Math.max(0, Math.min(total - 1, n));
    if (destino === actual) return;
    setSentido(destino > actual ? 1 : -1);
    setActual(destino);
  }

  // La miniatura activa siempre a la vista, sin mover la página completa.
  useEffect(() => {
    const t = tira.current;
    const el = t?.children[actual] as HTMLElement | undefined;
    if (t && el) t.scrollTo({ left: el.offsetLeft - t.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [actual]);

  function tecla(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      ir(actual + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      ir(actual - 1);
    } else if (e.key === "Home") ir(0);
    else if (e.key === "End") ir(total - 1);
  }

  function pantallaCompleta() {
    const el = raiz.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  }

  const capituloActual = [...capitulos].reverse().find((c) => actual >= c.desde);
  const pagina = paginas[actual];

  return (
    <div
      ref={raiz}
      role="region"
      aria-roledescription={en ? "manual viewer" : "visor de manual"}
      aria-label={en ? "Petite Driver brand manual" : "Manual de marca de Petite Driver"}
      tabIndex={0}
      onKeyDown={tecla}
      className="hojeador rounded-[24px] border border-panal bg-cera p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jalea md:p-5 [&:fullscreen]:flex [&:fullscreen]:flex-col [&:fullscreen]:justify-center [&:fullscreen]:bg-tinta"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-3">
        <ul className="flex flex-wrap gap-1.5" aria-label={en ? "Chapters" : "Capítulos"}>
          {capitulos.map((c) => (
            <li key={c.nombre}>
              <button
                type="button"
                onClick={() => ir(c.desde)}
                aria-current={capituloActual?.nombre === c.nombre ? "true" : undefined}
                className={clsx(
                  "rounded-full border px-3 py-1.5 text-[13px] transition-colors",
                  capituloActual?.nombre === c.nombre
                    ? "border-reina bg-reina text-cera"
                    : "border-panal text-reina hover:border-nectar",
                )}
              >
                {c.nombre}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1">
          {pdf && (
            <a
              href={pdf}
              download
              className="grid size-10 place-items-center rounded-full text-reina hover:bg-flor"
              aria-label={en ? "Download the manual as a PDF" : "Descargar el manual en PDF"}
              title={en ? "Download PDF" : "Descargar PDF"}
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden>
                download
              </span>
            </a>
          )}
          <button
            type="button"
            onClick={pantallaCompleta}
            className="grid size-10 place-items-center rounded-full text-reina hover:bg-flor"
            aria-label={en ? "View full screen" : "Ver en pantalla completa"}
            title={en ? "Full screen" : "Pantalla completa"}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden>
              fullscreen
            </span>
          </button>
        </div>
      </div>

      <div
        className="relative select-none overflow-hidden rounded-[14px] bg-tinta [perspective:1800px]"
        style={{ aspectRatio: `${ancho} / ${alto}` }}
        onPointerDown={(e) => (toque.current = e.clientX)}
        onPointerUp={(e) => {
          if (toque.current === null) return;
          const d = e.clientX - toque.current;
          toque.current = null;
          if (Math.abs(d) > 40) ir(actual + (d < 0 ? 1 : -1));
        }}
      >
        <div key={actual} className={sentido === 1 ? "hoja-adelante" : "hoja-atras"}>
          <Image
            src={pagina.src}
            alt={`${en ? "Page" : "Página"} ${actual + 1}: ${pagina.titulo}`}
            width={ancho}
            height={alto}
            draggable={false}
            className="h-auto w-full"
            sizes="(min-width: 1152px) 1050px, 100vw"
            priority={actual === 0}
          />
        </div>
        {/* Precarga de las páginas vecinas */}
        {[actual - 1, actual + 1]
          .filter((n) => n >= 0 && n < total)
          .map((n) => (
            <Image key={n} src={paginas[n].src} alt="" width={ancho} height={alto} className="hidden" sizes="(min-width: 1152px) 1050px, 100vw" />
          ))}

        <button
          type="button"
          onClick={() => ir(actual - 1)}
          disabled={actual === 0}
          aria-label={en ? "Previous page" : "Página anterior"}
          className="absolute inset-y-0 left-0 grid w-1/5 place-items-center text-cera opacity-0 transition-opacity hover:opacity-100 focus-visible:opacity-100 disabled:hidden"
        >
          <span className="grid size-12 place-items-center rounded-full bg-tinta/60 backdrop-blur">
            <span className="material-symbols-outlined" aria-hidden>
              chevron_left
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={() => ir(actual + 1)}
          disabled={actual === total - 1}
          aria-label={en ? "Next page" : "Página siguiente"}
          className="absolute inset-y-0 right-0 grid w-1/5 place-items-center text-cera opacity-0 transition-opacity hover:opacity-100 focus-visible:opacity-100 disabled:hidden"
        >
          <span className="grid size-12 place-items-center rounded-full bg-tinta/60 backdrop-blur">
            <span className="material-symbols-outlined" aria-hidden>
              chevron_right
            </span>
          </span>
        </button>
      </div>

      <div className="flex items-center justify-between gap-2 px-1 pt-4 sm:gap-4">
        <button
          type="button"
          onClick={() => ir(actual - 1)}
          disabled={actual === 0}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-panal px-3 py-2 text-sm text-reina transition-colors hover:border-nectar disabled:opacity-40 sm:px-4"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden>
            arrow_back
          </span>
          <span className="max-sm:sr-only">{en ? "Previous" : "Anterior"}</span>
        </button>
        <p className="min-w-0 text-center text-sm text-sello" aria-live="polite">
          <span className="text-reina">{pagina.titulo}</span>
          <span className="mx-2" aria-hidden>
            ·
          </span>
          {String(actual + 1).padStart(2, "0")} / {total}
        </p>
        <button
          type="button"
          onClick={() => ir(actual + 1)}
          disabled={actual === total - 1}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-panal px-3 py-2 text-sm text-reina transition-colors hover:border-nectar disabled:opacity-40 sm:px-4"
        >
          <span className="max-sm:sr-only">{en ? "Next" : "Siguiente"}</span>
          <span className="material-symbols-outlined text-[18px]" aria-hidden>
            arrow_forward
          </span>
        </button>
      </div>

      <ol ref={tira} className="mt-4 flex gap-2 overflow-x-auto pb-2" aria-label={en ? "All pages" : "Todas las páginas"}>
        {paginas.map((p, i) => (
          <li key={p.src} className="shrink-0">
            <button
              type="button"
              onClick={() => ir(i)}
              aria-label={`${en ? "Go to page" : "Ir a la página"} ${i + 1}: ${p.titulo}`}
              aria-current={i === actual ? "page" : undefined}
              className={clsx(
                "block w-[112px] overflow-hidden rounded-md border-2 transition-all",
                i === actual ? "border-jalea" : "border-transparent opacity-60 hover:opacity-100",
              )}
            >
              <Image src={p.src} alt="" width={224} height={126} className="h-auto w-full" sizes="112px" loading="lazy" />
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

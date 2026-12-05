"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useIdioma } from "./Enlace";
import type { ElementoWF, PaginaWF } from "@/content/wireframesPetiteDriver";
import { archivo, bigShoulders, jetbrains } from "./fuentesPetiteDriver";

// Wireframes de petitedriver.com dibujados desde los datos del archivo de Figma:
// se navegan como el prototipo, muestran las notas UX y se comparan con el diseño final.

type Modo = "wireframe" | "comparar" | "final";

const fuentes: Record<string, { familia: string; peso: number; interlinea: number }> = {
  B: { familia: bigShoulders.style.fontFamily, peso: 900, interlinea: 0.92 },
  J: { familia: jetbrains.style.fontFamily, peso: 400, interlinea: 1.34 },
  J5: { familia: jetbrains.style.fontFamily, peso: 500, interlinea: 1.34 },
  A: { familia: archivo.style.fontFamily, peso: 400, interlinea: 1.1 },
  A5: { familia: archivo.style.fontFamily, peso: 600, interlinea: 1.1 },
};

function color(hex: string) {
  if (!hex) return "transparent";
  if (hex.length > 6) {
    const n = parseInt(hex.slice(0, 6), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Number(hex.slice(6)) / 100})`;
  }
  return `#${hex}`;
}

function Lienzo({ pagina, alIr, hasta }: { pagina: PaginaWF; alIr?: (id: string) => void; hasta?: number }) {
  const items = hasta ? pagina.items.filter((i) => (i[2] as number) < hasta) : pagina.items;
  return (
    <div className="relative bg-[#f6f6f6]" style={{ width: pagina.w, height: hasta ?? pagina.h }}>
      {items.map((it: ElementoWF, k) => {
        const [tipo, x, y, w, h] = it as [string, number, number, number, number];
        const caja = { left: x, top: y, width: w, height: h } as const;
        if (tipo === "i")
          return (
            <svg key={k} className="absolute" style={caja} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden>
              <rect width={w} height={h} fill="#dbdbdb" />
              <path d={`M0 0L${w} ${h}M${w} 0L0 ${h}`} stroke="#9e9e9e" strokeWidth={1} />
            </svg>
          );
        if (tipo === "r") {
          const [, , , , , relleno, borde, radio] = it as [string, number, number, number, number, string, string, number];
          return (
            <div
              key={k}
              className="absolute"
              style={{ ...caja, background: color(relleno), border: borde ? `1px solid #${borde}` : undefined, borderRadius: radio }}
              aria-hidden
            />
          );
        }
        const [, , , , , texto, fuente, tam, col, alin, mayus, destino] = it as [
          string, number, number, number, number, string, string, number, string, string, number, string?,
        ];
        const f = fuentes[fuente] ?? fuentes.J;
        const unaLinea = h < tam * 1.5 && !texto.includes("\n");
        const estilo = {
          left: x,
          top: y,
          width: w + 12,
          fontFamily: f.familia,
          fontVariationSettings: fuente === "B" ? "'opsz' 72" : undefined,
          fontWeight: f.peso,
          fontSize: tam,
          lineHeight: `${Math.round(tam * f.interlinea)}px`,
          color: `#${col}`,
          textAlign: alin === "C" ? "center" : alin === "R" ? "right" : "left",
          textTransform: mayus ? "uppercase" : undefined,
          whiteSpace: unaLinea ? "nowrap" : "pre-wrap",
        } as const;
        if (destino && alIr)
          return (
            <button
              key={k}
              type="button"
              onClick={() => alIr(destino)}
              className="absolute -m-2 cursor-pointer rounded p-2 outline-offset-2 transition-shadow hover:shadow-[0_0_0_3px_#F49CBB]"
              style={{ ...estilo, width: w + 16 }}
              title={`Ir a ${destino.replace("-", " ")}`}
            >
              {texto}
            </button>
          );
        return (
          <div key={k} className="pointer-events-none absolute" style={estilo}>
            {texto}
          </div>
        );
      })}
    </div>
  );
}

function useEscala(ancho: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [escala, setEscala] = useState(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new ResizeObserver(([e]) => setEscala(e.contentRect.width / ancho));
    obs.observe(el);
    return () => obs.disconnect();
  }, [ancho]);
  return { ref, escala };
}

export function WireframesInteractivos({
  paginas,
  finales,
  dominio,
}: {
  paginas: PaginaWF[];
  finales: Record<string, string>;
  dominio: string;
}) {
  const en = useIdioma() === "en";
  const [actual, setActual] = useState(0);
  const [modo, setModo] = useState<Modo>("wireframe");
  const [nota, setNota] = useState<string | null>(null);
  const [corte, setCorte] = useState(50);
  const ventana = useRef<HTMLDivElement>(null);
  const p = paginas[actual];
  const movil = p.w < 600;
  const altoVista = movil ? 844 : 900;
  const { ref, escala } = useEscala(p.w);

  function ir(id: string) {
    const i = paginas.findIndex((x) => x.id === id);
    if (i < 0) return;
    setActual(i);
    setNota(null);
    ventana.current?.scrollTo({ top: 0 });
  }

  function verNota(n: string, y: number) {
    setModo("wireframe");
    setNota(n);
    requestAnimationFrame(() => ventana.current?.scrollTo({ top: Math.max(0, y * escala - 60), behavior: "smooth" }));
  }

  const modos: { id: Modo; nombre: string }[] = [
    { id: "wireframe", nombre: "Wireframe" },
    { id: "comparar", nombre: en ? "Compare" : "Comparar" },
    { id: "final", nombre: en ? "Final design" : "Diseño final" },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label={en ? "Site pages" : "Páginas del sitio"} className="flex flex-wrap gap-1.5">
          {paginas.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`wf-pestana-${i}`}
              aria-selected={i === actual}
              aria-controls="wf-vista"
              onClick={() => ir(x.id)}
              className={clsx(
                "rounded-full border px-3.5 py-1.5 text-[13px] transition-colors",
                i === actual ? "border-reina bg-reina text-cera" : "border-panal bg-cera/70 text-reina hover:border-nectar",
              )}
            >
              {x.nombre}
            </button>
          ))}
        </div>
        <div role="radiogroup" aria-label={en ? "What to see" : "Qué ver"} className="flex rounded-full border border-panal bg-cera p-1">
          {modos.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={modo === m.id}
              onClick={() => setModo(m.id)}
              className={clsx(
                "rounded-full px-3.5 py-1 text-[13px] transition-colors",
                modo === m.id ? "bg-flor text-reina" : "text-sello hover:text-reina",
              )}
            >
              {m.nombre}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_280px] lg:items-start">
        <div
          id="wf-vista"
          role="tabpanel"
          aria-labelledby={`wf-pestana-${actual}`}
          className={clsx(
            "overflow-hidden border bg-cera shadow-[0_40px_60px_-50px_rgba(46,34,38,.6)]",
            movil ? "mx-auto w-full max-w-[330px] rounded-[34px] border-[7px] border-tinta" : "rounded-[18px] border-panal",
          )}
        >
          {!movil && (
            <div className="flex items-center gap-3 border-b border-panal px-4 py-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-panal" />
                <span className="size-2.5 rounded-full bg-panal" />
                <span className="size-2.5 rounded-full bg-panal" />
              </span>
              <span className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-petalo px-4 py-1.5 text-[13px] text-sello">
                <span className="truncate">
                  {dominio}
                  {p.ruta}
                </span>
              </span>
              <span className="hidden shrink-0 text-[12px] uppercase tracking-[0.14em] text-sello sm:block">
                {modo === "final" ? (en ? "Live" : "En línea") : modo === "comparar" ? (en ? "Before · after" : "Antes · después") : "Figma"}
              </span>
            </div>
          )}

          <div ref={ref}>
            {modo === "wireframe" && (
              <div ref={ventana} className="relative overflow-y-auto overscroll-contain" style={{ height: altoVista * escala }}>
                <div className="relative" style={{ height: p.h * escala }}>
                  <div style={{ transform: `scale(${escala})`, transformOrigin: "0 0" }}>
                    <Lienzo pagina={p} alIr={ir} />
                  </div>
                  {p.notas.map((n) => (
                    <div key={n.n} className="absolute right-2.5 z-10 flex items-start justify-end gap-2" style={{ top: n.y * escala }}>
                      {nota === n.n && (
                        <p className="max-w-[240px] animate-[aparecer_.35s_ease-out] rounded-[14px] border border-panal bg-cera px-3.5 py-2.5 text-[13px] leading-snug text-reina shadow-[0_20px_40px_-30px_rgba(46,34,38,.7)]">
                          {n.texto}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => setNota(nota === n.n ? null : n.n)}
                        aria-expanded={nota === n.n}
                        aria-label={`Nota UX ${n.n}: ${n.texto}`}
                        className="grid size-7 shrink-0 place-items-center rounded-full bg-jalea text-[12px] text-cera ring-2 ring-cera transition-transform hover:scale-110"
                      >
                        {n.n}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modo === "comparar" && (
              <div className="relative select-none" style={{ height: altoVista * escala }}>
                <Image src={finales[p.id]} alt={`Diseño final de ${p.nombre}`} fill className="object-cover object-top" sizes="(min-width: 1152px) 800px, 100vw" />
                <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - corte}% 0 0)` }}>
                  <div style={{ transform: `scale(${escala})`, transformOrigin: "0 0" }}>
                    <Lienzo pagina={p} hasta={altoVista} />
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-y-0 w-px bg-cera shadow-[0_0_0_1px_rgba(46,34,38,.25)]" style={{ left: `${corte}%` }}>
                  <span className="absolute top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cera text-reina shadow">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden>
                      swap_horiz
                    </span>
                  </span>
                </div>
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-tinta/60 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-cera">
                  Wireframe
                </span>
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-tinta/60 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-cera">
                  Final
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={corte}
                  onChange={(e) => setCorte(Number(e.target.value))}
                  aria-label={en ? "Slide between wireframe and final design" : "Deslizar entre wireframe y diseño final"}
                  className="absolute inset-0 size-full cursor-ew-resize opacity-0"
                />
              </div>
            )}

            {modo === "final" && (
              <div key={p.id} className="relative animate-[aparecer_.35s_ease-out]" style={{ height: altoVista * escala }}>
                <Image src={finales[p.id]} alt={en ? `${p.nombre} page of ${dominio}` : `Página ${p.nombre} de ${dominio}`} fill className="object-cover object-top" sizes="(min-width: 1152px) 800px, 100vw" />
              </div>
            )}
          </div>
        </div>

        <aside aria-live="polite">
          <p className="etiqueta !text-[11px]">Notas UX · {p.nombre}</p>
          <ol className="mt-4 space-y-2">
            {p.notas.map((n) => (
              <li key={n.n}>
                <button
                  type="button"
                  onClick={() => verNota(n.n, n.y)}
                  className={clsx(
                    "flex w-full gap-3 rounded-[16px] border px-4 py-3 text-left text-[14px] leading-snug transition-colors",
                    nota === n.n ? "border-reina bg-cera text-reina" : "border-panal text-sello hover:border-nectar hover:text-reina",
                  )}
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-jalea text-[11px] text-cera">{n.n}</span>
                  {n.texto}
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[13px] leading-relaxed text-sello">
            {modo === "wireframe"
              ? en ? "The wireframe is clickable like the prototype: the menu and buttons go to each page." : "El wireframe es navegable como el prototipo: el menú y los botones llevan a cada página."
              : modo === "comparar"
                ? en ? "Drag the line to see how each wireframe block became the final design." : "Arrastra la línea para ver cómo cada bloque del wireframe llegó al diseño final."
                : en ? "This is the page as published on petitedriver.com." : "Así quedó la página publicada en petitedriver.com."}
          </p>
        </aside>
      </div>
    </div>
  );
}

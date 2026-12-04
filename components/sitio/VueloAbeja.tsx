"use client";

import { useEffect, useRef } from "react";

// La abeja reina vuela por una ruta suave mientras se hace scroll y deja un rastro punteado.
// Va dentro de un contenedor con data-progreso (Movimiento le da el avance).
const RUTA = "M 955 8 C 990 90, 995 180, 975 260 S 935 460, 960 560 S 820 672, 620 668 S 260 650, 30 676";

export function VueloAbeja() {
  const capa = useRef<HTMLDivElement>(null);
  const ruta = useRef<SVGPathElement>(null);
  const rastro = useRef<SVGPathElement>(null);
  const abeja = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const contenedor = capa.current?.closest<HTMLElement>("[data-progreso]");
    const camino = ruta.current;
    if (!contenedor || !camino || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const largo = camino.getTotalLength();

    const pintar = (p: number) => {
      const k = Math.min(1, Math.max(0, (p - 0.02) / 0.85));
      const a = camino.getPointAtLength(largo * k);
      const b = camino.getPointAtLength(Math.min(largo, largo * k + 4));
      const caja = capa.current!.getBoundingClientRect();
      // Ángulo en pantalla (la ruta se estira con el contenedor). La abeja mira hacia arriba en la imagen.
      const dx = ((b.x - a.x) / 1000) * caja.width;
      const dy = ((b.y - a.y) / 700) * caja.height;
      const giro = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      const el = abeja.current!;
      el.style.left = `${a.x / 10}%`;
      el.style.top = `${(a.y / 700) * 100}%`;
      el.style.rotate = `${giro.toFixed(1)}deg`;
      el.style.opacity = k <= 0 || k >= 1 ? "0" : "1";
      rastro.current!.style.strokeDashoffset = String(1 - k);
    };
    const alProgreso = (e: Event) => pintar((e as CustomEvent<number>).detail);
    contenedor.addEventListener("progreso", alProgreso);
    return () => contenedor.removeEventListener("progreso", alProgreso);
  }, []);

  return (
    <div ref={capa} aria-hidden className="vuelo pointer-events-none absolute inset-0 z-10 hidden overflow-hidden md:block">
      <svg viewBox="0 0 1000 700" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          <mask id="rastro-vuelo">
            <path ref={rastro} d={RUTA} pathLength={1} fill="none" stroke="#fff" strokeWidth="6" vectorEffect="non-scaling-stroke" style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
          </mask>
        </defs>
        <path ref={ruta} d={RUTA} fill="none" stroke="var(--sello)" strokeOpacity=".45" strokeWidth="1" strokeDasharray="1 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" mask="url(#rastro-vuelo)" />
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={abeja} src="/marca/abeja.webp" alt="" width={56} height={37} className="absolute w-14 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 drop-shadow-[0_6px_10px_rgba(46,34,38,.18)]" />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { Abeja } from "./Abeja";

// La abeja reina vuela por el margen derecho mientras se hace scroll y deja un rastro punteado.
// Siempre está a la altura de la mitad de la pantalla: aparece cuando su zona se ve y nunca se adelanta.
const RUTA = "M 950 6 C 995 110, 905 220, 950 330 S 995 520, 935 600 S 885 676, 915 694";

export function VueloAbeja() {
  const capa = useRef<HTMLDivElement>(null);
  const ruta = useRef<SVGPathElement>(null);
  const rastro = useRef<SVGPathElement>(null);
  const abeja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const camino = ruta.current;
    const caja = capa.current;
    if (!caja || !camino || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const largo = camino.getTotalLength();
    // Tabla largo -> altura, para ubicar la abeja según la altura visible en pantalla.
    const muestras = Array.from({ length: 241 }, (_, i) => {
      const l = (largo * i) / 240;
      return { l, y: camino.getPointAtLength(l).y };
    });
    let pendiente = false;

    const pintar = () => {
      pendiente = false;
      const r = caja.getBoundingClientRect();
      const objetivo = ((window.innerHeight * 0.5 - r.top) / r.height) * 700;
      const el = abeja.current!;
      if (objetivo < 6 || objetivo > 694) {
        el.style.opacity = "0";
        rastro.current!.style.strokeDashoffset = objetivo < 6 ? "1" : "0";
        return;
      }
      let m = muestras.find((x) => x.y >= objetivo) ?? muestras[muestras.length - 1];
      if (!m) m = muestras[0];
      const k = m.l / largo;
      const a = camino.getPointAtLength(m.l);
      const b = camino.getPointAtLength(Math.min(largo, m.l + 4));
      const dx = ((b.x - a.x) / 1000) * r.width;
      const dy = ((b.y - a.y) / 700) * r.height;
      const giro = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      el.style.left = `${a.x / 10}%`;
      el.style.top = `${(a.y / 700) * 100}%`;
      el.style.rotate = `${giro.toFixed(1)}deg`;
      el.style.opacity = "1";
      rastro.current!.style.strokeDashoffset = String(1 - k);
    };
    const alMover = () => {
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(pintar);
      }
    };
    pintar();
    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", alMover);
    return () => {
      window.removeEventListener("scroll", alMover);
      window.removeEventListener("resize", alMover);
    };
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
      <div ref={abeja} className="absolute w-16 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-300 drop-shadow-[0_6px_10px_rgba(46,34,38,.18)]">
        <Abeja className="relative block w-full" />
      </div>
    </div>
  );
}

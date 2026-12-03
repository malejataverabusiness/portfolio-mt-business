"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

// Índice fijo de un caso largo: marca la sección que se está leyendo.

export function NavFacetas({ facetas, className = "" }: { facetas: { id: string; nombre: string }[]; className?: string }) {
  const [activa, setActiva] = useState(facetas[0]?.id);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => {
        const visible = entradas.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActiva(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const f of facetas) {
      const el = document.getElementById(f.id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, [facetas]);

  return (
    <nav aria-label="Facetas del caso" className={`sticky top-[72px] z-20 border-y border-panal bg-petalo/90 backdrop-blur ${className}`}>
      <ul className="mx-auto flex w-full max-w-6xl gap-1.5 overflow-x-auto px-4 py-2.5 md:px-8">
        {facetas.map((f) => (
          <li key={f.id} className="shrink-0">
            <a
              href={`#${f.id}`}
              aria-current={activa === f.id ? "true" : undefined}
              className={clsx(
                "block rounded-full px-3.5 py-1.5 text-[13px] transition-colors",
                activa === f.id ? "bg-reina text-cera" : "text-reina hover:bg-flor",
              )}
            >
              {f.nombre}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Sistema de movimiento del sitio (sin librerías):
// - Aparición al hacer scroll: títulos, etiquetas, tarjetas y figuras entran una sola vez, en cascada.
// - [data-progreso]: recibe --p (0 a 1) según cuánto se ha recorrido la sección; sus [data-umbral] se encienden.
// - [data-parallax="0.2"]: se desplaza más lento o más rápido que el scroll.
// - [data-contar]: el número cuenta hacia arriba la primera vez que se ve.
// Con "reducir movimiento" no se activa nada y todo se ve quieto.

const SELECTOR = [
  "main h2",
  "main .etiqueta:not(li .etiqueta):not(a .etiqueta)",
  "main .subtitulo",
  "main figure",
  "main [data-rv]",
  "main ul.grid > li",
  "main ol > li",
  "main dl > div",
].join(",");

const limitar = (n: number) => Math.min(1, Math.max(0, n));

export function Movimiento() {
  const ruta = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const html = document.documentElement;
    html.classList.add("mov");

    // 1. Aparición
    const vistos = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          vistos.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const marcar = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.classList.contains("rv") || el.closest("[data-sin-rv]")) return;
        // En carruseles horizontales no: sus elementos fuera de vista quedarían en blanco al deslizar.
        const padre = el.parentElement;
        if (padre && /auto|scroll/.test(getComputedStyle(padre).overflowX)) return;
        const hermanos = el.parentElement ? Array.from(el.parentElement.children) : [];
        el.style.setProperty("--i", String(Math.min(hermanos.indexOf(el), 6)));
        el.classList.add("rv");
        vistos.observe(el);
      });
    };
    marcar();

    // 2. Contadores
    const contar = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          contar.unobserve(e.target);
          const el = e.target as HTMLElement;
          const fin = Number(el.dataset.contar);
          const inicio = performance.now();
          const paso = (t: number) => {
            const k = limitar((t - inicio) / 1400);
            el.textContent = String(Math.round(fin * (1 - Math.pow(1 - k, 4))));
            if (k < 1) requestAnimationFrame(paso);
          };
          requestAnimationFrame(paso);
        }
      },
      { threshold: 0.6 },
    );
    document.querySelectorAll<HTMLElement>("[data-contar]").forEach((el) => contar.observe(el));

    // 3. Progreso y parallax, en un solo ciclo por cuadro
    const progresos = Array.from(document.querySelectorAll<HTMLElement>("[data-progreso]"));
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let pendiente = false;
    const medir = () => {
      pendiente = false;
      const alto = window.innerHeight;
      for (const el of progresos) {
        const r = el.getBoundingClientRect();
        // Empieza cuando la sección asoma por abajo y termina cuando su final llega al 40% de la pantalla.
        const p = limitar((alto * 0.9 - r.top) / (r.height + alto * 0.5));
        el.style.setProperty("--p", p.toFixed(4));
        el.querySelectorAll<HTMLElement>("[data-umbral]").forEach((u) => {
          u.classList.toggle("is-on", p >= Number(u.dataset.umbral));
        });
        el.dispatchEvent(new CustomEvent("progreso", { detail: p }));
      }
      for (const el of parallax) {
        const r = el.getBoundingClientRect();
        const centro = r.top + r.height / 2 - alto / 2;
        el.style.translate = `0 ${(centro * Number(el.dataset.parallax)).toFixed(1)}px`;
      }
    };
    const alMover = () => {
      if (!pendiente) {
        pendiente = true;
        requestAnimationFrame(medir);
      }
    };
    medir();
    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", alMover);

    return () => {
      vistos.disconnect();
      contar.disconnect();
      window.removeEventListener("scroll", alMover);
      window.removeEventListener("resize", alMover);
    };
  }, [ruta]);

  return null;
}

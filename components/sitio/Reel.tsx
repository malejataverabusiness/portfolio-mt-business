"use client";

import { useIdioma } from "./Enlace";
import { useEffect, useRef, useState } from "react";

// Video vertical sin sonido que se reproduce solo cuando está a la vista.
// Si la persona prefiere menos movimiento, queda en pausa con su botón.

export function Reel({
  src,
  poster,
  titulo,
  detalle,
  proporcion = "9 / 16",
}: {
  src: string;
  poster: string;
  titulo: string;
  detalle?: string;
  proporcion?: string;
}) {
  const en = useIdioma() === "en";
  const video = useRef<HTMLVideoElement>(null);
  const [sonando, setSonando] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.5 },
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  function alternar() {
    const v = video.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <figure>
      <div className="relative overflow-hidden rounded-[22px] border border-panal bg-tinta" style={{ aspectRatio: proporcion }}>
        <video
          ref={video}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setSonando(true)}
          onPause={() => setSonando(false)}
          aria-label={titulo}
          className="absolute inset-0 size-full object-cover"
        />
        <button
          type="button"
          onClick={alternar}
          aria-label={sonando ? `${en ? "Pause" : "Pausar"} ${titulo}` : `${en ? "Play" : "Reproducir"} ${titulo}`}
          className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-tinta/55 text-cera backdrop-blur transition-colors hover:bg-tinta/80"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden>
            {sonando ? "pause" : "play_arrow"}
          </span>
        </button>
      </div>
      <figcaption className="mt-3">
        <span className="block text-[15px] text-reina">{titulo}</span>
        {detalle && <span className="mt-0.5 block text-sm text-sello">{detalle}</span>}
      </figcaption>
    </figure>
  );
}

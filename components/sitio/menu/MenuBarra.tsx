"use client";

// Dirección C · Barra viva: barra delgada que se compacta al bajar, línea de lectura
// de 1px, segunda fila con los atajos de la sección y, en celular, barra inferior tipo app.
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Enlace as Link, useIdioma } from "@/components/sitio/Enlace";
import { secciones } from "@/content/menu";
import { sinIdioma, t } from "@/lib/idioma";
import { Boton } from "../Boton";
import { SelectorIdioma } from "../SelectorIdioma";

function Hexagono({ activo, icono }: { activo: boolean; icono: string }) {
  return (
    <span className="relative grid size-9 place-items-center" aria-hidden>
      <svg viewBox="0 0 56 56" className="absolute inset-0 size-full">
        <path
          d="M24.5 3.6a7 7 0 0 1 7 0l15.6 9a7 7 0 0 1 3.5 6.06v18.68a7 7 0 0 1-3.5 6.06l-15.6 9a7 7 0 0 1-7 0l-15.6-9a7 7 0 0 1-3.5-6.06V18.66a7 7 0 0 1 3.5-6.06z"
          fill={activo ? "var(--reina)" : "var(--flor)"}
          stroke="var(--panal)"
          strokeWidth="1.5"
        />
        {activo && <circle cx="43" cy="14.5" r="3" fill="var(--nectar)" />}
      </svg>
      <span className="material-symbols-outlined relative text-[18px]" style={{ color: activo ? "var(--cera)" : "var(--reina)", fontVariationSettings: "'wght' 300" }}>
        {icono}
      </span>
    </span>
  );
}

export function MenuBarra() {
  const idioma = useIdioma();
  const actual = sinIdioma(usePathname() ?? "/");
  const [bajo, setBajo] = useState(false);
  const [avance, setAvance] = useState(0);

  useEffect(() => {
    const medir = () => {
      const y = window.scrollY;
      const alto = document.documentElement.scrollHeight - window.innerHeight;
      setBajo(y > 40);
      setAvance(alto > 0 ? Math.min(1, y / alto) : 0);
    };
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, []);

  const activa = secciones.find((s) => actual === s.href || actual.startsWith(`${s.href}/`));

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-panal bg-petalo/85 backdrop-blur">
        <div className={clsx("mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 transition-[height] duration-300 md:px-8", bajo ? "h-[58px]" : "h-[72px]")}>
          <Link href="/" aria-label={t(idioma, "mtb labs, inicio", "mtb labs, home")} className="shrink-0">
            <Image src="/marca/palabra-tinta.svg" alt="mtb labs" width={118} height={42} priority className={clsx("transition-[width] duration-300", bajo ? "w-[96px]" : "w-[118px]")} />
          </Link>
          <nav aria-label={t(idioma, "Principal", "Main")} className="hidden md:block">
            <ul className="flex items-center gap-1 text-[15px] text-reina">
              {secciones.map((s) => {
                const on = activa?.href === s.href;
                return (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      aria-current={on ? "page" : undefined}
                      className={clsx("flex items-center gap-2 rounded-full px-4 py-1.5 transition-colors", on ? "bg-flor" : "hover:bg-cera")}
                    >
                      <span className="material-symbols-outlined text-[17px] text-sello" style={{ fontVariationSettings: "'wght' 300" }} aria-hidden>
                        {s.icono}
                      </span>
                      {t(idioma, s.nombre.es, s.nombre.en)}
                      {on && <span className="size-1 rounded-full bg-nectar" aria-hidden />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <SelectorIdioma compacto />
            <Boton href="/contacto" className={clsx("transition-all", bajo ? "!px-5 !py-2" : "")}>
              {t(idioma, "Hablemos", "Let’s talk")}
            </Boton>
          </div>
        </div>

        {/* Segunda fila: atajos de la sección actual */}
        {activa && activa.atajos.length > 0 && (
          <div className="hidden border-t border-panal md:block">
            <ul className="mx-auto flex max-w-6xl items-center gap-6 px-8 py-2.5 text-[14px] text-sello">
              <li className="etiqueta !text-[11px]">{t(idioma, activa.nombre.es, activa.nombre.en)}</li>
              {activa.atajos.map((a) => {
                const on = actual === a.href;
                return (
                  <li key={a.href}>
                    <Link href={a.href} className={clsx("border-b pb-0.5 transition-colors", on ? "border-nectar text-reina" : "border-transparent hover:text-reina")}>
                      {t(idioma, a.nombre.es, a.nombre.en)}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Línea de lectura de 1px */}
        <span className="absolute -bottom-px left-0 h-px bg-nectar" style={{ width: `${avance * 100}%` }} aria-hidden />
      </header>

      {/* Celular: barra inferior con íconos en hexágono */}
      <nav aria-label={t(idioma, "Principal", "Main")} className="fixed inset-x-3 bottom-3 z-30 rounded-[22px] border border-panal bg-cera/95 px-2 pb-1.5 pt-2 shadow-[0_24px_40px_-24px_rgba(90,58,69,.45)] backdrop-blur md:hidden">
        <ul className="grid grid-cols-4">
          {secciones.map((s) => {
            const on = activa?.href === s.href;
            return (
              <li key={s.href}>
                <Link href={s.href} aria-current={on ? "page" : undefined} className="flex flex-col items-center gap-0.5 text-[11px] text-reina">
                  <Hexagono activo={on} icono={s.icono} />
                  {t(idioma, s.nombre.es, s.nombre.en)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

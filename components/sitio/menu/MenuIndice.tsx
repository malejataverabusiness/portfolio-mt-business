"use client";

// Dirección B · Índice: barra mínima + índice a pantalla completa, editorial,
// con la escena de María de cada sección y los datos de contacto a mano.
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Enlace as Link, useIdioma } from "@/components/sitio/Enlace";
import { secciones } from "@/content/menu";
import { sitio } from "@/content/sitio";
import { sinIdioma, t } from "@/lib/idioma";
import { HoraMedellin } from "../HoraMedellin";
import { SelectorIdioma } from "../SelectorIdioma";

const escenas: Record<string, string> = {
  "/trabajo": "/sitio/escenas/trabajo.webp",
  "/sobre-mi": "/sitio/escenas/sobre-mi.webp",
  "/cv": "/sitio/escenas/inicio.webp",
  "/contacto": "/sitio/escenas/contacto.webp",
};

export function MenuIndice() {
  const idioma = useIdioma();
  const actual = sinIdioma(usePathname() ?? "/");
  const [abierto, setAbierto] = useState(false);
  const [foco, setFoco] = useState(secciones[0].href);

  const [ruta, setRuta] = useState(actual);
  if (ruta !== actual) {
    setRuta(actual);
    setAbierto(false);
  }
  useEffect(() => {
    document.documentElement.style.overflow = abierto ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [abierto]);

  return (
    <header className="sticky top-0 z-30">
      <div className={clsx("relative z-20 border-b transition-colors", abierto ? "border-transparent bg-petalo" : "border-panal bg-petalo/85 backdrop-blur")}>
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
          <Link href="/" aria-label={t(idioma, "mtb labs, inicio", "mtb labs, home")} className="shrink-0">
            <Image src="/marca/palabra-tinta.svg" alt="mtb labs" width={118} height={42} priority />
          </Link>
          <p className="hidden items-center gap-2 text-[13px] text-sello lg:flex">
            <span className="size-1.5 rounded-full bg-nectar" aria-hidden />
            Medellín · <HoraMedellin />
          </p>
          <div className="flex items-center gap-3">
            <SelectorIdioma compacto />
            <button
              type="button"
              onClick={() => setAbierto((a) => !a)}
              aria-expanded={abierto}
              aria-controls="indice"
              className="flex h-11 items-center gap-3 rounded-full bg-reina pl-5 pr-4 text-[15px] text-cera transition hover:bg-jalea"
            >
              {abierto ? t(idioma, "Cerrar", "Close") : t(idioma, "Menú", "Menu")}
              <span className="relative block h-2.5 w-4" aria-hidden>
                <span className={clsx("absolute left-0 h-px w-4 bg-cera transition-transform duration-300", abierto ? "top-1 rotate-45" : "top-0")} />
                <span className={clsx("absolute left-0 h-px bg-nectar transition-all duration-300", abierto ? "top-1 w-4 -rotate-45 bg-cera" : "top-2.5 w-2.5")} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        id="indice"
        className={clsx(
          "fixed inset-0 z-10 overflow-y-auto bg-petalo pt-[72px] transition-[opacity,visibility] duration-500",
          abierto ? "visible opacity-100" : "invisible opacity-0",
        )}
        aria-hidden={!abierto}
      >
        <div className="mx-auto grid min-h-full max-w-6xl gap-10 px-5 pb-8 pt-8 md:px-8 lg:grid-cols-[1.15fr_1fr] lg:pt-14">
          <nav aria-label={t(idioma, "Índice", "Index")}>
            <ol className="border-t border-panal">
              {secciones.map((s, i) => {
                const activa = actual === s.href || actual.startsWith(`${s.href}/`);
                return (
                  <li
                    key={s.href}
                    className={clsx("border-b border-panal transition-[opacity,transform] duration-500", abierto ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}
                    style={{ transitionDelay: abierto ? `${120 + i * 60}ms` : "0ms" }}
                    onMouseEnter={() => setFoco(s.href)}
                  >
                    <Link href={s.href} onFocus={() => setFoco(s.href)} className="group grid grid-cols-[44px_1fr_auto] items-baseline gap-x-2 py-5 md:py-6">
                      <span className="text-[13px] tabular-nums text-sello">0{i + 1}</span>
                      <span className="font-[family-name:var(--font-prata)] text-[40px] leading-none text-reina transition-colors group-hover:text-jalea md:text-[56px]">
                        {t(idioma, s.nombre.es, s.nombre.en)}
                      </span>
                      <span className={clsx("size-2 rotate-45 border border-nectar transition-opacity", activa ? "bg-nectar opacity-100" : "opacity-0 group-hover:opacity-100")} aria-hidden />
                      <span className="col-start-2 mt-2 font-[family-name:var(--font-italiana)] text-[24px] leading-tight text-sello">
                        {t(idioma, s.descripcion.es, s.descripcion.en)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            <p className="mt-6 text-[14px] text-sello">
              {t(idioma, "También:", "Also:")}{" "}
              <Link href="/laboratorio" className="border-b border-panal text-reina hover:border-nectar">Laboratorio</Link>
            </p>
          </nav>

          <div className="hidden flex-col lg:flex">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] border border-panal bg-flor">
              {secciones.map((s) => (
                <Image
                  key={s.href}
                  src={escenas[s.href]}
                  alt=""
                  fill
                  sizes="560px"
                  className={clsx("object-cover transition-opacity duration-500", foco === s.href ? "opacity-100" : "opacity-0")}
                />
              ))}
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 text-[15px]">
              {secciones.find((s) => s.href === foco)?.atajos.map((a) => (
                <li key={a.href} className="border-b border-panal">
                  <Link href={a.href} className="flex items-center justify-between py-3 text-reina hover:text-jalea">
                    {t(idioma, a.nombre.es, a.nombre.en)}
                    <span className="material-symbols-outlined text-[17px] text-sello" aria-hidden>{a.externo ? "arrow_outward" : "arrow_forward"}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-panal pt-6 text-[14px] text-sello lg:col-span-2">
            <div>
              <p className="etiqueta">{t(idioma, "Escríbeme", "Write to me")}</p>
              <a href={`mailto:${sitio.correo}`} className="mt-2 block text-reina">{sitio.correo}</a>
            </div>
            <ul className="flex gap-5">
              {sitio.redes.map((r) => (
                <li key={r.nombre}>
                  <a href={r.url} target="_blank" rel="noopener" className="hover:text-reina">{r.nombre}</a>
                </li>
              ))}
            </ul>
            <p className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-nectar" aria-hidden />
              Medellín · <HoraMedellin />
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

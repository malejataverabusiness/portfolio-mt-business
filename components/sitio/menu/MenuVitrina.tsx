"use client";

// Dirección A · Vitrina: barra clásica + panel desplegable con los casos en imagen.
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Enlace as Link, useIdioma } from "@/components/sitio/Enlace";
import { casosMenu, secciones } from "@/content/menu";
import { sinIdioma, t } from "@/lib/idioma";
import { Boton } from "../Boton";
import { SelectorIdioma } from "../SelectorIdioma";

export function MenuVitrina({ total }: { total: number }) {
  const idioma = useIdioma();
  const actual = sinIdioma(usePathname() ?? "/");
  const [abierto, setAbierto] = useState<string | null>(null);
  const [movil, setMovil] = useState(false);
  const espera = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [ruta, setRuta] = useState(actual);
  if (ruta !== actual) {
    setRuta(actual);
    setAbierto(null);
    setMovil(false);
  }
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && (setAbierto(null), setMovil(false));
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  // Cierra todo al elegir un enlace (también si es la misma página o un ancla).
  const cerrar = () => {
    if (espera.current) clearTimeout(espera.current);
    setAbierto(null);
    setMovil(false);
  };
  useEffect(() => {
    // Bloquea el scroll en <body>, no en <html>: con overflow en <html> el body (overflow-x hidden)
    // se volvía su propio contenedor de scroll y el encabezado sticky se perdía con el botón de cerrar.
    document.body.style.overflow = movil ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [movil]);
  const enlaceDe = (a: { href: string; hrefEn?: string }) => (idioma === "en" && a.hrefEn ? a.hrefEn : a.href);

  const abrir = (href: string | null) => {
    if (espera.current) clearTimeout(espera.current);
    espera.current = setTimeout(() => setAbierto(href), href ? 90 : 160);
  };
  const seccion = secciones.find((s) => s.href === abierto);

  return (
    <header className="sticky top-0 z-30" onMouseLeave={() => abrir(null)}>
      <div className="relative z-10 border-b border-panal bg-petalo/90 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
          <Link href="/" onClick={cerrar} aria-label={t(idioma, "mtb labs, inicio", "mtb labs, home")} className="shrink-0">
            <Image src="/marca/palabra-tinta.svg" alt="mtb labs" width={118} height={42} priority />
          </Link>
          <nav aria-label={t(idioma, "Principal", "Main")} className="hidden md:block">
            <ul className="flex gap-1 text-[15px] text-reina">
              {secciones.map((s) => {
                const activa = actual === s.href || actual.startsWith(`${s.href}/`);
                return (
                  <li key={s.href} onMouseEnter={() => abrir(s.href)}>
                    <Link
                      href={s.href}
                      onClick={cerrar}
                      aria-expanded={abierto === s.href}
                      onFocus={() => setAbierto(s.href)}
                      className={clsx(
                        "relative flex items-center gap-1 rounded-full px-4 py-2 transition-colors",
                        abierto === s.href && "bg-cera",
                      )}
                    >
                      {t(idioma, s.nombre.es, s.nombre.en)}
                      <span className={clsx("material-symbols-outlined text-[16px] text-sello transition-transform", abierto === s.href && "rotate-180")} aria-hidden>
                        expand_more
                      </span>
                      {activa && <span className="absolute inset-x-4 -bottom-[17px] h-px bg-nectar" aria-hidden />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <SelectorIdioma compacto />
            {/* En tablet (md) el menú de escritorio ya ocupa la barra: el botón vuelve en lg */}
            <div className="hidden sm:block md:hidden lg:block">
              <span onClick={cerrar}>
                <Boton href="/contacto">{t(idioma, "Hablemos", "Let’s talk")}</Boton>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMovil((m) => !m)}
              aria-expanded={movil}
              aria-label={t(idioma, "Menú", "Menu")}
              className="grid size-11 place-items-center rounded-full border border-panal bg-cera text-reina md:hidden"
            >
              <span className="material-symbols-outlined" aria-hidden>
                {movil ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Panel de escritorio */}
      <div
        className={clsx(
          "absolute inset-x-0 top-full hidden border-b border-panal bg-cera transition-[opacity,transform] duration-300 md:block",
          seccion ? "opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
        onMouseEnter={() => abrir(abierto)}
      >
        {seccion && (
          <div key={seccion.href} className="mx-auto grid max-w-6xl animate-[aparecer_.3s_ease-out] gap-10 px-8 py-10 lg:grid-cols-[260px_1fr]">
            <div className="flex flex-col">
              <p className="etiqueta">{t(idioma, seccion.nombre.es, seccion.nombre.en)}</p>
              <p className="mt-3 font-[family-name:var(--font-italiana)] text-[26px] leading-snug text-reina">
                {t(idioma, seccion.descripcion.es, seccion.descripcion.en)}
              </p>
              <Link href={seccion.href} onClick={cerrar} className="group mt-auto inline-flex items-center gap-2 pt-6 text-[15px] text-reina">
                <span className="border-b border-panal pb-0.5 group-hover:border-nectar">
                  {seccion.href === "/trabajo" ? t(idioma, `Ver los ${total} proyectos`, `See all ${total} projects`) : t(idioma, "Ir a la página", "Go to page")}
                </span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden>arrow_forward</span>
              </Link>
            </div>

            {seccion.href === "/trabajo" ? (
              <ul className="grid grid-cols-3 gap-5">
                {casosMenu.map((c) => (
                  <li key={c.slug}>
                    <Link href={`/trabajo/${c.slug}`} onClick={cerrar} className="group block">
                      <span className="block overflow-hidden rounded-[14px] border border-panal bg-flor">
                        <Image src={c.src} alt="" width={480} height={300} className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                      </span>
                      <span className="mt-3 flex items-baseline justify-between gap-3">
                        <span className="font-[family-name:var(--font-prata)] text-lg text-reina">{c.nombre}</span>
                        <span className="size-1.5 rounded-full bg-nectar opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                      </span>
                      <span className="block text-sm text-sello">{t(idioma, c.nota.es, c.nota.en)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="grid grid-cols-2 gap-x-10 gap-y-1 self-start">
                {seccion.atajos.map((a) => (
                  <li key={a.href} className="border-b border-panal">
                    <Link href={enlaceDe(a)} onClick={cerrar} className="group flex items-center justify-between py-4 font-[family-name:var(--font-prata)] text-xl text-reina">
                      {t(idioma, a.nombre.es, a.nombre.en)}
                      <span className="material-symbols-outlined text-[18px] text-sello transition-transform group-hover:translate-x-1 group-hover:text-reina" aria-hidden>
                        {a.externo ? "arrow_outward" : "arrow_forward"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
      {seccion && <div className="pointer-events-none fixed inset-0 top-[72px] -z-10 hidden bg-tinta/10 md:block" aria-hidden />}

      {/* Celular: hoja con acordeones y casos en imagen */}
      {movil && (
        <div className="fixed inset-x-0 bottom-0 top-[72px] overflow-y-auto overscroll-contain bg-cera px-5 pb-10 pt-4 md:hidden">
          {secciones.map((s) => (
            <details key={s.href} className="group border-b border-panal" open={s.href === "/trabajo"}>
              <summary className="flex cursor-pointer list-none items-center justify-between py-5 font-[family-name:var(--font-prata)] text-2xl text-reina [&::-webkit-details-marker]:hidden">
                {t(idioma, s.nombre.es, s.nombre.en)}
                <span className="material-symbols-outlined text-sello transition-transform group-open:rotate-180" aria-hidden>expand_more</span>
              </summary>
              <Link href={s.href} onClick={cerrar} className="-mt-2 mb-3 inline-flex items-center gap-1.5 text-[15px] text-reina">
                {s.href === "/trabajo" ? t(idioma, `Ver los ${total} proyectos`, `See all ${total} projects`) : t(idioma, "Ir a la página", "Go to page")}
                <span className="material-symbols-outlined text-[17px]" aria-hidden>arrow_forward</span>
              </Link>
              {s.href === "/trabajo" ? (
                <ul className="flex snap-x gap-3 overflow-x-auto pb-5">
                  {casosMenu.map((c) => (
                    <li key={c.slug} className="w-[62%] shrink-0 snap-start">
                      <Link href={`/trabajo/${c.slug}`} onClick={cerrar}>
                        <Image src={c.src} alt="" width={320} height={200} className="aspect-[16/10] w-full rounded-xl border border-panal object-cover" />
                        <span className="mt-2 block text-[15px] text-reina">{c.nombre}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="pb-4">
                  {s.atajos.map((a) => (
                    <li key={a.href}>
                      <Link href={enlaceDe(a)} onClick={cerrar} className="block py-2 text-sello">{t(idioma, a.nombre.es, a.nombre.en)}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </details>
          ))}
          <Link href="/contacto" onClick={cerrar} className="mt-8 block rounded-full bg-reina py-3.5 text-center text-cera">
            {t(idioma, "Hablemos", "Let’s talk")}
          </Link>
        </div>
      )}
    </header>
  );
}

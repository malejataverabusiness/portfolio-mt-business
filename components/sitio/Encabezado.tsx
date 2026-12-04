import Image from "next/image";
import { Enlace as Link } from "@/components/sitio/Enlace";
import { sitio } from "@/content/sitio";
import { t, type Idioma } from "@/lib/idioma";
import { Boton } from "./Boton";
import { SelectorIdioma } from "./SelectorIdioma";

export function Encabezado({ idioma }: { idioma: Idioma }) {
  return (
    <header className="sticky top-0 z-30 border-b border-panal bg-petalo/85 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
        <Link href="/" aria-label={t(idioma, "mtb labs, inicio", "mtb labs, home")} className="shrink-0">
          <span className="logo-holo">
            <Image src="/marca/palabra-tinta.svg" alt="mtb labs" width={118} height={42} priority />
          </span>
        </Link>
        <nav aria-label={t(idioma, "Principal", "Main")} className="hidden md:block">
          <ul className="flex gap-8 text-[15px] text-reina">
            {sitio.menu.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="border-b border-transparent pb-1 transition-colors hover:border-nectar"
                >
                  {t(idioma, item.nombre, item.en)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <SelectorIdioma />
          </div>
          <div className="md:hidden">
            <SelectorIdioma compacto />
          </div>
          <div className="hidden sm:block">
            <Boton href="/contacto">{t(idioma, "Hablemos", "Let’s talk")}</Boton>
          </div>
          {/* Menú en celular */}
          <details className="group relative md:hidden">
            <summary
              className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-panal bg-cera text-reina [&::-webkit-details-marker]:hidden"
              aria-label={t(idioma, "Abrir menú", "Open menu")}
            >
              <span className="group-open:hidden" aria-hidden>
                <span className="material-symbols-outlined">menu</span>
              </span>
              <span className="hidden group-open:block" aria-hidden>
                <span className="material-symbols-outlined">close</span>
              </span>
            </summary>
            <nav
              aria-label={t(idioma, "Menú", "Menu")}
              className="absolute right-0 top-14 w-56 rounded-2xl border border-panal bg-cera p-2 shadow-[0_24px_40px_-24px_rgba(90,58,69,.45)]"
            >
              <ul className="grid">
                {sitio.menu.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block rounded-xl px-4 py-3 text-reina hover:bg-flor">
                      {t(idioma, item.nombre, item.en)}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/contacto" className="mt-1 block rounded-xl bg-reina px-4 py-3 text-center text-cera">
                    {t(idioma, "Hablemos", "Let’s talk")}
                  </Link>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

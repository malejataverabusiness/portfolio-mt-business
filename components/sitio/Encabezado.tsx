import Image from "next/image";
import Link from "next/link";
import { sitio } from "@/content/sitio";
import { Boton } from "./Boton";

export function Encabezado() {
  return (
    <header className="sticky top-0 z-30 border-b border-panal bg-petalo/85 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
        <Link href="/" aria-label="mtb labs, inicio" className="shrink-0">
          <span className="logo-holo">
            <Image src="/marca/palabra-tinta.svg" alt="mtb labs" width={118} height={42} priority />
          </span>
        </Link>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-8 text-[15px] text-reina">
            {sitio.menu.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="border-b border-transparent pb-1 transition-colors hover:border-nectar"
                >
                  {item.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Boton href="/contacto">Hablemos</Boton>
          </div>
          {/* Menú en celular */}
          <details className="group relative md:hidden">
            <summary
              className="grid size-11 cursor-pointer list-none place-items-center rounded-full border border-panal bg-cera text-reina [&::-webkit-details-marker]:hidden"
              aria-label="Abrir menú"
            >
              <span className="group-open:hidden" aria-hidden>
                <span className="material-symbols-outlined">menu</span>
              </span>
              <span className="hidden group-open:block" aria-hidden>
                <span className="material-symbols-outlined">close</span>
              </span>
            </summary>
            <nav
              aria-label="Menú"
              className="absolute right-0 top-14 w-56 rounded-2xl border border-panal bg-cera p-2 shadow-[0_24px_40px_-24px_rgba(90,58,69,.45)]"
            >
              <ul className="grid">
                {sitio.menu.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block rounded-xl px-4 py-3 text-reina hover:bg-flor">
                      {item.nombre}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/contacto" className="mt-1 block rounded-xl bg-reina px-4 py-3 text-center text-cera">
                    Hablemos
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

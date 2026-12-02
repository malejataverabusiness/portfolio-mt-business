import Image from "next/image";
import Link from "next/link";
import { sitio } from "@/content/sitio";
import { Boton } from "./Boton";

export function Encabezado() {
  return (
    <header className="sticky top-0 z-20 border-b border-panal bg-petalo/85 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-4 md:px-8">
        <Link href="/" aria-label="mtb labs, inicio" className="shrink-0">
          <Image src="/marca/palabra-tinta.svg" alt="mtb labs" width={120} height={43} priority />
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
        <Boton href="/contacto" className="hidden sm:inline-flex">
          Hablemos
        </Boton>
      </div>
    </header>
  );
}

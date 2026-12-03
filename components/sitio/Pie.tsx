import Image from "next/image";
import Link from "next/link";
import { sitio } from "@/content/sitio";
import { HoraMedellin } from "./HoraMedellin";

export function Pie() {
  return (
    <footer className="border-t border-panal">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div className="grid content-start gap-4">
          <Image src="/marca/palabra-tinta.svg" alt="mtb labs" width={104} height={37} />
          <p className="max-w-xs text-sm leading-relaxed text-sello">
            {sitio.nombre}. Design Engineer en {sitio.ciudad}.
          </p>
          <p className="text-sm text-sello">
            Aquí son las <HoraMedellin /> ({sitio.zona})
          </p>
        </div>
        <nav aria-label="Pie">
          <p className="etiqueta">Sitio</p>
          <ul className="mt-4 grid gap-2 text-reina">
            {sitio.menu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="hover:text-jalea">
                  {m.nombre}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/laboratorio" className="hover:text-jalea">
                Laboratorio
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="etiqueta">Redes</p>
          <ul className="mt-4 grid gap-2 text-reina">
            {sitio.redes.map((r) => (
              <li key={r.nombre}>
                <a href={r.url} className="hover:text-jalea" target="_blank" rel="noreferrer">
                  {r.nombre}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-panal">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-4 py-6 text-xs text-sello md:px-8">
          <p>© {new Date().getFullYear()} mtb labs · Diseñado y programado por {sitio.nombre}</p>
          <Link href="/privacidad" className="hover:text-jalea">
            Privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}

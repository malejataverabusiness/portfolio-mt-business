import Image from "next/image";
import { Enlace as Link } from "@/components/sitio/Enlace";
import { sitio } from "@/content/sitio";
import { t, type Idioma } from "@/lib/idioma";
import { HoraMedellin } from "./HoraMedellin";

export function Pie({ idioma }: { idioma: Idioma }) {
  return (
    <footer className="border-t border-panal">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div className="grid content-start gap-4">
          <Image src="/marca/palabra-tinta.svg" alt="mtb labs" width={104} height={37} />
          <p className="max-w-xs text-sm leading-relaxed text-sello">
            {sitio.nombre}. Design Engineer {t(idioma, "en", "in")} {sitio.ciudad}.
          </p>
          <p className="text-sm text-sello">
            {t(idioma, "Aquí son las", "It’s")} <HoraMedellin /> {t(idioma, "", "here")} ({sitio.zona})
          </p>
        </div>
        <nav aria-label={t(idioma, "Pie", "Footer")}>
          <p className="etiqueta">{t(idioma, "Sitio", "Site")}</p>
          <ul className="mt-4 grid gap-2 text-reina">
            {sitio.menu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="hover:text-jalea">
                  {t(idioma, m.nombre, m.en)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/laboratorio" className="hover:text-jalea">
                {t(idioma, "Laboratorio", "Lab")}
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <p className="etiqueta">{t(idioma, "Redes", "Social")}</p>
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
          <p>© {new Date().getFullYear()} mtb labs · {t(idioma, "Diseñado y programado por", "Designed and built by")} {sitio.nombre}</p>
          <Link href="/privacidad" className="hover:text-jalea">
            {t(idioma, "Privacidad", "Privacy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}

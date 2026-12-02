import { sitio } from "@/content/sitio";

export function Pie() {
  return (
    <footer className="border-t border-panal">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-sello md:flex-row md:items-center md:justify-between md:px-8">
        <p>
          {sitio.nombre} · {sitio.ciudad}
        </p>
        <ul className="flex gap-6">
          {sitio.redes.map((r) => (
            <li key={r.nombre}>
              <a href={r.url} className="hover:text-reina" target="_blank" rel="noreferrer">
                {r.nombre}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

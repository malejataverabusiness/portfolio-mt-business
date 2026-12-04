import { perfilDe } from "@/content/perfil";
import type { Idioma } from "@/lib/idioma";

// Línea de tiempo completa (Sobre mí y CV).
export function TrayectoriaCompleta({ compacta = false, idioma = "es" }: { compacta?: boolean; idioma?: Idioma }) {
  const { experiencia } = perfilDe(idioma);
  return (
    <ol className="relative grid gap-10 border-l border-panal pl-7">
      {experiencia.map((c, i) => (
        <li key={c.empresa} className="relative">
          <span
            aria-hidden
            className={`absolute -left-[35px] top-1.5 size-[13px] rounded-full border ${
              i === 0 ? "border-reina bg-nectar" : "border-panal bg-petalo"
            }`}
          />
          <p className="etiqueta !text-[11px]">{c.periodo}</p>
          <h3 className={`mt-1 ${compacta ? "text-xl" : "text-2xl"}`}>{c.empresa}</h3>
          <p className="mt-1 text-reina">{c.rol}</p>
          <ul className="mt-3 grid max-w-3xl gap-1.5 text-[15px] leading-relaxed">
            {(compacta ? c.logros.slice(0, 2) : c.logros).map((l) => (
              <li key={l} className="pl-4 [text-indent:-1rem] before:mr-2 before:text-nectar before:content-['·']">
                {l}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

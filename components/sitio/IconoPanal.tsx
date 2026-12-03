import clsx from "clsx";

type Props = {
  icono: string; // nombre de Material Symbols
  fondo?: "positivo" | "negativo";
  className?: string;
};

// Ícono de marca: Material Symbols centrado en un hexágono de esquinas suaves,
// con un punto Néctar como detalle integrado.
export function IconoPanal({ icono, fondo = "positivo", className }: Props) {
  const relleno = fondo === "positivo" ? "var(--flor)" : "var(--reina)";
  const color = fondo === "positivo" ? "var(--reina)" : "var(--cera)";
  return (
    <span className={clsx("relative inline-grid size-14 place-items-center", className)} aria-hidden>
      <svg viewBox="0 0 56 56" className="absolute inset-0 size-full">
        <path
          d="M24.5 3.6a7 7 0 0 1 7 0l15.6 9a7 7 0 0 1 3.5 6.06v18.68a7 7 0 0 1-3.5 6.06l-15.6 9a7 7 0 0 1-7 0l-15.6-9a7 7 0 0 1-3.5-6.06V18.66a7 7 0 0 1 3.5-6.06z"
          fill={relleno}
          stroke="var(--panal)"
          strokeWidth="1"
        />
        <circle cx="43" cy="14.5" r="2.4" fill="var(--nectar)" />
      </svg>
      <span
        className="material-symbols-outlined relative"
        style={{ color, fontSize: 24, fontVariationSettings: "'wght' 300, 'opsz' 24" }}
      >
        {icono}
      </span>
    </span>
  );
}

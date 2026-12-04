import { Enlace as Link } from "@/components/sitio/Enlace";
import clsx from "clsx";

type Props = {
  href: string;
  children: React.ReactNode;
  variante?: "primario" | "secundario";
  className?: string;
};

// Botón de marca: malva profundo (Reina). El rosa Néctar solo aparece como detalle en hover.
export function Boton({ href, children, variante = "primario", className }: Props) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-normal transition",
        "shadow-[inset_0_-1px_0_0_transparent] hover:shadow-[inset_0_-1px_0_0_var(--nectar)]",
        variante === "primario"
          ? "bg-reina text-cera hover:bg-jalea"
          : "border border-panal bg-cera text-reina hover:border-nectar",
        className,
      )}
    >
      {children}
    </Link>
  );
}

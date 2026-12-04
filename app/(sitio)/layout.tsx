import { Encabezado } from "@/components/sitio/Encabezado";
import { Movimiento } from "@/components/sitio/Movimiento";
import { Pie } from "@/components/sitio/Pie";

// Sitio 2027: marca Rosa empolvado, Prata / Italiana / Jost.
export default function SitioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="sitio flex min-h-dvh w-full flex-col">
      <Encabezado />
      <main className="flex-1">{children}</main>
      <Pie />
      <Movimiento />
    </div>
  );
}

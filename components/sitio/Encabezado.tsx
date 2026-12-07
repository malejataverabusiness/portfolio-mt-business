import { conPortada } from "@/content/trabajo";
import { MenuVitrina } from "./menu/MenuVitrina";

// Encabezado del sitio: menú "Vitrina" (aprobado por María el 2026-12-06).
export function Encabezado() {
  return <MenuVitrina total={conPortada.length} />;
}

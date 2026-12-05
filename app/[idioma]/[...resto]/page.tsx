import { notFound } from "next/navigation";

// Cualquier ruta que no exista dentro del sitio muestra la 404 de marca.
export default function Resto() {
  notFound();
}

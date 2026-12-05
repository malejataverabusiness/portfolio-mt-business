import type { MetadataRoute } from "next";
import { trabajo } from "@/content/trabajo";
import { productos } from "@/content/tiendapp";
import { ruta, sitioUrl } from "@/lib/idioma";

// Cada página aparece en español (raíz) y en inglés (/en), con sus alternos hreflang.
export default function sitemap(): MetadataRoute.Sitemap {
  const ahora = new Date();
  const paginas: { camino: string; prioridad: number; frecuencia: "weekly" | "monthly" | "yearly" }[] = [
    { camino: "/", prioridad: 1, frecuencia: "weekly" },
    ...["/trabajo", "/sobre-mi", "/cv", "/contacto"].map((camino) => ({ camino, prioridad: 0.8, frecuencia: "weekly" as const })),
    { camino: "/laboratorio", prioridad: 0.5, frecuencia: "monthly" },
    { camino: "/privacidad", prioridad: 0.2, frecuencia: "yearly" },
    // Arala aún no tiene página propia publicada: queda fuera hasta que tenga material.
    ...trabajo.filter((p) => !p.pendiente).map((p) => ({ camino: p.href, prioridad: p.caso ? 0.8 : 0.6, frecuencia: "monthly" as const })),
    ...productos.map((p) => ({ camino: `/trabajo/tiendapp/${p.slug}`, prioridad: 0.6, frecuencia: "monthly" as const })),
  ];

  return paginas.flatMap(({ camino, prioridad, frecuencia }) => {
    const es = `${sitioUrl}${camino === "/" ? "" : camino}`;
    const en = `${sitioUrl}${ruta("en", camino)}`;
    const alternates = { languages: { es, en, "x-default": es } };
    return [
      { url: es, lastModified: ahora, changeFrequency: frecuencia, priority: prioridad, alternates },
      { url: en, lastModified: ahora, changeFrequency: frecuencia, priority: Math.max(0.1, prioridad - 0.1), alternates },
    ];
  });
}

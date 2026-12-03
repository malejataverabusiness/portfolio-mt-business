import { MetadataRoute } from "next";
import { trabajo } from "@/content/trabajo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mtblabs.co";

  const principales = ["", "/trabajo", "/sobre-mi", "/cv", "/contacto", "/laboratorio", "/privacidad"].map((ruta) => ({
    url: `${baseUrl}${ruta}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: ruta === "" ? 1.0 : 0.8,
  }));

  const tiendapp = ["sitio-web", "e-commerce", "pim", "reportes-bi", "super-app-vendedor"].map((s) => ({
    url: `${baseUrl}/trabajo/tiendapp/${s}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const proyectos = trabajo.map((p) => ({
    url: `${baseUrl}${p.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p.caso ? 0.8 : 0.6,
  }));

  return [...principales, ...proyectos, ...tiendapp];
}

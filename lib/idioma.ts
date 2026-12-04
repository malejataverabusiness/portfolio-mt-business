import type { Metadata } from "next";

// Idiomas del sitio. Español vive en la raíz (mtblabs.co/...), inglés en /en/...
export const idiomas = ["es", "en"] as const;
export type Idioma = (typeof idiomas)[number];

// Dominio final: mtblabs.co redirige a www, así que canonical, sitemap y hreflang usan www.
export const sitioUrl = "https://www.mtblabs.co";

export function esIdioma(x: string | undefined): x is Idioma {
  return x === "es" || x === "en";
}

// Elige el texto según el idioma: t(idioma, "Hola", "Hello").
export function t<T>(idioma: Idioma, es: T, en: T): T {
  return idioma === "en" ? en : es;
}

// Ruta interna en el idioma pedido. Deja intactos enlaces externos, anclas y archivos.
export function ruta(idioma: Idioma, href: string): string {
  if (idioma !== "en" || !href.startsWith("/") || href.startsWith("//")) return href;
  if (/^\/(descargas|sitio|marca|images|santuario|tiendapp|cotizar)(\/|$)/.test(href) || /\.[a-z0-9]{2,5}($|[?#])/i.test(href)) return href;
  if (href === "/en" || href.startsWith("/en/")) return href;
  return href === "/" ? "/en" : `/en${href}`;
}

// Quita el prefijo de idioma: "/en/trabajo" → "/trabajo".
export function sinIdioma(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}

// Idioma de una ruta pública.
export function idiomaDeRuta(pathname: string): Idioma {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
}

// Canonical y hreflang para una página. `camino` es la ruta en español, p. ej. "/trabajo".
export function alternos(idioma: Idioma, camino: string): Metadata["alternates"] {
  const es = camino === "" ? "/" : camino;
  const en = ruta("en", es);
  return {
    canonical: idioma === "en" ? en : es,
    languages: { es, en, "x-default": es },
  };
}

// Metadatos de una página en su idioma, con canonical, hreflang y Open Graph coherentes.
export function meta(
  idioma: Idioma,
  camino: string,
  datos: { title?: string; description: string; imagen?: { url: string; alt: string } },
): Metadata {
  const url = idioma === "en" ? ruta("en", camino || "/") : camino || "/";
  return {
    ...(datos.title ? { title: datos.title } : {}),
    description: datos.description,
    alternates: alternos(idioma, camino),
    openGraph: {
      ...(datos.title ? { title: datos.title } : {}),
      description: datos.description,
      url,
      locale: idioma === "en" ? "en_US" : "es_CO",
      alternateLocale: idioma === "en" ? ["es_CO"] : ["en_US"],
      // Sin imagen propia, la tarjeta general del sitio (1200 × 630).
      images: [datos.imagen ?? { url: "/sitio/og.jpg", width: 1200, height: 630, alt: "María Alejandra Tavera · Design Engineer · mtb labs" }],
    },
  };
}

// Aplica la traducción en inglés a una lista, elemento por elemento y en el mismo orden.
// Así los datos (imágenes, medidas, enlaces) viven una sola vez y el inglés solo trae textos.
export function mezclar<T extends object>(idioma: Idioma, base: readonly T[], en: readonly Partial<T>[]): T[] {
  if (idioma !== "en") return [...base];
  return base.map((x, i) => ({ ...x, ...en[i] }));
}

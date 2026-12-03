// Las imágenes de Behance ya vienen redimensionadas desde su CDN: se cargan directo,
// sin pasar por el optimizador de Vercel (que fallaba con algunas).
export function directo(src?: string) {
  return Boolean(src?.includes("behance.net"));
}

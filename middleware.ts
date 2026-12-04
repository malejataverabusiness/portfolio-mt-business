// =============================================================================
// mtb labs: middleware
// =============================================================================
// 1. /cotizar/admin/*: sesión de Supabase (sin cambios).
// 2. Sitio: español en la raíz, inglés en /en. A quien llega por primera vez con
//    el navegador en inglés (o desde un país de habla inglesa sin preferencia por
//    el español) se le envía a /en. La elección del selector se guarda en la
//    cookie "idioma" y siempre manda. Los buscadores nunca se redirigen.

import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/quote/supabase/middleware";

const HISPANOS = new Set([
  "CO", "MX", "ES", "AR", "CL", "PE", "VE", "EC", "GT", "CU", "BO", "DO", "HN", "PY", "SV", "NI", "CR", "PA", "UY", "PR", "GQ",
]);
const ANGLOS = new Set([
  "US", "GB", "CA", "AU", "NZ", "IE", "ZA", "SG", "IN", "PH", "NG", "KE", "GH", "JM", "TT", "BS", "BB", "BZ", "MT", "GY",
]);
const BOTS = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora|whatsapp|telegram|slack|discord|linkedin|lighthouse|pagespeed|headless|preview|translate/i;

type Idioma = "es" | "en";

function preferencias(cabecera: string | null): string[] {
  if (!cabecera) return [];
  return cabecera
    .split(",")
    .map((parte) => {
      const [etiqueta, ...resto] = parte.trim().split(";");
      const q = resto.find((r) => r.trim().startsWith("q="));
      return { idioma: etiqueta.toLowerCase().slice(0, 2), q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .filter((x) => x.idioma && x.idioma !== "*" && x.q > 0)
    .sort((a, b) => b.q - a.q)
    .map((x) => x.idioma);
}

export function detectarIdioma(acceptLanguage: string | null, pais: string | null): Idioma {
  const prefs = preferencias(acceptLanguage);
  const hispano = pais ? HISPANOS.has(pais) : false;
  // En un país hispano, si el navegador acepta español en cualquier posición, español.
  if (hispano && prefs.includes("es")) return "es";
  for (const p of prefs) {
    if (p === "es") return "es";
    if (p === "en") return "en";
  }
  if (pais && ANGLOS.has(pais)) return "en";
  if (hispano || (!pais && prefs.length === 0)) return "es";
  // Otros idiomas (francés, portugués, alemán…): inglés, que el navegador puede traducir.
  return "en";
}

function esArchivo(pathname: string) {
  return /\.[a-z0-9]{2,5}$/i.test(pathname);
}

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname.startsWith("/cotizar/admin")) return await updateSession(request);
  if (pathname.startsWith("/cotizar") || esArchivo(pathname)) return NextResponse.next();

  // /es/... no se usa: el español vive en la raíz.
  if (pathname === "/es" || pathname.startsWith("/es/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  // Enlaces viejos con ?lang=en
  if (request.nextUrl.searchParams.get("lang") === "en") {
    const url = request.nextUrl.clone();
    url.searchParams.delete("lang");
    url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  // Ruta en español: ¿hay que llevar a esta persona a la versión en inglés?
  const elegido = request.cookies.get("idioma")?.value;
  const esBot = BOTS.test(request.headers.get("user-agent") ?? "");
  const idioma: Idioma =
    elegido === "es" || elegido === "en"
      ? elegido
      : esBot
        ? "es"
        : detectarIdioma(request.headers.get("accept-language"), request.headers.get("x-vercel-ip-country"));

  if (idioma === "en") {
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
    url.search = search;
    const res = NextResponse.redirect(url, 307);
    res.headers.set("Cache-Control", "private, no-store");
    res.headers.set("Vary", "Accept-Language, Cookie");
    return res;
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/es" : `/es${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/|api/|favicon|icon|apple-icon|sitemap|robots|llms|opengraph|.*\\.[a-zA-Z0-9]{2,5}$).*)"],
};

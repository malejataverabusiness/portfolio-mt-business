import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Documento } from "@/components/raiz/Documento";
import { Encabezado } from "@/components/sitio/Encabezado";
import { MenuPrueba } from "@/components/sitio/menu/MenuPrueba";
import { conPortada } from "@/content/trabajo";
import { Movimiento } from "@/components/sitio/Movimiento";
import { Pie } from "@/components/sitio/Pie";
import { esIdioma, idiomas, sitioUrl, t, type Idioma } from "@/lib/idioma";
import { sitio } from "@/content/sitio";

export function generateStaticParams() {
  return idiomas.map((idioma) => ({ idioma }));
}
export const dynamicParams = false;

type Props = { children: React.ReactNode; params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: { params: Promise<{ idioma: string }> }): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  const titulo = t(idioma, "María Alejandra Tavera · Design Engineer en Medellín", "María Alejandra Tavera · Design Engineer in Medellín, Colombia");
  const descripcion = t(
    idioma,
    "Design Engineer en Medellín: diseño de producto UX/UI, frontend y contenido de marca desde 2012. Investigo, diseño la interfaz y la construyo en código.",
    "Design Engineer in Medellín, Colombia: UX/UI product design, frontend development and brand content since 2012. I research, design the interface and build it in code.",
  );
  return {
    metadataBase: new URL(sitioUrl),
    title: { default: `${titulo} · mtb labs`, template: "%s · mtb labs" },
    description: descripcion,
    applicationName: "mtb labs",
    authors: [{ name: sitio.nombre, url: sitioUrl }],
    creator: sitio.nombre,
    alternates: { canonical: t(idioma, "/", "/en"), languages: { es: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      type: "website",
      siteName: "mtb labs · María Alejandra Tavera",
      locale: t(idioma, "es_CO", "en_US"),
      alternateLocale: [t(idioma, "en_US", "es_CO")],
      url: t(idioma, "/", "/en"),
      title: titulo,
      description: descripcion,
      images: [{ url: "/sitio/og.jpg", width: 1200, height: 630, alt: titulo }],
    },
    twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: ["/sitio/og.jpg"] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  };
}

export default async function SitioLayout({ children, params }: Props) {
  const { idioma } = await params;
  if (!esIdioma(idioma)) notFound();

  const persona = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${sitioUrl}/#persona`,
    name: sitio.nombre,
    alternateName: ["María Tavera", "Maria Tavera", "mtb labs"],
    jobTitle: "Design Engineer",
    description: t(
      idioma,
      "Design Engineer en Medellín, Colombia. Diseño de producto UX/UI, frontend y contenido de marca desde 2012.",
      "Design Engineer in Medellín, Colombia. UX/UI product design, frontend development and brand content since 2012.",
    ),
    url: sitioUrl,
    image: `${sitioUrl}/sitio/maria-avatar.webp`,
    address: { "@type": "PostalAddress", addressLocality: "Medellín", addressCountry: "CO" },
    knowsLanguage: ["es", "en"],
    knowsAbout: ["UX/UI design", "Product design", "Design systems", "Frontend development", "React", "Next.js", "TypeScript", "WordPress", "Brand identity", "Digital marketing"],
    sameAs: sitio.redes.map((r) => r.url),
  };
  const web = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${sitioUrl}/#web`,
    url: sitioUrl,
    name: "mtb labs",
    inLanguage: ["es", "en"],
    publisher: { "@id": `${sitioUrl}/#persona` },
  };

  return (
    <Documento lang={idioma} esquemas={[persona, web]}>
      <div className="sitio flex min-h-dvh w-full flex-col">
        <MenuPrueba actual={<Encabezado idioma={idioma} />} total={conPortada.length} />
        <main className="flex-1">{children}</main>
        <Pie idioma={idioma} />
        <Movimiento />
      </div>
    </Documento>
  );
}

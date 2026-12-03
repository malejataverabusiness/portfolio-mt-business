import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Cotizador",
    template: "%s | Cotizador mtb labs",
  },
  description:
    "Arma una estimación inicial para tu proyecto de diseño web, UX/UI o frontend con María Alejandra Tavera.",
  alternates: { canonical: "/cotizar" },
  robots: { index: true, follow: true },
};

// El cotizador no aparece en el menú; se llega desde Contacto. Usa la marca 2027 vía .cotizador.
export default function CotizarLayout({ children }: { children: React.ReactNode }) {
  return <div className="cotizador relative flex min-h-screen w-full flex-col">{children}</div>;
}

import { Inter, Prata, Italiana, Jost } from "next/font/google";
import Script from "next/script";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Tipografías de marca 2027
const prata = Prata({ variable: "--font-prata", weight: "400", subsets: ["latin"], display: "swap" });
const italiana = Italiana({ variable: "--font-italiana", weight: "400", subsets: ["latin"], display: "swap" });
const jost = Jost({ variable: "--font-jost", weight: ["300", "400", "500"], subsets: ["latin"], display: "swap" });

// <html> y <body> compartidos por el sitio (/ y /en) y el cotizador: fuentes, íconos y analítica.
export function Documento({
  lang,
  children,
  esquemas = [],
}: {
  lang: string;
  children: React.ReactNode;
  esquemas?: object[];
}) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
        {esquemas.map((e, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(e) }} />
        ))}
      </head>
      <body className={`${inter.variable} ${prata.variable} ${italiana.variable} ${jost.variable} font-sans`} suppressHydrationWarning>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-XVXD65J4D0" strategy="lazyOnload" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XVXD65J4D0');
          `}
        </Script>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-NGSLWJ7P');
          `}
        </Script>
        <Script src="https://t.contentsquare.net/uxa/8881a037ab792.js" strategy="lazyOnload" />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NGSLWJ7P"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {children}
      </body>
    </html>
  );
}

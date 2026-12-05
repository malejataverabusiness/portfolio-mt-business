import type { Metadata } from "next";
import { Enlace as Link } from "@/components/sitio/Enlace";
import { CasoCabecera, Figura, Pendiente, Seccion, SiguienteCaso } from "@/components/sitio/Caso";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { productosDe, tiendappDe } from "@/content/tiendapp";
import { esIdioma, meta, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/trabajo/tiendapp", {
    title: "TiendApp",
    description: t(
      idioma,
      "Caso de estudio: plataforma omnicanal de automatización comercial. Sitio web y productos digitales liderados por María Alejandra Tavera como Lead Design Engineer.",
      "Case study: an omnichannel sales automation platform. Website and digital products led by María Alejandra Tavera as Lead Design Engineer.",
    ),
    imagen: { url: "/sitio/caso-tiendapp.png", alt: "TiendApp" },
  });
}

export default async function TiendApp({ params }: Props) {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  const tiendapp = tiendappDe(idioma);
  const productos = productosDe(idioma);
  return (
    <article>
      <CasoCabecera
        ruta={[
          { nombre: t(idioma, "Inicio", "Home"), href: "/" },
          { nombre: t(idioma, "Trabajo", "Work"), href: "/trabajo" },
          { nombre: "TiendApp", href: "/trabajo/tiendapp" },
        ]}
        etiqueta={t(idioma, "Caso 02 · Producto SaaS", "Case 02 · SaaS product")}
        titulo={tiendapp.nombre}
        lema={tiendapp.lema}
        intro={tiendapp.intro}
        datos={tiendapp.datos}
        enlace={{ href: tiendapp.enlace, texto: t(idioma, "Ver tiendapp.co", "Visit tiendapp.co") }}
        idioma={idioma}
      />

      <div className="mx-auto mt-14 w-full max-w-6xl px-4 md:px-8">
        <Figura src="/sitio/caso-tiendapp.png" alt={t(idioma, "Inicio del sitio web de TiendApp con la Super App Vendedor", "TiendApp website home page with the Sales Rep Super App")} ancho={1024} alto={557} prioridad />
      </div>

      <Seccion etiqueta={t(idioma, "Qué hice", "What I did")} titulo={t(idioma, "Diseño y código para toda la plataforma", "Design and code for the whole platform")} enfasis={t(idioma, "toda la plataforma", "the whole platform")}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tiendapp.responsabilidades.map((r) => (
            <li key={r.icono} className="rounded-[20px] border border-panal bg-cera p-6">
              <IconoPanal icono={r.icono} />
              <h3 className="mt-4 text-xl">{r.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{r.texto}</p>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Los productos", "The products")} titulo={t(idioma, "Cinco piezas, un sistema", "Five pieces, one system")} enfasis={t(idioma, "un sistema", "one system")}>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {productos.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/trabajo/tiendapp/${p.slug}`}
                className="group flex h-full flex-col gap-3 rounded-[20px] border border-panal bg-cera p-6 transition-colors hover:border-nectar"
              >
                <IconoPanal icono={p.icono} />
                <p className="etiqueta !text-[11px]">{p.lema}</p>
                <h3 className="text-2xl group-hover:text-jalea">{p.nombre}</h3>
                <p className="text-[15px] leading-relaxed">{p.resumen}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm text-reina">
                  {t(idioma, "Ver producto", "See product")}
                  <span className="material-symbols-outlined text-[18px]" aria-hidden>arrow_forward</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Resultado", "Outcome")} titulo={t(idioma, "Lo que cambió", "What changed")} enfasis={t(idioma, "cambió", "changed")}>
        <div className="max-w-3xl">
          <Pendiente>resultados de tu trabajo en TiendApp que se puedan contar (tamaño del equipo, productos lanzados, mejoras medidas). Quité las cifras de ventas del sitio anterior porque son de la empresa, no de tu trabajo.</Pendiente>
        </div>
      </Seccion>

      <SiguienteCaso href="/trabajo/petite-driver" nombre="Petite Driver" idioma={idioma} />
    </article>
  );
}

import type { Metadata } from "next";
import { Enlace as Link } from "@/components/sitio/Enlace";
import { notFound } from "next/navigation";
import { Boton } from "@/components/sitio/Boton";
import { contenedor } from "@/components/sitio/Caso";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { productos, productosDe } from "@/content/tiendapp";
import { esIdioma, meta, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ producto: string; idioma: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return productos.map((p) => ({ producto: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { producto, idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  const p = productosDe(idioma).find((x) => x.slug === producto);
  if (!p) return {};
  return meta(idioma, `/trabajo/tiendapp/${p.slug}`, { title: `${p.nombre} · TiendApp`, description: p.resumen });
}

export default async function ProductoTiendApp({ params }: Props) {
  const { producto, idioma: id } = await params;
  const idioma: Idioma = esIdioma(id) ? id : "es";
  const productos = productosDe(idioma);
  const i = productos.findIndex((x) => x.slug === producto);
  if (i < 0) notFound();
  const p = productos[i];
  const siguiente = productos[(i + 1) % productos.length];

  return (
    <article className={`${contenedor} pb-24 pt-10 md:pt-14`}>
      <nav aria-label={t(idioma, "Ruta", "Breadcrumb")} className="text-sm text-sello">
        <Link href="/trabajo" className="hover:text-reina">{t(idioma, "Trabajo", "Work")}</Link>
        <span aria-hidden> / </span>
        <Link href="/trabajo/tiendapp" className="hover:text-reina">TiendApp</Link>
      </nav>

      <header className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
        <div>
          <p className="etiqueta">TiendApp · {p.lema}</p>
          <h1 className="mt-4 text-[40px] leading-[1.08] md:text-6xl">{p.nombre}</h1>
        </div>
        <p className="text-lg leading-relaxed">{p.resumen}</p>
      </header>

      <div className="mt-12 grid place-items-center overflow-hidden rounded-[24px] border border-panal bg-cera p-6 md:p-10">
        {/* eslint-disable-next-line @next/next/no-img-element -- ilustraciones SVG servidas por tiendapp.co */}
        <img src={p.imagen.src} alt={p.imagen.alt} className="max-h-[520px] w-auto max-w-full" />
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.3fr_.7fr]">
        <div>
          <h2 className="text-3xl">{t(idioma, "El producto", "The product")}</h2>
          <p className="mt-5 text-lg leading-relaxed">{p.descripcion}</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {p.funciones.map((f) => (
              <li key={f.icono} className="rounded-[20px] border border-panal bg-cera p-6">
                <IconoPanal icono={f.icono} />
                <h3 className="mt-4 text-xl">{f.titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{f.texto}</p>
              </li>
            ))}
          </ul>
        </div>
        <aside className="grid content-start gap-8 self-start rounded-[20px] border border-panal bg-cera p-7 lg:sticky lg:top-24">
          <div>
            <p className="etiqueta">{t(idioma, "Mi rol", "My role")}</p>
            <p className="mt-2 text-reina">{p.rol}</p>
          </div>
          <div>
            <p className="etiqueta">{t(idioma, "Herramientas", "Tools")}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {p.herramientas.map((h) => (
                <li key={h} className="rounded-full border border-panal px-3 py-1 text-[13px] text-reina">{h}</li>
              ))}
            </ul>
          </div>
          <Boton href={p.enlace} variante="secundario">
            {t(idioma, "Ver en tiendapp.co", "See on tiendapp.co")}
            <span className="material-symbols-outlined text-[18px]" aria-hidden>arrow_outward</span>
          </Boton>
        </aside>
      </div>

      <footer className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-panal pt-8">
        <Link href="/trabajo/tiendapp" className="inline-flex items-center gap-2 text-reina hover:text-jalea">
          <span className="material-symbols-outlined text-[20px]" aria-hidden>arrow_back</span>
          {t(idioma, "Caso TiendApp", "TiendApp case study")}
        </Link>
        <Link href={`/trabajo/tiendapp/${siguiente.slug}`} className="group text-right">
          <span className="etiqueta block">{t(idioma, "Siguiente producto", "Next product")}</span>
          <span className="mt-1 block font-[family-name:var(--font-prata)] text-2xl text-reina group-hover:text-jalea">{siguiente.nombre}</span>
        </Link>
      </footer>
    </article>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { directo } from "@/components/sitio/directo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Boton } from "@/components/sitio/Boton";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { fichas, getFicha, tipos, trabajo } from "@/content/trabajo";

type Props = { params: Promise<{ slug: string }> };

// Casos completos que aún no tienen página propia.
const enPreparacion = ["arala", "honeycomb"];

export function generateStaticParams() {
  return [...fichas.map((f) => ({ slug: f.slug })), ...enPreparacion.map((slug) => ({ slug }))];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = trabajo.find((t) => t.slug === slug);
  if (!p) return {};
  return {
    title: p.nombre,
    description: `${p.resumen} Proyecto de María Alejandra Tavera.`,
    alternates: { canonical: `/trabajo/${slug}` },
    openGraph: { title: `${p.nombre} · mtb labs`, images: p.imagen ? [{ url: p.imagen, alt: p.nombre }] : [] },
  };
}

export default async function Ficha({ params }: Props) {
  const { slug } = await params;
  if (enPreparacion.includes(slug)) return <EnPreparacion slug={slug} />;

  const f = getFicha(slug);
  if (!f) notFound();

  const i = fichas.findIndex((x) => x.slug === slug);
  const siguiente = fichas[(i + 1) % fichas.length];
  const tipo = tipos.find((t) => t.id === f.tipo)?.nombre;

  return (
    <article className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10 md:px-8 md:pt-14">
      <nav aria-label="Ruta" className="text-sm text-sello">
        <Link href="/trabajo" className="hover:text-reina">
          Trabajo
        </Link>{" "}
        <span aria-hidden>/</span> {tipo}
      </nav>

      <header className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
        <div>
          <p className="etiqueta">{f.categoria}</p>
          <h1 className="mt-4 text-[40px] leading-[1.08] md:text-6xl">{f.nombre}</h1>
        </div>
        <p className="text-lg leading-relaxed">{f.resumen}</p>
      </header>

      {(f.galeria[0] || f.imagen) && (
        <div className="relative mt-12 aspect-[16/10] overflow-hidden rounded-[24px] border border-panal bg-flor">
          <Image
            src={f.galeria[0]?.src ?? f.imagen!}
            unoptimized={directo(f.galeria[0]?.src ?? f.imagen)}
            alt={f.galeria[0]?.alt ?? f.nombre}
            fill
            priority
            sizes="(min-width: 1152px) 1088px, 100vw"
            className="object-cover object-top"
          />
        </div>
      )}

      <div className="mt-14 grid gap-12 lg:grid-cols-[1.3fr_.7fr]">
        <div>
          <h2 className="text-3xl">El proyecto</h2>
          <p className="mt-5 text-lg leading-relaxed">{f.descripcion}</p>

          {f.claves.length > 0 && (
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {f.claves.map((c) => (
                <li key={c.title} className="rounded-[20px] border border-panal bg-cera p-6">
                  <IconoPanal icono={c.icon} />
                  <h3 className="mt-4 text-xl">{c.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed">{c.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="grid content-start gap-8 self-start rounded-[20px] border border-panal bg-cera p-7 lg:sticky lg:top-24">
          {f.anio && (
            <div>
              <p className="etiqueta">Año</p>
              <p className="mt-2 text-reina">{f.anio}</p>
            </div>
          )}
          {f.rol && (
            <div>
              <p className="etiqueta">Mi rol</p>
              <p className="mt-2 text-reina">{f.rol}</p>
            </div>
          )}
          {f.herramientas.length > 0 && (
            <div>
              <p className="etiqueta">Herramientas</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {f.herramientas.map((h) => (
                  <li key={h} className="rounded-full border border-panal px-3 py-1 text-[13px] text-reina">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {f.behance && (
            <Boton href={f.behance} variante="secundario">
              Ver en Behance
              <span className="material-symbols-outlined text-[18px]" aria-hidden>
                arrow_outward
              </span>
            </Boton>
          )}
        </aside>
      </div>

      {f.galeria.length > 0 && (
        <section className="mt-20">
          <h2 className="text-3xl">Galería</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {f.galeria.map((g) => (
              <li key={g.src} className={g.ancho >= 1300 ? "sm:col-span-2" : undefined}>
                <Image
                  src={g.src}
                  unoptimized
                  alt={g.alt}
                  width={g.ancho}
                  height={g.alto}
                  sizes={g.ancho >= 1300 ? "(min-width: 1152px) 1088px, 100vw" : "(min-width: 1152px) 540px, (min-width: 640px) 50vw, 100vw"}
                  className="h-auto w-full rounded-[20px] border border-panal bg-flor"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <footer className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-panal pt-8">
        <Link href="/trabajo" className="inline-flex items-center gap-2 text-reina hover:text-jalea">
          <span className="material-symbols-outlined text-[20px]" aria-hidden>
            arrow_back
          </span>
          Todo el trabajo
        </Link>
        <Link href={siguiente.href} className="group text-right">
          <span className="etiqueta block">Siguiente</span>
          <span className="mt-1 block font-[family-name:var(--font-prata)] text-2xl text-reina group-hover:text-jalea">
            {siguiente.nombre}
          </span>
        </Link>
      </footer>
    </article>
  );
}

function EnPreparacion({ slug }: { slug: string }) {
  const p = trabajo.find((t) => t.slug === slug)!;
  return (
    <section className="mx-auto grid w-full max-w-3xl justify-items-center gap-6 px-4 py-28 text-center md:px-8">
      <IconoPanal icono="hive" />
      <p className="etiqueta">{p.categoria}</p>
      <h1 className="text-5xl">{p.nombre}</h1>
      <p className="text-lg leading-relaxed">{p.resumen}</p>
      <p className="subtitulo">Este caso se está escribiendo</p>
      <Boton href="/trabajo" variante="secundario">
        Ver todo el trabajo
      </Boton>
    </section>
  );
}

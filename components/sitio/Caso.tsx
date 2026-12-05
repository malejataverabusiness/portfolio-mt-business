import Image from "next/image";
import { Enlace as Link } from "@/components/sitio/Enlace";
import { Boton } from "./Boton";
import { t, type Idioma } from "@/lib/idioma";

// Piezas compartidas por los casos completos (/trabajo/santuario, /trabajo/tiendapp, …).

export const contenedor = "mx-auto w-full max-w-6xl px-4 md:px-8";

type Dato = { etiqueta: string; valor: string };

export function CasoCabecera({
  ruta,
  etiqueta,
  titulo,
  lema,
  intro,
  datos,
  enlace,
  idioma = "es",
}: {
  ruta: { nombre: string; href: string }[];
  etiqueta: string;
  titulo: string;
  lema?: string;
  intro: string;
  datos: Dato[];
  enlace?: { href: string; texto: string };
  idioma?: Idioma;
}) {
  return (
    <header className={`${contenedor} pt-10 md:pt-14`}>
      <nav aria-label={t(idioma, "Ruta", "Breadcrumb")} className="text-sm text-sello">
        {ruta.map((r, i) => (
          <span key={r.href}>
            {i > 0 && <span aria-hidden> / </span>}
            <Link href={r.href} className="hover:text-reina">
              {r.nombre}
            </Link>
          </span>
        ))}
      </nav>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_.7fr] lg:items-end">
        <div>
          <p className="etiqueta">{etiqueta}</p>
          <h1 className="mt-4 text-[44px] leading-[1.05] md:text-7xl">{titulo}</h1>
          {lema && <p className="subtitulo mt-4">{lema}</p>}
          <p className="mt-6 max-w-2xl text-lg leading-relaxed md:text-xl">{intro}</p>
          {enlace && (
            <div className="mt-8">
              <Boton href={enlace.href}>
                {enlace.texto}
                <span className="material-symbols-outlined text-[18px]" aria-hidden>
                  arrow_outward
                </span>
              </Boton>
            </div>
          )}
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 rounded-[20px] border border-panal bg-cera p-6">
          {datos.map((d) => (
            <div key={d.etiqueta}>
              <dt className="etiqueta !text-[11px]">{d.etiqueta}</dt>
              <dd className="mt-1 text-[15px] text-reina">{d.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}

export function Seccion({
  id,
  etiqueta,
  titulo,
  enfasis,
  children,
  className = "",
}: {
  id?: string;
  etiqueta: string;
  titulo: string;
  enfasis?: string; // palabra del título que va en Jalea
  children: React.ReactNode;
  className?: string;
}) {
  const partes = enfasis ? titulo.split(enfasis) : [titulo];
  return (
    <section id={id} className={`${contenedor} scroll-mt-32 py-16 md:py-20 ${className}`}>
      <p className="etiqueta">{etiqueta}</p>
      <h2 className="mt-4 max-w-3xl text-[34px] leading-tight md:text-5xl">
        {partes[0]}
        {enfasis && <span className="enfasis">{enfasis}</span>}
        {partes[1]}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

// Nota visible solo en las vistas previas mientras falta material de María.
// En producción (mtblabs.co) no se muestra.
const enProduccion = (process.env.NEXT_PUBLIC_VERCEL_ENV ?? process.env.VERCEL_ENV) === "production";

export function Pendiente({ children }: { children: React.ReactNode }) {
  if (enProduccion) return null;
  return (
    <p className="flex gap-3 rounded-2xl border border-dashed border-jalea/50 bg-flor/50 px-5 py-4 text-[15px] text-reina">
      <span className="material-symbols-outlined text-[20px] text-jalea" aria-hidden>
        edit_note
      </span>
      <span>
        <b className="font-medium">Pendiente: </b>
        {children}
      </span>
    </p>
  );
}

export function Figura({
  src,
  alt,
  ancho,
  alto,
  pie,
  className = "",
  prioridad = false,
}: {
  src: string;
  alt: string;
  ancho: number;
  alto: number;
  pie?: string;
  className?: string;
  prioridad?: boolean;
}) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-[20px] border border-panal bg-flor">
        <Image src={src} alt={alt} width={ancho} height={alto} priority={prioridad} className="h-auto w-full" sizes="(min-width: 1152px) 1088px, 100vw" />
      </div>
      {pie && <figcaption className="mt-3 text-sm text-sello">{pie}</figcaption>}
    </figure>
  );
}

export function SiguienteCaso({ href, nombre, idioma = "es" }: { href: string; nombre: string; idioma?: Idioma }) {
  return (
    <div className={`${contenedor} pb-24`}>
      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-panal pt-8">
        <Link href="/trabajo" className="inline-flex items-center gap-2 text-reina hover:text-jalea">
          <span className="material-symbols-outlined text-[20px]" aria-hidden>
            arrow_back
          </span>
          {t(idioma, "Todo el trabajo", "All work")}
        </Link>
        <Link href={href} className="group text-right">
          <span className="etiqueta block">{t(idioma, "Siguiente caso", "Next case study")}</span>
          <span className="mt-1 block font-[family-name:var(--font-prata)] text-3xl text-reina group-hover:text-jalea">
            {nombre}
          </span>
        </Link>
      </div>
    </div>
  );
}

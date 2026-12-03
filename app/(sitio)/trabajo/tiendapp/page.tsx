import type { Metadata } from "next";
import Link from "next/link";
import { CasoCabecera, Figura, Pendiente, Seccion, SiguienteCaso } from "@/components/sitio/Caso";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { productos, tiendapp } from "@/content/tiendapp";

export const metadata: Metadata = {
  title: "TiendApp",
  description:
    "Caso de estudio: plataforma omnicanal de automatización comercial. Sitio web y productos digitales liderados por María Alejandra Tavera como Lead Design Engineer.",
  alternates: { canonical: "/trabajo/tiendapp" },
};

export default function TiendApp() {
  return (
    <article>
      <CasoCabecera
        ruta={[
          { nombre: "Inicio", href: "/" },
          { nombre: "Trabajo", href: "/trabajo" },
          { nombre: "TiendApp", href: "/trabajo/tiendapp" },
        ]}
        etiqueta="Caso 02 · Producto SaaS"
        titulo={tiendapp.nombre}
        lema={tiendapp.lema}
        intro={tiendapp.intro}
        datos={tiendapp.datos}
        enlace={{ href: tiendapp.enlace, texto: "Ver tiendapp.co" }}
      />

      <div className="mx-auto mt-14 w-full max-w-6xl px-4 md:px-8">
        <Figura src="/sitio/caso-tiendapp.png" alt="Inicio del sitio web de TiendApp con la Super App Vendedor" ancho={1024} alto={557} prioridad />
      </div>

      <Seccion etiqueta="Qué hice" titulo="Diseño y código para toda la plataforma" enfasis="toda la plataforma">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tiendapp.responsabilidades.map((r) => (
            <li key={r.titulo} className="rounded-[20px] border border-panal bg-cera p-6">
              <IconoPanal icono={r.icono} />
              <h3 className="mt-4 text-xl">{r.titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{r.texto}</p>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion etiqueta="Los productos" titulo="Cinco piezas, un sistema" enfasis="un sistema">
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
                  Ver producto
                  <span className="material-symbols-outlined text-[18px]" aria-hidden>arrow_forward</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion etiqueta="Resultado" titulo="Lo que cambió" enfasis="cambió">
        <div className="max-w-3xl">
          <Pendiente>resultados de tu trabajo en TiendApp que se puedan contar (tamaño del equipo, productos lanzados, mejoras medidas). Quité las cifras de ventas del sitio anterior porque son de la empresa, no de tu trabajo.</Pendiente>
        </div>
      </Seccion>

      <SiguienteCaso href="/trabajo/petite-driver" nombre="Petite Driver" />
    </article>
  );
}

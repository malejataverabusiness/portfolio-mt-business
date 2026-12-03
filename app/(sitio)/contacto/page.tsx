import type { Metadata } from "next";
import Link from "next/link";
import { contenedor, Pendiente } from "@/components/sitio/Caso";
import { CopiarCorreo } from "@/components/sitio/CopiarCorreo";
import { HoraMedellin } from "@/components/sitio/HoraMedellin";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { sitio } from "@/content/sitio";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbele o agenda 30 minutos con María Alejandra Tavera, Design Engineer en Medellín. Trabajo 100% remoto, como empleada o contratista.",
  alternates: { canonical: "/contacto" },
};

const preguntas = [
  {
    p: "¿Trabajas de forma remota?",
    r: "Sí, 100% remoto. Trabajo desde Medellín, Colombia (GMT-5) con equipos de cualquier país y me adapto a horarios compartidos con América y Europa.",
  },
  {
    p: "¿Qué tipo de contrato buscas?",
    r: "Me interesan roles como empleada o como contratista, con empresas nacionales o internacionales, siempre en modalidad remota.",
  },
  {
    p: "¿Qué roles encajan conmigo?",
    r: "Design Engineer, diseñadora de producto UX/UI con código, frontend con foco en diseño, o liderazgo de sistemas de diseño.",
  },
  {
    p: "¿En qué idiomas trabajo?",
    r: "Español nativo e inglés profesional (B2).",
  },
  {
    p: "¿Haces proyectos puntuales?",
    r: "Sí. Si tienes un proyecto freelance concreto, puedes armar una cotización inicial en el cotizador.",
    enlace: { href: "/cotizar", texto: "Abrir el cotizador" },
  },
];

export default function Contacto() {
  return (
    <section className={`${contenedor} pb-24 pt-16 md:pt-20`}>
      <p className="etiqueta">Contacto</p>
      <h1 className="mt-5 max-w-3xl text-[40px] leading-[1.08] md:text-6xl">
        Hablemos de lo que estás <span className="enfasis">construyendo</span>
      </h1>
      <p className="subtitulo mt-5">Desde Medellín, 100% remoto</p>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-[24px] bg-reina p-8 text-cera md:p-10">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-72 bg-[radial-gradient(closest-side,rgba(244,156,187,.28),transparent)]" />
          <IconoPanal icono="calendar_month" fondo="negativo" />
          <h2 className="mt-6 text-3xl !text-cera">Agenda 30 minutos</h2>
          <p className="mt-3 max-w-md leading-relaxed text-flor">
            Una videollamada para conocernos, entender lo que necesitas y ver si encajamos.
          </p>
          <div className="relative mt-8">
            {sitio.agenda.startsWith("http") ? (
              <a href={sitio.agenda} className="inline-flex items-center gap-2 rounded-full bg-cera px-6 py-3 text-reina hover:shadow-[inset_0_-1px_0_0_var(--nectar)]">
                Ver horarios disponibles
              </a>
            ) : (
              <Pendiente>el link de Cal.com para mostrar aquí tus horarios.</Pendiente>
            )}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-[24px] border border-panal bg-cera p-8">
            <IconoPanal icono="mail" />
            <h2 className="mt-5 text-2xl">Escríbeme</h2>
            <div className="mt-3">
              <CopiarCorreo correo={sitio.correo} />
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-[24px] border border-panal bg-cera p-6">
              <p className="etiqueta">En Medellín son las</p>
              <p className="mt-2 font-[family-name:var(--font-prata)] text-3xl text-reina">
                <HoraMedellin />
              </p>
              <p className="mt-1 text-sm text-sello">{sitio.zona}</p>
            </div>
            <div className="rounded-[24px] border border-panal bg-cera p-6">
              <p className="etiqueta">Redes</p>
              <ul className="mt-3 grid gap-1.5">
                {sitio.redes.map((r) => (
                  <li key={r.nombre}>
                    <a href={r.url} target="_blank" rel="noreferrer" className="text-reina hover:text-jalea">
                      {r.nombre}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-24 grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
        <div>
          <p className="etiqueta">Preguntas frecuentes</p>
          <h2 className="mt-4 text-4xl">
            Antes de <span className="enfasis">escribirme</span>
          </h2>
        </div>
        <div className="grid gap-3">
          {preguntas.map((q) => (
            <details key={q.p} className="group rounded-[18px] border border-panal bg-cera px-6 py-5 open:border-reina/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg text-reina [&::-webkit-details-marker]:hidden">
                {q.p}
                <span className="material-symbols-outlined text-[22px] text-sello transition-transform group-open:rotate-45" aria-hidden>
                  add
                </span>
              </summary>
              <p className="mt-3 leading-relaxed">{q.r}</p>
              {q.enlace && (
                <Link href={q.enlace.href} className="mt-3 inline-block border-b border-panal pb-0.5 text-sm text-reina hover:border-nectar">
                  {q.enlace.texto}
                </Link>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

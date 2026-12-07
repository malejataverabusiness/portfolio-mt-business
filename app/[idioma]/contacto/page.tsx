import type { Metadata } from "next";
import { EscenaAvatar } from "@/components/sitio/EscenaAvatar";
import { escena } from "@/content/escenas";
import { FormularioContacto } from "@/components/sitio/FormularioContacto";
import { Enlace as Link } from "@/components/sitio/Enlace";
import { contenedor, Pendiente } from "@/components/sitio/Caso";
import { CopiarCorreo } from "@/components/sitio/CopiarCorreo";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { sitio } from "@/content/sitio";
import { esIdioma, meta, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/contacto", {
    title: t(idioma, "Contacto", "Contact"),
    description: t(
      idioma,
      "Escríbele o agenda 30 minutos con María Alejandra Tavera, Design Engineer en Medellín. Trabajo 100% remoto, como empleada o contratista.",
      "Write to or book 30 minutes with María Alejandra Tavera, Design Engineer in Medellín, Colombia. 100% remote work, as an employee or contractor.",
    ),
  });
}

const preguntasEs = [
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

const preguntasEn = [
  {
    p: "Do you work remotely?",
    r: "Yes, 100% remote. I work from Medellín, Colombia (GMT-5) with teams in any country, and I adapt to hours that overlap with the Americas and Europe.",
  },
  {
    p: "What kind of contract are you looking for?",
    r: "I’m open to roles as an employee or as a contractor, with companies in Colombia or abroad, always remote.",
  },
  {
    p: "Which roles fit me?",
    r: "Design Engineer, UX/UI product designer who codes, design-focused frontend developer, or design systems lead.",
  },
  {
    p: "Which languages do I work in?",
    r: "Native Spanish and professional English (B2).",
  },
  {
    p: "Do you take on one-off projects?",
    r: "Yes. If you have a specific freelance project, you can put together a first estimate in the quote tool (in Spanish).",
    enlace: { href: "/cotizar", texto: "Open the quote tool" },
  },
];

export default async function Contacto({ params }: Props) {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  const preguntas = idioma === "en" ? preguntasEn : preguntasEs;
  return (
    <section className={`${contenedor} pb-16 pt-10 md:pb-24 md:pt-20`}>
      <p className="etiqueta">{t(idioma, "Contacto", "Contact")}</p>
      <h1 className="mt-5 max-w-3xl text-[40px] leading-[1.08] md:text-6xl">
        {t(idioma, "Hablemos de lo que estás ", "Let’s talk about what you’re ")}
        <span className="enfasis">{t(idioma, "construyendo", "building")}</span>
      </h1>
      <p className="subtitulo mt-5">{t(idioma, "Desde Medellín, 100% remoto", "From Medellín, 100% remote")}</p>


      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-[24px] bg-reina p-8 text-cera md:p-10">
          <IconoPanal icono="calendar_month" fondo="negativo" />
          <h2 className="mt-6 text-3xl !text-cera">{t(idioma, "Agenda 30 minutos", "Book 30 minutes")}</h2>
          <p className="mt-3 max-w-md leading-relaxed text-flor">
            {t(idioma, "Una videollamada para conocernos, entender lo que necesitas y ver si encajamos.", "A video call to meet, understand what you need and see if we’re a good fit.")}
          </p>
          <div className="relative mt-8">
            {sitio.agenda.startsWith("http") ? (
              <a href={sitio.agenda} className="inline-flex items-center gap-2 rounded-full bg-cera px-6 py-3 text-reina hover:shadow-[inset_0_-1px_0_0_var(--nectar)]">
                {t(idioma, "Ver horarios disponibles", "See available times")}
              </a>
            ) : (
              <Pendiente>el link de Cal.com para mostrar aquí tus horarios.</Pendiente>
            )}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-[24px] border border-panal bg-cera p-8">
            <IconoPanal icono="mail" />
            <h2 className="mt-5 text-2xl">{t(idioma, "Escríbeme", "Write to me")}</h2>
            <div className="mt-3">
              <CopiarCorreo correo={sitio.correo} />
            </div>
          </div>
          <div className="rounded-[24px] border border-panal bg-cera p-6">
            <p className="etiqueta">{t(idioma, "Redes", "Social")}</p>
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

      <div className="-mx-4 mt-10 md:-mx-8 md:mt-14">
        <EscenaAvatar {...escena("contacto", idioma)} />
      </div>

      <FormularioContacto idioma={idioma} correo={sitio.correo} />

      <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-[.7fr_1.3fr]">
        <div>
          <p className="etiqueta">{t(idioma, "Preguntas frecuentes", "FAQ")}</p>
          <h2 className="mt-4 text-4xl">
            {t(idioma, "Antes de ", "Before you ")}
            <span className="enfasis">{t(idioma, "escribirme", "write")}</span>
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

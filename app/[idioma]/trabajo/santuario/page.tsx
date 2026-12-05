import type { Metadata } from "next";
import Image from "next/image";
import { CasoCabecera, Figura, Pendiente, Seccion, SiguienteCaso, contenedor } from "@/components/sitio/Caso";
import { manrope } from "@/components/sitio/fuenteSantuario";
import { ExploradorPRD } from "@/components/sitio/ExploradorPRD";
import { IconoPanal } from "@/components/sitio/IconoPanal";
import { santuarioDe } from "@/content/santuarioProceso";
import { decisionesEn, funcionesEn, pantallasEn, resumenEn } from "@/content/en/santuario";
import { esIdioma, meta, mezclar, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/trabajo/santuario", {
    title: "Santuario App",
    description: t(
      idioma,
      "Caso de estudio: app de regulación emocional para personas con ansiedad, estrés o en crisis. Producto, UX/UI y código por María Alejandra Tavera.",
      "Case study: an emotional regulation app for people with anxiety, stress or in crisis. Product, UX/UI and code by María Alejandra Tavera.",
    ),
    imagen: { url: "/sitio/santuario/banner.jpg", alt: "Santuario App" },
  });
}

const resumenEs = [
  { etiqueta: "Para quién", texto: "Personas con ansiedad, estrés o en crisis" },
  { etiqueta: "Lo que hice", texto: "Flujo, marca, interfaz y código" },
  { etiqueta: "El enfoque", texto: "Calma y menos carga mental" },
];

const funcionesEs = [
  { icono: "sos", titulo: "SOS por niveles", texto: "Calma inmediata, grounding 5-4-3-2-1 o “Quédate conmigo”, según lo que la persona necesite." },
  { icono: "chat_bubble", titulo: "Compañera IA", texto: "Conversación cálida, sin prisa y sin diagnósticos." },
  { icono: "edit_note", titulo: "Diario", texto: "“Tu espacio para soltar”, privado." },
  { icono: "spa", titulo: "Progreso", texto: "“Sin presión. Solo lo que has vivido.” Sin rachas ni mensajes de culpa." },
];

const decisionesEs = [
  { titulo: "SOS siempre a un toque", texto: "El botón vive en el centro de la navegación, en todas las pantallas." },
  { titulo: "Palabras que no presionan", texto: "“Estoy aquí. Vamos despacio.” Cada texto baja la exigencia." },
  { titulo: "Control sensorial", texto: "Reducir animaciones, sonidos ambientales y vibración háptica, a elección." },
  { titulo: "Privacidad y límites", texto: "Bloqueo con Face ID o PIN, y un aviso claro: no diagnostica ni reemplaza terapia." },
];

const pantallasEs = [
  { src: "/sitio/santuario/inicio.jpg", alt: "Inicio con check-in emocional", nombre: "Inicio" },
  { src: "/sitio/santuario/sos.jpg", alt: "Pantalla SOS con tres niveles de ayuda", nombre: "SOS" },
  { src: "/sitio/santuario/chat.jpg", alt: "Chat con la compañera IA", nombre: "Compañera IA" },
  { src: "/sitio/santuario/diario.jpg", alt: "Diario: tu espacio para soltar", nombre: "Diario" },
  { src: "/sitio/santuario/progreso.jpg", alt: "Progreso sin presión", nombre: "Progreso" },
];

export default async function Santuario({ params }: Props) {
  const { idioma: id } = await params;
  const idioma: Idioma = esIdioma(id) ? id : "es";
  const { arquitectura, documentos, nivelesSOS, prd, principios, recorrido, sentirse, sistema } = santuarioDe(idioma);
  const resumen = mezclar(idioma, resumenEs, resumenEn);
  const funciones = mezclar(idioma, funcionesEs, funcionesEn);
  const decisiones = mezclar(idioma, decisionesEs, decisionesEn);
  const pantallas = mezclar(idioma, pantallasEs, pantallasEn);
  return (
    <article className={manrope.variable}>
      <CasoCabecera
        ruta={[
          { nombre: t(idioma, "Inicio", "Home"), href: "/" },
          { nombre: t(idioma, "Trabajo", "Work"), href: "/trabajo" },
          { nombre: "Santuario App", href: "/trabajo/santuario" },
        ]}
        etiqueta={t(idioma, "Caso 01 · Proyecto propio", "Case 01 · Personal project")}
        titulo="Santuario App"
        lema={t(idioma, "Tu espacio para respirar", "Your space to breathe")}
        intro={t(idioma, "Una app de regulación emocional para personas con ansiedad, sobrecarga emocional, estrés o crisis. La pensé, la diseñé y la programé yo, desde el flujo y la marca hasta el código.", "An emotional regulation app for people with anxiety, emotional overload, stress or in crisis. I conceived, designed and coded it myself, from the flow and the brand to the code.")}
        idioma={idioma}
        datos={[
          { etiqueta: t(idioma, "Mi rol", "My role"), valor: t(idioma, "Producto, UX/UI y código", "Product, UX/UI and code") },
          { etiqueta: t(idioma, "Plataforma", "Platform"), valor: t(idioma, "App web móvil", "Mobile web app") },
          { etiqueta: "Stack", valor: "React, TypeScript, Vite, Tailwind" },
          { etiqueta: t(idioma, "Publicada", "Launched"), valor: t(idioma, "Junio 2026", "June 2026") },
        ]}
        enlace={{ href: "https://santuario-app-sigma.vercel.app/", texto: t(idioma, "Abrir la app", "Open the app (in Spanish)") }}
      />

      <div className={`${contenedor} mt-14`}>
        <Figura src="/sitio/santuario/banner.jpg" alt={t(idioma, "Santuario App en el celular de una persona en casa", "Santuario App on a person’s phone at home")} ancho={1920} alto={720} prioridad />
      </div>

      <Seccion etiqueta={t(idioma, "Resumen en 30 segundos", "30-second summary")} titulo={t(idioma, "Una app que acompaña en el momento difícil", "An app that stays with you in hard moments")} enfasis={t(idioma, "acompaña", "stays with you")}>
        <dl className="grid gap-4 md:grid-cols-3">
          {resumen.map((r) => (
            <div key={r.texto} className="rounded-[20px] border border-panal bg-cera p-6">
              <dt className="etiqueta">{r.etiqueta}</dt>
              <dd className="mt-2 font-[family-name:var(--font-prata)] text-xl text-reina">{r.texto}</dd>
            </div>
          ))}
        </dl>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Contexto", "Context")} titulo={t(idioma, "Por qué Santuario", "Why Santuario")} enfasis="Santuario">
        <div className="grid max-w-3xl gap-6">
          <p className="text-lg leading-relaxed">
            {t(
              idioma,
              "Cuando alguien está en crisis, no puede leer menús ni tomar decisiones. Por eso Santuario prioriza la calma, la contención emocional y la reducción de carga cognitiva, con una experiencia inmersiva, elegante y humana.",
              "When someone is in crisis, they can’t read menus or make decisions. That’s why Santuario puts calm, emotional support and lower cognitive load first, with an immersive, elegant and human experience.",
            )}
          </p>
          <Pendiente>tu voz: qué te llevó a crear Santuario, en uno o dos párrafos en primera persona.</Pendiente>
        </div>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Antes de diseñar", "Before designing")} titulo={t(idioma, "Primero, cómo se debía sentir", "First, how it should feel")} enfasis={t(idioma, "sentir", "feel")}>
        <div className="grid gap-10">
          <p className="max-w-3xl text-lg leading-relaxed">
            {t(
              idioma,
              "Empecé por un documento de producto de 22 secciones. Antes de hablar de pantallas, definí qué debía sentir una persona al abrir Santuario y de qué se tenía que alejar.",
              "I started with a 22-section product document. Before talking about screens, I defined what a person should feel when opening Santuario and what it had to stay away from.",
            )}
          </p>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[20px] border border-panal bg-cera p-7">
              <p className="etiqueta">{t(idioma, "Debe sentirse como", "It should feel like")}</p>
              <ul className="mt-4 grid gap-2.5">
                {sentirse.si.map((x) => (
                  <li key={x} className="flex items-center gap-3 text-lg text-reina">
                    <span className="material-symbols-outlined text-[20px] text-jalea" aria-hidden>check</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[20px] border border-panal p-7">
              <p className="etiqueta">{t(idioma, "Se aleja de", "It stays away from")}</p>
              <ul className="mt-4 grid gap-2.5">
                {sentirse.no.map((x) => (
                  <li key={x} className="flex items-center gap-3 text-lg text-sello">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden>close</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <p className="etiqueta">{t(idioma, "Cinco principios de UX emocional", "Five principles of emotional UX")}</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {principios.map((p) => (
                <li key={p.icono} className="rounded-[20px] border border-panal bg-cera p-5">
                  <IconoPanal icono={p.icono} className="!size-11" />
                  <h3 className="mt-4 text-lg leading-snug">{p.titulo}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed">{p.texto}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Qué hace", "What it does")} titulo={t(idioma, "Ayuda en el nivel justo", "Help at just the right level")} enfasis={t(idioma, "nivel justo", "right level")}>
        <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-center">
          <ul className="grid gap-5 sm:grid-cols-2">
            {funciones.map((f) => (
              <li key={f.icono} className="rounded-[20px] border border-panal bg-cera p-6">
                <IconoPanal icono={f.icono} />
                <h3 className="mt-4 text-xl">{f.titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{f.texto}</p>
              </li>
            ))}
          </ul>
          <Figura src="/sitio/santuario/m3.jpg" alt={t(idioma, "Conversación con la compañera IA en el celular", "Conversation with the AI companion on a phone")} ancho={1080} alto={1080} />
        </div>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Proceso", "Process")} titulo={t(idioma, "De la idea a producción", "From idea to production")} enfasis={t(idioma, "producción", "production")}>
        <div className="grid gap-8">
          <p className="max-w-3xl text-lg leading-relaxed">
            {t(
              idioma,
              "Antes de diseñar una pantalla mapeé el recorrido completo: onboarding adaptativo (emoción inicial, intensidad, preferencias sensoriales, IA y recordatorios), inicio con check-in emocional, sistema SOS, progreso y ajustes.",
              "Before designing a single screen I mapped the whole journey: adaptive onboarding (starting emotion, intensity, sensory preferences, AI and reminders), home with an emotional check-in, the SOS system, progress and settings.",
            )}
          </p>
          <div className="overflow-x-auto rounded-[20px] border border-panal bg-cera">
            <Image
              src="/sitio/santuario/flujo-ramas.jpg"
              alt={t(idioma, "Mapa del flujo de Santuario: desde el inicio salen el SOS, el diario, la compañera IA, el progreso, los ajustes y el acceso a psicólogos", "Santuario flow map: from home branch out the SOS, journal, AI companion, progress, settings and access to psychologists")}
              width={2400}
              height={887}
              className="h-auto w-full min-w-[720px]"
              sizes="(min-width: 1152px) 1088px, 720px"
            />
          </div>
          <div>
            <p className="etiqueta">{t(idioma, "El recorrido y cómo se siente la persona en cada paso", "The journey and how the person feels at each step")}</p>
            <ol className="mt-5 grid gap-3 sm:grid-cols-5">
              {recorrido.map((r, i) => (
                <li key={r.icono} className="relative rounded-[20px] border border-panal bg-cera p-5">
                  <span className="font-[family-name:var(--font-prata)] text-sm text-sello">{i + 1}</span>
                  <span className="material-symbols-outlined mt-2 block text-[26px] text-reina" aria-hidden>{r.icono}</span>
                  <p className="mt-3 text-[15px] text-tinta">{r.paso}</p>
                  <p className="mt-1 font-[family-name:var(--font-prata)] text-lg text-jalea">{r.emocion}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="etiqueta">{t(idioma, "Arquitectura de información", "Information architecture")}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {arquitectura.map((a) => (
                <div key={a.grupo} className="rounded-[20px] border border-panal p-5">
                  <h3 className="text-lg">{a.grupo}</h3>
                  <ul className="mt-3 grid gap-1.5 border-l border-panal pl-4 text-[15px]">
                    {a.items.map((it) => <li key={it}>{it}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-8 lg:grid-cols-[.8fr_1fr] lg:items-center">
            <Figura src="/sitio/santuario/brand.jpg" alt={t(idioma, "Marca de Santuario: símbolo de persona en calma, colores y tipografía Sora", "Santuario brand: a calm person symbol, colors and the Sora typeface")} ancho={1254} alto={1254} />
            <p className="text-lg leading-relaxed">
              {t(
                idioma,
                <>
                  Después definí la marca, <em className="not-italic text-jalea">“Tu lugar. Tu proceso. Tu paz.”</em>, con un símbolo de persona en calma, un violeta profundo, Sora en la marca y Manrope en la app, para que todo se sienta seguro y legible incluso con poca energía.
                </>,
                <>
                  Then I defined the brand, <em className="not-italic text-jalea">“Your place. Your process. Your peace.”</em>, with a calm person symbol, a deep violet, Sora for the brand and Manrope in the app, so everything feels safe and readable even with little energy.
                </>,
              )}
            </p>
          </div>
        </div>
      </Seccion>

      <Seccion etiqueta={t(idioma, "El corazón de la app", "The heart of the app")} titulo={t(idioma, "Un SOS en tres niveles", "A three-level SOS")} enfasis={t(idioma, "tres niveles", "three-level")}>
        <div className="grid gap-5 md:grid-cols-3">
          {nivelesSOS.map((n) => (
            <div key={n.nivel} className="flex flex-col rounded-[20px] border border-panal bg-cera p-7">
              <p className="etiqueta">{n.nivel} · {n.duracion}</p>
              <h3 className="mt-3 text-2xl">{n.titulo}</h3>
              <ul className="mt-5 grid gap-2 text-[15px]">
                {n.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-jalea" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Documento de producto", "Product document")} titulo={t(idioma, "Cada módulo, definido antes del código", "Every module, defined before the code")} enfasis={t(idioma, "antes del código", "before the code")}>
        <ExploradorPRD secciones={prd} />
      </Seccion>

      <Seccion etiqueta={t(idioma, "Sistema de diseño", "Design system")} titulo={t(idioma, "Tokens, vidrio y movimiento que respira", "Tokens, glass and motion that breathes")} enfasis={t(idioma, "respira", "breathes")}>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <div className="grid gap-6">
            <div className="rounded-[20px] border border-panal bg-cera p-6">
              <p className="etiqueta">{t(idioma, "Color de la app", "App color")}</p>
              <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
                {sistema.colores.map((c) => (
                  <li key={c.hex}>
                    <span className="block aspect-square rounded-2xl ring-1 ring-panal" style={{ background: c.hex }} />
                    <p className="mt-2 text-[13px] text-tinta">{c.nombre}</p>
                    <p className="text-[12px] uppercase text-sello">{c.hex}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[20px] border border-panal bg-cera p-6">
              <p className="etiqueta">{t(idioma, "Tipografía · Manrope", "Typography · Manrope")}</p>
              <ul className="mt-4 grid gap-4">
                {sistema.tipos.map((x) => (
                  <li key={x.medida} className="grid grid-cols-[88px_1fr] items-baseline gap-4 border-b border-panal pb-3 last:border-0 last:pb-0">
                    <span className="text-[12px] text-sello">{x.nivel}<br />{x.medida}</span>
                    <span className="truncate text-tinta" style={{ fontFamily: "var(--font-manrope), sans-serif", fontSize: x.tam, fontWeight: x.peso, lineHeight: 1.15 }}>{x.muestra}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative grid min-h-[420px] place-items-center overflow-hidden rounded-[20px] p-8" style={{ background: "linear-gradient(160deg, #1a0b2e 0%, #3b2b5a 100%)" }}>
            <div className="absolute -left-10 top-10 size-48 rounded-full bg-[#a78bfa]/30 blur-3xl motion-safe:animate-[respirar_5s_ease-in-out_infinite]" aria-hidden />
            <div className="absolute -right-8 bottom-6 size-40 rounded-full bg-[#f9a8d4]/25 blur-3xl motion-safe:animate-[respirar_5s_ease-in-out_infinite_1.5s]" aria-hidden />
            <div className="relative grid justify-items-center gap-6 text-center">
              <div className="motion-safe:animate-[flotar_6s_ease-in-out_infinite]">
                <div className="size-36 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffedd5,#f9a8d4_35%,#a78bfa_75%)] shadow-[0_0_60px_rgba(167,139,250,.55)] motion-safe:animate-[respirar_5s_ease-in-out_infinite]" />
              </div>
              <p className="text-xl text-[#ffedd5]" style={{ fontFamily: "var(--font-manrope), sans-serif", fontWeight: 600 }}>{t(idioma, "Respira a tu ritmo", "Breathe at your own pace")}</p>
              <ul className="grid gap-1.5 text-left text-[13px] text-white/70">
                {sistema.movimiento.map((m) => (
                  <li key={m.nombre}><span className="font-mono text-[#a5f3fc]">{m.nombre}</span> · {m.detalle}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Seccion>

      <section className="bg-cera/60 py-16 md:py-20">
        <div className={contenedor}>
          <p className="etiqueta">{t(idioma, "Pantallas", "Screens")}</p>
          <h2 className="mt-4 text-[34px] leading-tight md:text-5xl">
            {t(idioma, "Cinco momentos, ", "Five moments, ")}
            <span className="enfasis">{t(idioma, "un mismo tono", "one tone")}</span>
          </h2>
        </div>
        <ul className={`${contenedor} mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4`}>
          {pantallas.map((p) => (
            <li key={p.src} className="w-[220px] shrink-0 snap-start md:w-[240px]">
              <div className="overflow-hidden rounded-[28px] border border-panal bg-tinta shadow-[0_24px_40px_-30px_rgba(46,34,38,.6)]">
                <Image src={p.src} alt={p.alt} width={640} height={1384} className="h-auto w-full" sizes="240px" />
              </div>
              <p className="mt-3 text-center text-sm text-sello">{p.nombre}</p>
            </li>
          ))}
        </ul>
      </section>

      <Seccion etiqueta={t(idioma, "Decisiones de diseño", "Design decisions")} titulo={t(idioma, "Calma antes que estímulo", "Calm before stimulus")} enfasis={t(idioma, "Calma", "Calm")}>
        <ul className="grid gap-5 md:grid-cols-2">
          {decisiones.map((d, i) => (
            <li key={i} className="flex gap-5 rounded-[20px] border border-panal bg-cera p-6">
              <span className="font-[family-name:var(--font-prata)] text-3xl text-jalea">{i + 1}</span>
              <div>
                <h3 className="text-xl">{d.titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{d.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Decisiones de código", "Code decisions")} titulo={t(idioma, "Lo diseñé y lo construí", "I designed it and I built it")} enfasis={t(idioma, "lo construí", "I built it")}>
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="grid gap-5">
            <p className="text-lg leading-relaxed">
              {t(
                idioma,
                "La construí en React con TypeScript, Vite, TanStack Router y Tailwind, y está publicada en Vercel. Funciona como app web en el celular.",
                "I built it in React with TypeScript, Vite, TanStack Router and Tailwind, and it’s published on Vercel. It works as a web app on your phone.",
              )}
            </p>
            <Pendiente>el resto del stack (IA, base de datos, autenticación) y una decisión técnica de la que estés orgullosa, con un fragmento real del repositorio.</Pendiente>
          </div>
          <Figura src="/sitio/santuario/m5.jpg" alt={t(idioma, "Diario de Santuario en el celular", "Santuario journal on a phone")} ancho={1080} alto={1080} />
        </div>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Resultado", "Outcome")} titulo={t(idioma, "Lo que aprendí", "What I learned")} enfasis={t(idioma, "aprendí", "learned")}>
        <div className="max-w-3xl">
          <Pendiente>usuarios, comentarios, métricas que tengas y una lección que te llevas de Santuario.</Pendiente>
        </div>
      </Seccion>

      <Seccion etiqueta={t(idioma, "Documentación", "Documentation")} titulo={t(idioma, "El proceso completo, abierto", "The whole process, open")} enfasis={t(idioma, "abierto", "open")}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {documentos.map((d) => (
            <li key={d.href}>
              <a href={d.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-[20px] border border-panal bg-cera p-6 transition-colors hover:border-nectar">
                <IconoPanal icono={d.icono} />
                <p className="etiqueta mt-5 !text-[11px]">{d.sitio}</p>
                <h3 className="mt-1 text-xl">{d.titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed">{d.texto}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm text-reina">
                  {t(idioma, "Abrir", "Open")}
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>arrow_outward</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Seccion>

      <SiguienteCaso href="/trabajo/tiendapp" nombre="TiendApp" idioma={idioma} />
    </article>
  );
}

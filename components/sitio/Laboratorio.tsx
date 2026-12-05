"use client";

import { Enlace as Link, useIdioma } from "@/components/sitio/Enlace";
import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import type { Entrada } from "@/content/laboratorio";
import { IconoPanal } from "./IconoPanal";

type Props = {
  conocimiento: Entrada[];
  sinonimos: Record<string, string[]>;
  sugerencias: string[];
};

const vacias = new Set(
  "que como con para por los las del una uno unos unas has hecho haces sabes tienes tiene experiencia trabajo trabajado alguna algun sobre cual cuales donde cuando eres esta este esto esos esas proyectos proyecto mas muy tus sus the and have you your with any did does what which where when are is in of for know experience project projects work worked".split(" "),
);

function normalizar(t: string) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function terminos(pregunta: string, sinonimos: Record<string, string[]>) {
  const palabras = normalizar(pregunta)
    .replace(/[¿?¡!.,;:()"]/g, " ")
    .split(/\s+/)
    .filter((p) => p.length > 1 && !vacias.has(p));
  const todos = new Set<string>();
  for (const p of palabras) {
    if (p.length > 2 || sinonimos[p]) todos.add(p);
    // plural simple: "apps" -> "app", "sistemas" -> "sistema"
    const singular = p.replace(/(es|s)$/, "");
    if (singular.length > 2) todos.add(singular);
    for (const s of sinonimos[p] ?? sinonimos[singular] ?? []) todos.add(normalizar(s));
  }
  return [...todos];
}

type Reconocimiento = {
  lang: string;
  interimResults: boolean;
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  onend: () => void;
  onerror: () => void;
  start: () => void;
  stop: () => void;
};

function crearReconocimiento(): Reconocimiento | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, (new () => Reconocimiento) | undefined>;
  const Clase = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return Clase ? new Clase() : null;
}

export function Laboratorio({ conocimiento, sinonimos, sugerencias }: Props) {
  const en = useIdioma() === "en";
  const [texto, setTexto] = useState("");
  const [pregunta, setPregunta] = useState("");
  const [escuchando, setEscuchando] = useState(false);
  const [conVoz, setConVoz] = useState(false);
  const reconocimiento = useRef<Reconocimiento | null>(null);

  useEffect(() => {
    // Solo se sabe en el navegador si hay dictado por voz.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConVoz(Boolean(crearReconocimiento()));
  }, []);

  const respuesta = useMemo(() => {
    if (!pregunta) return null;
    const t = terminos(pregunta, sinonimos);
    const puntuadas = conocimiento
      .map((e) => {
        const base = normalizar(e.texto);
        const puntos = t.reduce((n, termino) => n + (base.includes(termino) ? (termino.length > 4 ? 2 : 1) : 0), 0);
        return { e, puntos };
      })
      .filter((x) => x.puntos > 0)
      .sort((a, b) => b.puntos - a.puntos);
    const de = (tipo: Entrada["tipo"], n: number) => puntuadas.filter((x) => x.e.tipo === tipo).slice(0, n).map((x) => x.e);
    return {
      habilidades: de("habilidad", 8),
      experiencia: de("experiencia", 3),
      proyectos: de("proyecto", 4),
      formacion: de("formacion", 2),
    };
  }, [pregunta, conocimiento, sinonimos]);

  const hay = respuesta && Object.values(respuesta).some((l) => l.length > 0);

  function preguntar(q: string) {
    setTexto(q);
    setPregunta(q.trim());
  }

  function dictar() {
    if (escuchando) {
      reconocimiento.current?.stop();
      return;
    }
    const r = crearReconocimiento();
    if (!r) return;
    r.lang = en ? "en-US" : "es-CO";
    r.interimResults = false;
    r.onresult = (e) => preguntar(e.results[0][0].transcript);
    r.onend = () => setEscuchando(false);
    r.onerror = () => setEscuchando(false);
    reconocimiento.current = r;
    setEscuchando(true);
    r.start();
  }

  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          preguntar(texto);
        }}
        className="flex items-center gap-2 rounded-full border border-panal bg-cera p-2 pl-5 shadow-[0_24px_40px_-34px_rgba(46,34,38,.5)] focus-within:border-jalea"
      >
        <label htmlFor="pregunta" className="sr-only">
          {en ? "Your question" : "Tu pregunta"}
        </label>
        <input
          id="pregunta"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder={en ? "Ask about a skill, a role or a type of project" : "Pregunta por una habilidad, un rol o un tipo de proyecto"}
          className="min-w-0 flex-1 bg-transparent py-2 text-reina placeholder:text-sello/80 focus:outline-none"
        />
        {conVoz && (
          <button
            type="button"
            onClick={dictar}
            aria-pressed={escuchando}
            aria-label={escuchando ? (en ? "Stop listening" : "Dejar de escuchar") : en ? "Ask by voice" : "Preguntar con la voz"}
            className={clsx(
              "grid size-11 shrink-0 place-items-center rounded-full border transition-colors",
              escuchando ? "border-jalea bg-flor text-jalea" : "border-panal text-reina hover:border-nectar",
            )}
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden>
              {escuchando ? "graphic_eq" : "mic"}
            </span>
          </button>
        )}
        <button type="submit" className="shrink-0 rounded-full bg-reina px-5 py-3 text-sm text-cera transition-colors hover:bg-jalea">
          {en ? "Ask" : "Preguntar"}
        </button>
      </form>

      <div className="mt-5 flex flex-wrap gap-2">
        {sugerencias.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => preguntar(s)}
            className="rounded-full border border-panal bg-cera/70 px-4 py-2 text-sm text-reina transition-colors hover:border-nectar"
          >
            {s}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-12">
        {respuesta && !hay && (
          <div className="flex flex-col gap-5 rounded-[24px] border border-panal bg-cera p-8 sm:flex-row sm:items-start">
            <IconoPanal icono="help" />
            <div>
              <h2 className="text-2xl">{en ? "It’s not in my portfolio" : "No lo tengo en el portafolio"}</h2>
              <p className="mt-2 max-w-xl leading-relaxed">
                {en
                  ? `I can’t find anything about “${pregunta}” in my projects or experience, and I’d rather not guess. If it matters to your team, write to me and we’ll talk.`
                  : `Sobre “${pregunta}” no encuentro nada en mis proyectos ni en mi trayectoria, y prefiero no adivinar. Si es importante para tu equipo, escríbeme y lo hablamos.`}
              </p>
              <Link href="/contacto" className="mt-4 inline-flex items-center gap-1 text-jalea hover:text-reina">
                {en ? "Go to contact" : "Ir a contacto"}
                <span className="material-symbols-outlined text-[18px]" aria-hidden>
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        )}

        {respuesta && hay && (
          <div className="grid gap-6">
            <p className="font-[family-name:var(--font-prata)] text-2xl leading-snug text-reina md:text-3xl">
              {respuesta.habilidades.length > 0 ? (
                <>
                  {en ? "Yes. I work with " : "Sí. Trabajo con "}
                  <span className="enfasis">{respuesta.habilidades.slice(0, 4).map((h) => h.titulo).join(", ")}</span>
                  {respuesta.experiencia.length + respuesta.proyectos.length > 0 && (en ? ", and here’s where I’ve applied it." : ", y aquí está dónde lo he aplicado.")}
                </>
              ) : (
                <>{en ? `Here’s what I found in my work about “${pregunta}”.` : `Esto es lo que encontré en mi trabajo sobre “${pregunta}”.`}</>
              )}
            </p>

            <div className="grid gap-6 lg:grid-cols-2">
              {respuesta.experiencia.length > 0 && (
                <Bloque titulo={en ? "In my experience" : "En mi trayectoria"} icono="work_history">
                  {respuesta.experiencia.map((e) => (
                    <Fila key={e.titulo} e={e} />
                  ))}
                </Bloque>
              )}
              {respuesta.proyectos.length > 0 && (
                <Bloque titulo={en ? "Projects" : "Proyectos"} icono="hexagon">
                  {respuesta.proyectos.map((e) => (
                    <Fila key={e.titulo} e={e} />
                  ))}
                </Bloque>
              )}
              {respuesta.formacion.length > 0 && (
                <Bloque titulo={en ? "Education" : "Formación"} icono="school">
                  {respuesta.formacion.map((e) => (
                    <Fila key={e.titulo} e={e} />
                  ))}
                </Bloque>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Bloque({ titulo, icono, children }: { titulo: string; icono: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[24px] border border-panal bg-cera p-6">
      <h3 className="flex items-center gap-3 text-xl">
        <span className="material-symbols-outlined text-[22px] text-jalea" aria-hidden>
          {icono}
        </span>
        {titulo}
      </h3>
      <ul className="mt-4 divide-y divide-panal">{children}</ul>
    </section>
  );
}

function Fila({ e }: { e: Entrada }) {
  const contenido = (
    <>
      <span className="block text-reina">{e.titulo}</span>
      <span className="mt-0.5 block text-sm text-sello">{e.detalle}</span>
    </>
  );
  return (
    <li className="py-3">
      {e.href ? (
        <Link href={e.href} className="group flex items-center justify-between gap-4">
          <span>{contenido}</span>
          <span className="material-symbols-outlined text-[18px] text-sello group-hover:text-jalea" aria-hidden>
            arrow_forward
          </span>
        </Link>
      ) : (
        contenido
      )}
    </li>
  );
}

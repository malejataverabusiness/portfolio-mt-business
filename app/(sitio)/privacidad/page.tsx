import type { Metadata } from "next";
import { contenedor } from "@/components/sitio/Caso";
import { sitio } from "@/content/sitio";

export const metadata: Metadata = {
  title: "Privacidad",
  description: "Qué datos recoge mtblabs.co, para qué los uso y cómo puedes pedir que los borre.",
  alternates: { canonical: "/privacidad" },
};

const actualizada = "Diciembre de 2026";

const secciones = [
  {
    titulo: "Quién es responsable",
    texto: [
      `Este sitio es de María Alejandra Tavera, Design Engineer en ${sitio.ciudad}. Soy la responsable de los datos que se recogen aquí, de acuerdo con la Ley 1581 de 2012 de Colombia y sus decretos.`,
    ],
  },
  {
    titulo: "Qué datos recojo",
    texto: [
      "Cuando me escribes al correo, tengo tu nombre, tu correo y lo que me cuentes.",
      "Cuando usas el cotizador, guardo el nombre, el correo, la empresa y el teléfono que escribas, junto con las respuestas sobre tu proyecto.",
      "Cuando navegas, Google Analytics, Google Tag Manager y Contentsquare registran datos de uso: páginas vistas, tiempo, tipo de dispositivo, país aproximado y cómo te mueves por la página. No te identifican por tu nombre.",
      "El laboratorio funciona en tu navegador. Si usas el micrófono, el dictado lo procesa tu navegador y yo no guardo ni el audio ni tus preguntas.",
    ],
  },
  {
    titulo: "Para qué los uso",
    texto: [
      "Para responderte, preparar una cotización o una propuesta, y para entender qué partes del sitio sirven y cuáles mejorar. No vendo ni cedo tus datos, y no te escribo con publicidad si no me lo pides.",
    ],
  },
  {
    titulo: "Dónde se guardan",
    texto: [
      "El sitio está alojado en Vercel. Las solicitudes del cotizador se guardan en Supabase. La analítica la procesan Google y Contentsquare. Estos servicios pueden guardar datos fuera de Colombia, con sus propias medidas de seguridad.",
    ],
  },
  {
    titulo: "Tus derechos",
    texto: [
      "Puedes pedirme en cualquier momento conocer, corregir o borrar tus datos, o retirar tu autorización. Escríbeme y te respondo en un máximo de 15 días hábiles.",
      "Puedes bloquear las cookies de analítica desde tu navegador sin que el sitio deje de funcionar.",
    ],
  },
];

export default function Privacidad() {
  return (
    <article className={`${contenedor} pb-24 pt-16 md:pt-20`}>
      <p className="etiqueta">Privacidad</p>
      <h1 className="mt-5 max-w-3xl text-[40px] leading-[1.08] md:text-6xl">
        Cómo cuido tus <span className="enfasis">datos</span>
      </h1>
      <p className="mt-5 text-sello">Actualizada: {actualizada}</p>
      <div className="mt-12 grid max-w-3xl gap-10">
        {secciones.map((s) => (
          <section key={s.titulo}>
            <h2 className="text-2xl md:text-3xl">{s.titulo}</h2>
            {s.texto.map((t) => (
              <p key={t} className="mt-3 text-lg leading-relaxed">
                {t}
              </p>
            ))}
          </section>
        ))}
        <p className="text-lg leading-relaxed">
          Para cualquier solicitud:{" "}
          <a href={`mailto:${sitio.correo}`} className="text-jalea underline decoration-panal underline-offset-4 hover:text-reina">
            {sitio.correo}
          </a>
        </p>
      </div>
    </article>
  );
}

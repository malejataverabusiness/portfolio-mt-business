import type { Metadata } from "next";
import { contenedor } from "@/components/sitio/Caso";
import { sitio } from "@/content/sitio";
import { esIdioma, meta, t, type Idioma } from "@/lib/idioma";

type Props = { params: Promise<{ idioma: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  return meta(idioma, "/privacidad", {
    title: t(idioma, "Privacidad", "Privacy"),
    description: t(
      idioma,
      "Qué datos recoge mtblabs.co, para qué los uso y cómo puedes pedir que los borre.",
      "What data mtblabs.co collects, what I use it for and how you can ask me to delete it.",
    ),
  });
}

const seccionesEn = [
  {
    titulo: "Who is responsible",
    texto: [
      "This site belongs to María Alejandra Tavera, Design Engineer in Medellín, Colombia. I am responsible for the data collected here, under Colombia’s Law 1581 of 2012 and its regulations.",
    ],
  },
  {
    titulo: "What data I collect",
    texto: [
      "When you email me, I have your name, your email address and whatever you tell me.",
      "When you use the quote tool, I store the name, email, company and phone number you enter, along with your answers about the project.",
      "When you browse, Google Analytics, Google Tag Manager and Contentsquare record usage data: pages viewed, time, device type, approximate country and how you move around the page. They don’t identify you by name.",
      "The lab runs in your browser. If you use the microphone, dictation is processed by your browser and I don’t keep the audio or your questions.",
    ],
  },
  {
    titulo: "What I use it for",
    texto: [
      "To reply to you, prepare a quote or a proposal, and understand which parts of the site work and which to improve. I don’t sell or share your data, and I won’t send you marketing unless you ask for it.",
    ],
  },
  {
    titulo: "Where it is stored",
    texto: [
      "The site is hosted on Vercel. Quote requests are stored in Supabase. Analytics are processed by Google and Contentsquare. These services may store data outside Colombia, with their own security measures.",
    ],
  },
  {
    titulo: "Your rights",
    texto: [
      "You can ask me at any time to see, correct or delete your data, or to withdraw your consent. Write to me and I’ll reply within 15 business days at most.",
      "You can block analytics cookies in your browser and the site will keep working.",
    ],
  },
];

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

export default async function Privacidad({ params }: Props) {
  const { idioma: i } = await params;
  const idioma: Idioma = esIdioma(i) ? i : "es";
  const lista = idioma === "en" ? seccionesEn : secciones;
  return (
    <article className={`${contenedor} pb-24 pt-16 md:pt-20`}>
      <p className="etiqueta">{t(idioma, "Privacidad", "Privacy")}</p>
      <h1 className="mt-5 max-w-3xl text-[40px] leading-[1.08] md:text-6xl">
        {t(idioma, "Cómo cuido tus ", "How I look after your ")}
        <span className="enfasis">{t(idioma, "datos", "data")}</span>
      </h1>
      <p className="mt-5 text-sello">{t(idioma, "Actualizada: diciembre de 2026", "Updated: December 2026")}</p>
      <div className="mt-12 grid max-w-3xl gap-10">
        {lista.map((s) => (
          <section key={s.titulo}>
            <h2 className="text-2xl md:text-3xl">{s.titulo}</h2>
            {s.texto.map((x) => (
              <p key={x} className="mt-3 text-lg leading-relaxed">
                {x}
              </p>
            ))}
          </section>
        ))}
        <p className="text-lg leading-relaxed">
          {t(idioma, "Para cualquier solicitud:", "For any request:")}{" "}
          <a href={`mailto:${sitio.correo}`} className="text-jalea underline decoration-panal underline-offset-4 hover:text-reina">
            {sitio.correo}
          </a>
        </p>
      </div>
    </article>
  );
}

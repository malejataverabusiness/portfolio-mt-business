"use client";

import { useState } from "react";
import { t, type Idioma } from "@/lib/idioma";

// Formulario de contacto. Por ahora arma el correo y lo abre en el cliente de correo de quien escribe.
// PENDIENTE: guardar los mensajes en Supabase (panel del cotizador) cuando las variables estén en Vercel.
export function FormularioContacto({ idioma, correo }: { idioma: Idioma; correo: string }) {
  const [enviado, setEnviado] = useState(false);
  const tipos = [
    t(idioma, "Empleo (contrato)", "Job (contract)"),
    t(idioma, "Proyecto freelance", "Freelance project"),
    t(idioma, "Otro", "Other"),
  ];

  function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const nombre = String(d.get("nombre") ?? "").trim();
    const empresa = String(d.get("empresa") ?? "").trim();
    const asunto = `${String(d.get("tipo"))} · ${nombre}${empresa ? ` (${empresa})` : ""}`;
    const cuerpo = `${String(d.get("mensaje") ?? "")}\n\n${nombre}\n${String(d.get("correo") ?? "")}${empresa ? `\n${empresa}` : ""}`;
    window.location.href = `mailto:${correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
    setEnviado(true);
  }

  const campo = "mt-2 w-full rounded-2xl border border-panal bg-cera px-4 py-3 text-reina outline-none transition focus:border-reina/40";
  return (
    <form onSubmit={enviar} className="grid gap-5 rounded-[24px] border border-panal bg-cera/70 p-6 md:grid-cols-2 md:p-10">
      <div className="md:col-span-2">
        <p className="etiqueta">{t(idioma, "Formulario", "Form")}</p>
        <h2 className="mt-4 text-3xl md:text-4xl">
          {t(idioma, "Cuéntame tu ", "Tell me about your ")}
          <span className="enfasis">{t(idioma, "proyecto", "project")}</span>
        </h2>
      </div>
      <label className="text-sm text-sello">
        {t(idioma, "Nombre", "Name")}
        <input name="nombre" required autoComplete="name" className={campo} />
      </label>
      <label className="text-sm text-sello">
        {t(idioma, "Correo", "Email")}
        <input name="correo" type="email" required autoComplete="email" className={campo} />
      </label>
      <label className="text-sm text-sello">
        {t(idioma, "Empresa (opcional)", "Company (optional)")}
        <input name="empresa" autoComplete="organization" className={campo} />
      </label>
      <label className="text-sm text-sello">
        {t(idioma, "Tipo de contacto", "What is it about")}
        <select name="tipo" className={campo} defaultValue={tipos[0]}>
          {tipos.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label className="text-sm text-sello md:col-span-2">
        {t(idioma, "Mensaje", "Message")}
        <textarea name="mensaje" required rows={5} className={`${campo} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-4 md:col-span-2">
        <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-reina px-6 py-3 text-[15px] text-cera transition hover:bg-jalea hover:shadow-[inset_0_-1px_0_0_var(--nectar)]">
          <span className="material-symbols-outlined text-[20px]" aria-hidden>
            send
          </span>
          {t(idioma, "Enviar", "Send")}
        </button>
        {enviado && (
          <p role="status" className="text-sm text-sello">
            {t(idioma, "Se abrió tu correo con el mensaje listo para enviar.", "Your email app opened with the message ready to send.")}
          </p>
        )}
      </div>
    </form>
  );
}

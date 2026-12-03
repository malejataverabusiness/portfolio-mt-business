"use client";

import Image from "next/image";
import { directo } from "@/components/sitio/directo";
import Link from "next/link";
import { useMemo, useState } from "react";
import clsx from "clsx";
import type { Proyecto, Tipo } from "@/content/trabajo";
import { IconoPanal } from "./IconoPanal";

type Props = {
  proyectos: Proyecto[];
  tipos: { id: Tipo; nombre: string }[];
};

type Vista = "tarjetas" | "galeria";

function normalizar(t: string) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function IndiceTrabajo({ proyectos, tipos }: Props) {
  const [tipo, setTipo] = useState<Tipo | "todo">("todo");
  const [busqueda, setBusqueda] = useState("");
  const [vista, setVista] = useState<Vista>("tarjetas");

  const visibles = useMemo(() => {
    const q = normalizar(busqueda.trim());
    return proyectos.filter(
      (p) =>
        (tipo === "todo" || p.tipo === tipo) &&
        (!q || normalizar(`${p.nombre} ${p.categoria} ${p.resumen}`).includes(q)),
    );
  }, [proyectos, tipo, busqueda]);

  const conteo = (t: Tipo | "todo") => (t === "todo" ? proyectos.length : proyectos.filter((p) => p.tipo === t).length);

  return (
    <div>
      {/* Controles */}
      <div className="flex flex-col gap-5 border-y border-panal py-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filtrar por tipo" className="flex flex-wrap gap-2">
          {([{ id: "todo", nombre: "Todo" }, ...tipos] as const).map((t) => {
            const activo = tipo === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={activo}
                onClick={() => setTipo(t.id)}
                className={clsx(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  activo ? "border-reina bg-reina text-cera" : "border-panal bg-cera text-reina hover:border-nectar",
                )}
              >
                {t.nombre} <span className={activo ? "text-flor" : "text-sello"}>{conteo(t.id)}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <label className="relative flex-1 lg:w-64 lg:flex-none">
            <span className="sr-only">Buscar proyecto</span>
            <span
              className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-sello"
              aria-hidden
            >
              search
            </span>
            <input
              id="buscar-trabajo"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar: e-commerce, marca, app…"
              className="w-full rounded-full border border-panal bg-cera py-2 pl-10 pr-4 text-sm text-tinta placeholder:text-sello/70 focus:border-reina focus:outline-none"
            />
          </label>
          <div role="group" aria-label="Vista" className="flex rounded-full border border-panal bg-cera p-1">
            {(
              [
                ["tarjetas", "grid_view", "Tarjetas"],
                ["galeria", "photo_library", "Galería"],
              ] as const
            ).map(([v, icono, nombre]) => (
              <button
                key={v}
                type="button"
                aria-pressed={vista === v}
                aria-label={nombre}
                title={nombre}
                onClick={() => setVista(v)}
                className={clsx(
                  "grid size-9 place-items-center rounded-full transition-colors",
                  vista === v ? "bg-flor text-reina" : "text-sello hover:text-reina",
                )}
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden>
                  {icono}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-sello" aria-live="polite">
        {visibles.length === 1 ? "1 proyecto" : `${visibles.length} proyectos`}
      </p>

      {visibles.length === 0 ? (
        <div className="mt-10 grid justify-items-center gap-3 rounded-[20px] border border-dashed border-panal p-12 text-center">
          <IconoPanal icono="search_off" />
          <p className="text-reina">No encontré proyectos con “{busqueda}”.</p>
          <button type="button" onClick={() => { setBusqueda(""); setTipo("todo"); }} className="border-b border-panal pb-0.5 text-sm text-reina hover:border-nectar">
            Ver todo el trabajo
          </button>
        </div>
      ) : vista === "tarjetas" ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((p) => (
            <li key={p.slug}>
              <Tarjeta p={p} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-6 columns-2 gap-4 md:columns-3 lg:columns-4">
          {visibles.map((p) => (
            <li key={p.slug} className="mb-4 break-inside-avoid">
              <Link href={p.href} className="group relative block overflow-hidden rounded-2xl border border-panal bg-flor">
                {p.imagen ? (
                  <Image src={p.imagen} unoptimized={directo(p.imagen)} alt={p.nombre} width={600} height={470} sizes="(min-width:1024px) 280px, 50vw" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]" />
                ) : (
                  <div className="grid aspect-[4/3] place-items-center"><IconoPanal icono="hive" /></div>
                )}
                <span className="absolute inset-x-2 bottom-2 translate-y-1 rounded-xl bg-cera/90 px-3 py-2 text-[13px] text-reina opacity-0 backdrop-blur transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {p.nombre}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Tarjeta({ p }: { p: Proyecto }) {
  return (
    <Link
      href={p.href}
      className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-panal bg-cera transition-colors hover:border-nectar"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-flor">
        {p.imagen ? (
          <Image
            src={p.imagen}
            unoptimized={directo(p.imagen)}
            alt={p.nombre}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full place-items-center gap-2 p-6 text-center">
            <div className="grid justify-items-center gap-2">
              <IconoPanal icono="hive" />
              {p.pendiente && <span className="text-xs text-sello">{p.pendiente}</span>}
            </div>
          </div>
        )}
        {p.caso && (
          <span className="absolute left-3 top-3 rounded-full bg-cera/90 px-3 py-1 text-[11px] font-medium uppercase tracking-[.14em] text-reina backdrop-blur">
            Caso completo
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-6">
        <p className="etiqueta !text-[11px]">{p.categoria}</p>
        <h3 className="text-xl">{p.nombre}</h3>
        <p className="text-[15px] leading-relaxed">{p.resumen}</p>
      </div>
    </Link>
  );
}

"use client";

import Image from "next/image";
import { directo } from "@/components/sitio/directo";
import { Enlace as Link, useIdioma } from "@/components/sitio/Enlace";
import { t as tr } from "@/lib/idioma";
import { useMemo, useState } from "react";
import clsx from "clsx";
import type { Proyecto, Tipo } from "@/content/trabajo";
import { IconoPanal } from "./IconoPanal";
import { TarjetaProyecto as Tarjeta } from "./TarjetaProyecto";

type Props = {
  proyectos: Proyecto[];
  tipos: { id: Tipo; nombre: string }[];
};

type Vista = "tarjetas" | "galeria";

function normalizar(t: string) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function IndiceTrabajo({ proyectos, tipos }: Props) {
  const idioma = useIdioma();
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
        <div role="group" aria-label={tr(idioma, "Filtrar por tipo", "Filter by type")} className="flex flex-wrap gap-2">
          {([{ id: "todo", nombre: tr(idioma, "Todo", "All") }, ...tipos] as const).map((t) => {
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
            <span className="sr-only">{tr(idioma, "Buscar proyecto", "Search projects")}</span>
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
              placeholder={tr(idioma, "Buscar: e-commerce, marca, app…", "Search: e-commerce, brand, app…")}
              className="w-full rounded-full border border-panal bg-cera py-2 pl-10 pr-4 text-sm text-tinta placeholder:text-sello/70 focus:border-reina focus:outline-none"
            />
          </label>
          <div role="group" aria-label={tr(idioma, "Vista", "View")} className="flex rounded-full border border-panal bg-cera p-1">
            {(
              [
                ["tarjetas", "grid_view", tr(idioma, "Tarjetas", "Cards")],
                ["galeria", "photo_library", tr(idioma, "Galería", "Gallery")],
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
        {visibles.length === 1 ? tr(idioma, "1 proyecto", "1 project") : `${visibles.length} ${tr(idioma, "proyectos", "projects")}`}
      </p>

      {visibles.length === 0 ? (
        <div className="mt-10 grid justify-items-center gap-3 rounded-[20px] border border-dashed border-panal p-12 text-center">
          <IconoPanal icono="search_off" />
          <p className="text-reina">{tr(idioma, "No encontré proyectos con", "No projects match")} “{busqueda}”.</p>
          <button type="button" onClick={() => { setBusqueda(""); setTipo("todo"); }} className="border-b border-panal pb-0.5 text-sm text-reina hover:border-nectar">
            {tr(idioma, "Ver todo el trabajo", "See all work")}
          </button>
        </div>
      ) : vista === "tarjetas" ? (
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {visibles.map((p) => (
            <li key={p.slug} className="min-w-0">
              <Tarjeta p={p} compacta />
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

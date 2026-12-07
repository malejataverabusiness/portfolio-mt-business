"use client";

// SOLO PARA REVISAR: alterna entre el menú actual y las tres direcciones propuestas.
// ?menu=actual|a|b|c en la URL, o los botones flotantes. No va a producción.
import { useEffect, useState } from "react";
import clsx from "clsx";
import { MenuBarra } from "./MenuBarra";
import { MenuIndice } from "./MenuIndice";
import { MenuVitrina } from "./MenuVitrina";

const opciones = [
  { id: "actual", nombre: "Actual" },
  { id: "a", nombre: "A · Vitrina" },
  { id: "b", nombre: "B · Índice" },
  { id: "c", nombre: "C · Barra viva" },
] as const;
type Id = (typeof opciones)[number]["id"];

export function MenuPrueba({ actual, total }: { actual: React.ReactNode; total: number }) {
  const [menu, setMenu] = useState<Id>("actual");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("menu") as Id | null;
    const guardado = localStorage.getItem("menu-prueba") as Id | null;
    const elegido = q ?? guardado;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- solo lectura inicial del navegador
    if (elegido && opciones.some((o) => o.id === elegido)) setMenu(elegido);
  }, []);
  const elegir = (id: Id) => {
    setMenu(id);
    localStorage.setItem("menu-prueba", id);
  };
  return (
    <>
      {menu === "actual" && actual}
      {menu === "a" && <MenuVitrina total={total} />}
      {menu === "b" && <MenuIndice />}
      {menu === "c" && <MenuBarra />}
      <div data-prueba-menu className="fixed bottom-24 right-3 z-50 flex flex-col gap-1 rounded-2xl border border-panal bg-cera/95 p-1.5 text-[12px] shadow-lg md:bottom-4">
        {opciones.map((o) => (
          <button key={o.id} type="button" onClick={() => elegir(o.id)} className={clsx("rounded-xl px-3 py-1.5 text-left", menu === o.id ? "bg-reina text-cera" : "text-reina hover:bg-flor")}>
            {o.nombre}
          </button>
        ))}
      </div>
    </>
  );
}

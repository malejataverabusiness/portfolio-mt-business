"use client";

import { useEffect, useState } from "react";

// Ventana de código que se escribe sola, letra por letra, y cambia de fragmento.
type Token = [texto: string, tono: "tag" | "valor" | "base"];
const fragmentosEs: Token[][] = [
  [["<DesignEngineer", "tag"], ["\n  desde=", "base"], ['"2012"', "valor"], ["\n  oficios=", "base"], ["{3}", "valor"], ["\n/>", "tag"]],
  [["const ", "tag"], ["oficios", "base"], [" = [\n  ", "base"], ['"diseño"', "valor"], [",\n  ", "base"], ['"código"', "valor"], [",\n  ", "base"], ['"historia"', "valor"], ["\n];", "base"]],
  [["<Colmena", "tag"], ["\n  celdas=", "base"], ["{oficios}", "valor"], ["\n  reina=", "base"], ['"una"', "valor"], ["\n/>", "tag"]],
];
const fragmentosEn: Token[][] = [
  [["<DesignEngineer", "tag"], ["\n  since=", "base"], ['"2012"', "valor"], ["\n  crafts=", "base"], ["{3}", "valor"], ["\n/>", "tag"]],
  [["const ", "tag"], ["crafts", "base"], [" = [\n  ", "base"], ['"design"', "valor"], [",\n  ", "base"], ['"code"', "valor"], [",\n  ", "base"], ['"story"', "valor"], ["\n];", "base"]],
  [["<Hive", "tag"], ["\n  cells=", "base"], ["{crafts}", "valor"], ["\n  queen=", "base"], ['"one"', "valor"], ["\n/>", "tag"]],
];
const total = (f: Token[]) => f.reduce((n, [t]) => n + t.length, 0);
const colores = { tag: "text-[#f6c6d7]", valor: "text-[#efdce1]", base: "" };

export function VentanaCodigo({ idioma = "es" }: { idioma?: "es" | "en" }) {
  const fragmentos = idioma === "en" ? fragmentosEn : fragmentosEs;
  const [i, setI] = useState(0);
  const [n, setN] = useState(total(fragmentos[0]));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frag = 0;
    let letras = 0;
    let borrando = false;
    let espera = 0;
    setN(0);
    const id = window.setInterval(() => {
      if (espera > 0) return void espera--;
      const largo = total(fragmentos[frag]);
      if (!borrando) {
        letras++;
        if (letras >= largo) { borrando = true; espera = 55; }
      } else {
        letras = Math.max(0, letras - 3);
        if (letras === 0) { borrando = false; frag = (frag + 1) % fragmentos.length; setI(frag); espera = 6; }
      }
      setN(letras);
    }, 55);
    return () => window.clearInterval(id);
  }, [fragmentos]);

  let resto = n;
  return (
    <code className="block min-h-[6.6em] whitespace-pre font-mono" aria-label={idioma === "en" ? "DesignEngineer since 2012, crafts: design, code and story" : "DesignEngineer desde 2012, oficios: diseño, código e historia"}>
      <span aria-hidden>
        {fragmentos[i].map(([t, tono], k) => {
          const visible = t.slice(0, Math.max(0, resto));
          resto -= t.length;
          return visible ? <span key={k} className={colores[tono]}>{visible}</span> : null;
        })}
        <span className="cursor-codigo ml-px inline-block h-[1.05em] w-[7px] translate-y-[2px] bg-[#f6c6d7]" />
      </span>
    </code>
  );
}

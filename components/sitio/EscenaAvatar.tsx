"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Abeja } from "./Abeja";

// Escena por capas: María (muñeca 3D) fundida con el fondo y objetos que flotan alrededor.
// La sección se queda fija mientras se hace scroll; los objetos salen desde detrás de ella,
// cada uno a su velocidad, y al subir vuelven a su lugar (la animación va ligada al scroll).
// Con "reducir movimiento" se ve la composición final, quieta.

export type Objeto =
  | { tipo: "icono"; icono: string; etiqueta?: string }
  | { tipo: "tarjeta"; titulo: string; lineas?: number; icono?: string }
  | { tipo: "chip"; texto: string; icono?: string }
  | { tipo: "hexagono"; relleno?: boolean }
  | { tipo: "colores" }
  | { tipo: "abeja" }
  | { tipo: "codigo"; texto: string }
  // Objeto 3D recortado (MacBook Air oro rosa, joyas, etc.). ancho en px de escritorio.
  | { tipo: "imagen"; src: string; ancho: number; sombra?: boolean }
  // Panel de interfaz en vidrio con texto real del tema de la página.
  | { tipo: "panel"; titulo: string; detalle?: string; items: string[]; icono?: string };

export type Capa = {
  objeto: Objeto;
  // Posición final, en % del escenario (centro del objeto).
  x: number;
  y: number;
  // Más profundidad = se mueve más y se ve más grande/cerca.
  profundidad: number;
  giro?: number;
  ancho?: number;
};

type Props = {
  avatar: string;
  // Punto horizontal (%) que se conserva cuando la escena se recorta en pantallas angostas.
  foco?: number;
  // Imagen vertical de cuerpo completo (no se recorta ni se desvanece): ancho/alto en px.
  completa?: { ancho: number; alto: number };
  alt: string;
  capas: Capa[];
  // Ya no se muestra (a María no le gustan textos bajo la imagen); se conserva por compatibilidad.
  leyenda?: string;
};

export function EscenaAvatar({ avatar, foco = 50, alt, capas, completa }: Props) {
  const zona = useRef<HTMLElement>(null);
  const quieto = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: zona, offset: ["start end", "end start"] });
  // Suaviza el scroll para que el movimiento se sienta como en Apple, sin saltos.
  const p = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.3 });

  const escala = useTransform(p, [0, 0.2, 0.95], [0.95, 1, 1.03]);
  const subir = useTransform(p, [0, 0.2, 0.95], [30, 0, -24]);
  const halo = useTransform(p, [0, 0.2], [0.4, 1]);
  const pixelesY = useTransform(p, [0, 1], ["6%", "-10%"]);
  // Mouse: cada capa se corre un poco según su profundidad (efecto de profundidad al mover el cursor).
  const mxBase = useMotionValue(0);
  const myBase = useMotionValue(0);
  const mx = useSpring(mxBase, { stiffness: 120, damping: 18 });
  const my = useSpring(myBase, { stiffness: 120, damping: 18 });
  const mover = (e: React.PointerEvent<HTMLDivElement>) => {
    if (quieto || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mxBase.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    myBase.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const soltar = () => {
    mxBase.set(0);
    myBase.set(0);
  };

  return (
    // Antes la escena se quedaba fija 115–125vh y dejaba mucho vacío arriba y abajo (sobre todo en celular).
    // Ahora ocupa solo su propio alto; la animación sigue ligada al scroll mientras pasa por la pantalla.
    <section ref={zona} aria-label={alt} className="escena-avatar relative overflow-hidden py-4 md:py-6">
      <div className="flex items-center justify-center">
        <div onPointerMove={mover} onPointerLeave={soltar} className="relative aspect-[4/5] w-[94vw] max-w-[520px] md:aspect-[16/9] md:w-[min(92vw,1280px,140dvh)] md:max-w-none">
          {/* Halo suave detrás: funde la figura con el fondo del sitio */}
          <motion.div aria-hidden style={quieto ? undefined : { opacity: halo }} className="escena-halo absolute inset-0" />

          <motion.div aria-hidden style={quieto ? undefined : { y: pixelesY }} className="absolute inset-0">
            <PixelesHolo />
          </motion.div>

          {capas
            .filter((c) => c.profundidad < 0)
            .map((c, i) => (
              <CapaFlotante key={`a${i}`} capa={c} p={p} mx={mx} my={my} quieto={!!quieto} indice={i} />
            ))}

          <motion.div
            style={quieto ? undefined : { scale: escala, y: subir }}
            className="absolute inset-0"
          >
            {completa ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                data-vive
                src={avatar}
                srcSet={`${avatar} ${completa.ancho}w, ${avatar.replace(".webp", "@2x.webp")} ${completa.ancho * 2}w`}
                sizes="(min-width: 768px) 46vh, 70vw"
                alt={alt}
                width={completa.ancho}
                height={completa.alto}
                className="escena-figura is-completa absolute bottom-[2%] h-[96%] w-auto max-w-none -translate-x-1/2"
                style={{ left: `${foco}%` }}
                draggable={false}
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img data-vive src={avatar} srcSet={`${avatar} 1680w, ${avatar.replace(".webp", "@2x.webp")} 3360w`} sizes="(min-width: 768px) min(92vw, 1280px), 210vw" alt={alt} width={1680} height={944} style={{ objectPosition: `${foco}% 100%` }} className="escena-figura size-full object-cover md:object-contain" draggable={false} />
            )}
          </motion.div>

          {capas
            .filter((c) => c.profundidad >= 0)
            .map((c, i) => (
              <CapaFlotante key={`d${i}`} capa={c} p={p} mx={mx} my={my} quieto={!!quieto} indice={i + 3} />
            ))}

        </div>
      </div>
    </section>
  );
}

function CapaFlotante({ capa, p, mx, my, quieto, indice }: { capa: Capa; p: MotionValue<number>; mx: MotionValue<number>; my: MotionValue<number>; quieto: boolean; indice: number }) {
  const cerca = 10 + Math.abs(capa.profundidad) * 18;
  const ratonX = useTransform(mx, (v) => v * cerca * Math.sign(capa.profundidad || 1));
  const ratonY = useTransform(my, (v) => v * cerca * 0.7 * Math.sign(capa.profundidad || 1));
  const prof = capa.profundidad;
  const fuerza = 0.6 + Math.abs(prof);
  // Empiezan juntos detrás de la figura (centro) y salen a su lugar; luego siguen derivando.
  const dx = 50 - capa.x;
  const dy = 55 - capa.y;
  const x = useTransform(p, [0.02, 0.2, 0.95], [`${dx * 1.6}%`, "0%", `${-dx * 0.25 * fuerza}%`]);
  const y = useTransform(p, [0.02, 0.2, 0.95], [`${dy * 1.6}%`, "0%", `${-28 * fuerza}%`]);
  const escala = useTransform(p, [0.02, 0.2], [0.4, 1]);
  const opacidad = useTransform(p, [0.02, 0.1], [0, 1]);
  const giro = useTransform(p, [0.02, 0.2, 0.95], [(capa.giro ?? 0) - 24, capa.giro ?? 0, (capa.giro ?? 0) + 10 * Math.sign(prof || 1)]);

  return (
    // Posición: en escritorio, centrada en (x, y). En celular se pega al borde más cercano
    // para no tapar la cara (ver .escena-capa en globals.css). Los paneles y tarjetas no salen en celular.
    <div
      className={["panel", "tarjeta", "codigo"].includes(capa.objeto.tipo) ? "escena-capa absolute hidden md:block" : "escena-capa absolute"}
      style={
        {
          "--x": `${capa.x}%`,
          "--xm": capa.x < 50 ? "3%" : "97%",
          "--txm": capa.x < 50 ? "0%" : "-100%",
          top: `${capa.y}%`,
          width: capa.ancho ? `${capa.ancho}%` : undefined,
          zIndex: prof < 0 ? 0 : 2,
        } as React.CSSProperties
      }
    >
    <motion.div
      style={{
        filter: prof < 0 ? `blur(${Math.min(3, -prof * 1.5)}px)` : undefined,
        ...(quieto ? { rotate: capa.giro ?? 0 } : { x, y, scale: escala, opacity: opacidad, rotate: giro }),
      }}
    >
      <motion.div style={quieto ? undefined : { x: ratonX, y: ratonY }}>
        <div className="escena-flota" style={{ animationDelay: `${-indice * 0.9}s`, animationDuration: `${5 + (indice % 3)}s` }}>
          {/* Al pasar el mouse: se acerca, gira un poco y rebota */}
          <motion.div
            whileHover={quieto ? undefined : { scale: 1.08, rotate: (indice % 2 ? 1 : -1) * 4, y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
            className="escena-reactivo"
          >
            <Pieza objeto={capa.objeto} />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
    </div>
  );
}

function Pieza({ objeto }: { objeto: Objeto }) {
  switch (objeto.tipo) {
    case "icono":
      return (
        <span className="escena-hex">
          <span className="material-symbols-outlined" aria-hidden>
            {objeto.icono}
          </span>
          {objeto.etiqueta && <span className="sr-only">{objeto.etiqueta}</span>}
        </span>
      );
    case "tarjeta":
      return (
        <div className="escena-vidrio escena-tarjeta">
          <p className="flex items-center gap-2 text-sm text-reina">
            {objeto.icono && (
              <span className="material-symbols-outlined text-[18px]" aria-hidden>
                {objeto.icono}
              </span>
            )}
            {objeto.titulo}
          </p>
          {Array.from({ length: objeto.lineas ?? 3 }).map((_, i) => (
            <i key={i} className="mt-2 block h-2 rounded-full bg-flor" style={{ width: `${92 - i * 18}%` }} />
          ))}
        </div>
      );
    case "chip":
      return (
        <span className="escena-vidrio escena-chip">
          {objeto.icono && (
            <span className="material-symbols-outlined text-[18px]" aria-hidden>
              {objeto.icono}
            </span>
          )}
          {objeto.texto}
        </span>
      );
    case "hexagono":
      return (
        <svg viewBox="0 0 100 115" className="w-16 md:w-20" aria-hidden>
          <path
            d="M50 2 L97 29 L97 86 L50 113 L3 86 L3 29 Z"
            fill={objeto.relleno ? "var(--flor)" : "none"}
            stroke="var(--sello)"
            strokeOpacity=".5"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      );
    case "colores":
      return (
        <span className="escena-vidrio flex gap-2 rounded-full p-2">
          {["#F9EFF1", "#EFDCE1", "#F49CBB", "#7A5A66", "#5A3A45"].map((c) => (
            <i key={c} className="block size-5 rounded-full ring-1 ring-black/5" style={{ background: c }} />
          ))}
        </span>
      );
    case "abeja":
      return <Abeja className="block w-14 drop-shadow-[0_6px_10px_rgba(46,34,38,.18)] md:w-16" />;
    case "codigo":
      return <code className="escena-vidrio escena-chip font-mono text-[13px]">{objeto.texto}</code>;
    case "imagen":
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={objeto.src}
          alt=""
          aria-hidden
          draggable={false}
          className="escena-objeto block h-auto max-w-none"
          style={{ width: `clamp(${Math.round(objeto.ancho * 0.45)}px, ${(objeto.ancho / 14).toFixed(1)}vw, ${objeto.ancho}px)` }}
        />
      );
    case "panel":
      return (
        <div className="escena-vidrio escena-panel">
          <p className="flex items-center gap-2">
            {objeto.icono && (
              <span className="escena-panel-hex" aria-hidden>
                <span className="material-symbols-outlined">{objeto.icono}</span>
              </span>
            )}
            <span className="font-[family-name:var(--font-prata)] text-[15px] leading-tight text-reina md:text-[17px]">{objeto.titulo}</span>
          </p>
          {objeto.detalle && <p className="mt-1 text-[12px] font-light text-sello">{objeto.detalle}</p>}
          <ul className="mt-3 space-y-1.5">
            {objeto.items.map((it) => (
              <li key={it} className="flex items-center gap-2 text-[12.5px] font-light text-tinta md:text-[13.5px]">
                <i aria-hidden className="block size-1.5 rotate-45 bg-[#F49CBB]" />
                {it}
              </li>
            ))}
          </ul>
        </div>
      );
  }
}

// Cuadritos holográficos del fondo del sitio: titilan detrás de la escena.
const PATRON = [
  "..xx.n....xx..",
  ".x.nx......x.n",
  "x.n........xx.",
  ".x..........x.",
  "..n........n..",
  ".x..........x.",
];
function PixelesHolo() {
  return (
    <div className="escena-pixeles absolute inset-[4%_2%_18%]">
      {PATRON.flatMap((fila, y) =>
        fila.split("").map((c, x) =>
          c === "." ? null : (
            <i
              key={`${x}-${y}`}
              className={c === "n" ? "is-nectar" : undefined}
              style={{ left: `${(x / (fila.length - 1)) * 100}%`, top: `${(y / (PATRON.length - 1)) * 100}%`, animationDelay: `${-((x * 7 + y * 13) % 11) * 0.45}s` }}
            />
          ),
        ),
      )}
    </div>
  );
}

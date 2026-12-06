"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// María en versión muñeca 3D acompaña el scroll.
// - Pantallas anchas (2xl): de cuerpo entero, fija en el margen derecho.
// - El resto (portátil, tablet, móvil): un círculo pequeño abajo a la derecha con el busto.
// La pose cambia según la sección visible: cada sección puede llevar data-avatar="pose".
// Sin data-avatar en la página, se usa la pose de la ruta. Con "reducir movimiento" no flota.

export const poses = ["inicio", "trabajo", "casos", "sobre-mi", "contacto"] as const;
export type Pose = (typeof poses)[number];

const esPose = (v: string | undefined | null): v is Pose => !!v && (poses as readonly string[]).includes(v);

function poseDeRuta(ruta: string): Pose {
  const r = ruta.replace(/^\/en(?=\/|$)/, "") || "/";
  if (r.startsWith("/trabajo")) return "casos";
  if (r.startsWith("/sobre-mi") || r.startsWith("/cv")) return "sobre-mi";
  if (r.startsWith("/contacto")) return "contacto";
  if (r.startsWith("/laboratorio")) return "trabajo";
  return "inicio";
}

export function AvatarCompania() {
  const ruta = usePathname();
  const [seccion, setSeccion] = useState<{ ruta: string; pose: Pose } | null>(null);
  const pose: Pose = seccion?.ruta === ruta ? seccion.pose : poseDeRuta(ruta);

  useEffect(() => {
    const base = poseDeRuta(ruta);
    const secciones = Array.from(document.querySelectorAll<HTMLElement>("main [data-avatar]"));
    if (!secciones.length) return;

    // La sección que cruza la línea a 45 % de la altura de la ventana manda.
    const elegir = () => {
      const linea = window.innerHeight * 0.45;
      let actual: Pose = base;
      for (const s of secciones) {
        if (s.getBoundingClientRect().top <= linea && esPose(s.dataset.avatar)) actual = s.dataset.avatar;
      }
      setSeccion({ ruta, pose: actual });
    };
    let marco = requestAnimationFrame(elegir);
    const alScroll = () => {
      cancelAnimationFrame(marco);
      marco = requestAnimationFrame(elegir);
    };
    window.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", alScroll);
    return () => {
      cancelAnimationFrame(marco);
      window.removeEventListener("scroll", alScroll);
      window.removeEventListener("resize", alScroll);
    };
  }, [ruta]);

  return (
    <div aria-hidden className="avatar-compania pointer-events-none fixed bottom-0 right-0 z-30 print:hidden">
      {/* Cuerpo entero (2xl) */}
      <div className="avatar-cuerpo hidden 2xl:block">
        <div className="avatar-flota">
          {poses.map((p) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={p}
              src={`/sitio/avatar/${p}.webp`}
              alt=""
              width={600}
              height={1256}
              loading={p === pose ? "eager" : "lazy"}
              decoding="async"
              data-pose={p}
            className={`avatar-pose ${p === pose ? "is-activa" : ""}`}
            />
          ))}
        </div>
      </div>
      {/* Busto en círculo (menos de 2xl) */}
      <div className="avatar-circulo 2xl:hidden">
        {poses.map((p) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={p}
            src={`/sitio/avatar/${p}.webp`}
            alt=""
            width={600}
            height={1256}
            loading="lazy"
            decoding="async"
            data-pose={p}
            className={`avatar-pose ${p === pose ? "is-activa" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}

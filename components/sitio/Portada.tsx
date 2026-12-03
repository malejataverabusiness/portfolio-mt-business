import Image from "next/image";
import { directo } from "./directo";

// Imagen de tarjeta con el mismo tratamiento para todos los proyectos:
// lámina sobre fondo Flor, esquinas y sombra iguales, sin importar de dónde venga la imagen.

export function Portada({
  src,
  alt,
  sizes,
  className = "aspect-[4/3]",
  prioridad = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  prioridad?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-flor ${className}`}>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,var(--cera),transparent_65%)]" />
      <div className="absolute inset-[6%] overflow-hidden rounded-[14px] bg-cera shadow-[0_22px_38px_-26px_rgba(46,34,38,.55)] ring-1 ring-panal transition-transform duration-500 ease-out group-hover:-translate-y-1">
        <Image src={src} unoptimized={directo(src)} alt={alt} fill sizes={sizes} priority={prioridad} className="object-cover object-top" />
      </div>
    </div>
  );
}

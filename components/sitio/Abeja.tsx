/* eslint-disable @next/next/no-img-element */
// La abeja reina con las alas por separado para que aleteen. Decorativa.
export function Abeja({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`abeja inline-block aspect-[360/236] ${className}`}>
      <img src="/marca/ala-izq.webp" alt="" className="ala ala-izq absolute inset-0 size-full" />
      <img src="/marca/ala-der.webp" alt="" className="ala ala-der absolute inset-0 size-full" />
      <img src="/marca/abeja-cuerpo.webp" alt="" className="absolute inset-0 size-full" />
    </span>
  );
}

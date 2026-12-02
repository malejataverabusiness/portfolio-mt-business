"use client";

import { useEffect, useState } from "react";

// Hora local de María (Medellín, GMT-5), en vivo.
export function HoraMedellin() {
  const [hora, setHora] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("es-CO", {
      timeZone: "America/Bogota",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const actualizar = () => setHora(fmt.format(new Date()));
    actualizar();
    const id = setInterval(actualizar, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <time suppressHydrationWarning className="tabular-nums">
      {hora ?? "—"}
    </time>
  );
}

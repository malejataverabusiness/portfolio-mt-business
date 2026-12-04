"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { idiomaDeRuta, ruta, type Idioma } from "@/lib/idioma";

// Idioma de la página actual, para componentes de cliente.
export function useIdioma(): Idioma {
  return idiomaDeRuta(usePathname() ?? "/");
}

// Link que mantiene el idioma de la página: en /en/... los enlaces internos van a /en/...
export function Enlace({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const idioma = useIdioma();
  return <Link href={ruta(idioma, href)} {...props} />;
}

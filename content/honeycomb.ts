import type { Paso } from "@/components/sitio/PasosProceso";
import { mezclar, type Idioma } from "@/lib/idioma";
import { abejaEn, aplicacionesEn, conceptoEn, direccionesEn, movimientoEn, paletasEn, reglasColorEn, tiposEn, usosColorEn } from "./en/honeycomb";

// Proceso de Honeycomb, el sistema de marca de mtb labs 2027.
// Láminas tomadas de las rondas de revisión con María (noviembre 2026).

const h = "/sitio/honeycomb";

export const concepto = [
  { icono: "hive", titulo: "Colmena", texto: "Orden y estructura. Cada oficio es una celda y todas encajan en la misma pieza." },
  { icono: "crown", titulo: "Abeja reina", texto: "Una sola persona que lleva el producto de la idea a producción." },
  { icono: "science", titulo: "Laboratorio", texto: "Probar, prototipar y medir antes de dar algo por terminado." },
  { icono: "person", titulo: "Una persona", texto: "La marca tiene cara y voz propias. No es una agencia." },
];

export const direcciones: Paso[] = [
  {
    id: "dir-herencia",
    etiqueta: "Herencia táctil",
    titulo: "Herencia táctil",
    texto: "Papel, grabado y objetos físicos. Cálida y artesanal, con la abeja como sello de imprenta.",
    src: `${h}/dir-herencia.webp`, ancho: 1800, alto: 1564,
    alt: "Lámina de la dirección Herencia táctil: sitio, papelería y empaques en rosa empolvado",
  },
  {
    id: "dir-editorial",
    etiqueta: "Editorial audaz",
    titulo: "Editorial audaz",
    texto: "Tipografía gigante y bloques de color profundo. Mucha presencia, pero le quitaba aire al trabajo.",
    src: `${h}/dir-editorial.webp`, ancho: 1800, alto: 1564,
    alt: "Lámina de la dirección Editorial audaz con la palabra cuento en gran tamaño",
  },
  {
    id: "dir-laboratorio",
    etiqueta: "Laboratorio digital",
    titulo: "Laboratorio digital",
    texto: "La abeja como espécimen de estudio, fichas técnicas y una ventana de código sobre la portada.",
    src: `${h}/dir-laboratorio.webp`, ancho: 1800, alto: 1588,
    alt: "Lámina de la dirección Laboratorio digital con la abeja grabada y una ventana de código",
  },
  {
    id: "dir-limpia",
    etiqueta: "Limpia, estilo Apple",
    titulo: "Limpia, estilo Apple",
    texto: "Mucho aire, superficies planas, vidrio y degradados suaves. Los píxeles quedan solo como detalle delicado.",
    nota: "La línea final toma lo limpio de esta dirección y la ventana de código del laboratorio.",
    src: `${h}/dir-limpia.webp`, ancho: 1800, alto: 1656,
    alt: "Lámina de la dirección Limpia estilo Apple con retrato, ventana de código y piezas",
  },
];

export const abeja: Paso[] = [
  {
    id: "abeja-v1",
    etiqueta: "v1",
    titulo: "Del grabado al vector",
    texto: "La abeja ya vivía en muchas piezas, así que había que redibujarla en curvas editables sin cambiar su silueta, su ancho ni su alto.",
    nota: "Corona plana, patas sin forma y antenas mal articuladas. Se volvió a dibujar.",
    src: `${h}/abeja-v1.webp`, ancho: 1800, alto: 1342,
    alt: "Comparación entre la abeja original y la primera versión en vector",
  },
  {
    id: "abeja-v3",
    etiqueta: "v3",
    titulo: "Grosores con intención",
    texto: "Trazos finos y gruesos según la parte del cuerpo, y la corona con su forma original: remate, volutas, perlas y arcos dobles.",
    nota: "Pedí que se viera igual al grabado original: solo trazos, sin rellenos ni degradados.",
    src: `${h}/abeja-v3.webp`, ancho: 1800, alto: 1367,
    alt: "Tercera versión de la abeja con grosores de trazo variables",
  },
  {
    id: "abeja-v4",
    etiqueta: "v4",
    titulo: "Como un grabado",
    texto: "El tono sale de la densidad de los pelitos. Bandas curvas en el abdomen, alas calcadas del original y patas completas con tarsos de tres segmentos.",
    nota: "Corona asentada sobre la cabeza y alas con todas las venas unidas.",
    src: `${h}/abeja-v4.webp`, ancho: 1800, alto: 1367,
    alt: "Cuarta versión de la abeja en trazos tipo grabado",
  },
  {
    id: "abeja-v6",
    etiqueta: "v6",
    titulo: "Fiel al original",
    texto: "Solo cuatro bandas oscuras, como en el grabado, y la corona sombreada completa con sus cintas claras. Aquí se aprobó el dibujo.",
    nota: "La regla que quedó: copiar el original con fidelidad y no inventar elementos.",
    src: `${h}/abeja-v6.webp`, ancho: 1800, alto: 1392,
    alt: "Sexta versión de la abeja, fiel al grabado original",
  },
  {
    id: "abeja-color",
    etiqueta: "Color",
    titulo: "Color dentro del trazo",
    texto: "Tres opciones de color aplicadas a los mismos trazos, separando pelitos oscuros y claros por tono. Sin rellenos ni degradados.",
    nota: "El cuerpo en el tono más oscuro, alas y antenas en un tono medio, y nada de rosa en la abeja.",
    src: `${h}/abeja-color.webp`, ancho: 1800, alto: 1401,
    alt: "Tres opciones de color para la abeja en trazos",
  },
  {
    id: "abeja-v9",
    etiqueta: "v9 aprobada",
    titulo: "La abeja reina",
    texto: "Cuerpo, patas, corona y ojos en Tinta; alas y antenas en Sello; los detalles pequeños de la corona en Cera. Contraste alto y ningún rosa.",
    src: `${h}/abeja-v9.webp`, ancho: 1800, alto: 1451,
    alt: "Versión final aprobada de la abeja reina en color",
  },
];

export const colores = [
  { nombre: "Pétalo", hex: "#F9EFF1", uso: "Fondo", var: "--petalo" },
  { nombre: "Cera", hex: "#FDF8F9", uso: "Tarjetas", var: "--cera" },
  { nombre: "Flor", hex: "#EFDCE1", uso: "Bloques", var: "--flor" },
  { nombre: "Panal", hex: "#ECD6DD", uso: "Líneas de 1 px", var: "--panal" },
  { nombre: "Sello", hex: "#7A5A66", uso: "Etiquetas", var: "--sello", oscuro: true },
  { nombre: "Jalea Real", hex: "#835262", uso: "Énfasis", var: "--jalea", oscuro: true },
  { nombre: "Reina", hex: "#5A3A45", uso: "Títulos y botones", var: "--reina", oscuro: true },
  { nombre: "Tinta", hex: "#2E2226", uso: "Texto y abeja", var: "--tinta", oscuro: true },
];

export const reglasColor = {
  si: ["Una sola familia, tono sobre tono", "Fondo Pétalo, nunca blanco puro", "Botones en Reina", "Néctar solo en detalles pequeños y hovers"],
  nunca: ["Botones o textos rosados", "Dorado, café, azul, verde o gris", "Mezclar tonos cálidos y fríos", "Líneas de más de 1 px"],
};

export const paletas = [
  { src: `${h}/paletas-1.webp`, ancho: 1800, alto: 1549, alt: "Primera ronda: cuatro paletas en vino y rosa" },
  { src: `${h}/paletas-2.webp`, ancho: 1800, alto: 1734, alt: "Segunda ronda: paletas en rosa empolvado, una sola familia" },
];

export const tipos = [
  { rol: "Títulos", fuente: "Prata", regla: "La palabra de énfasis va en la misma Prata, en Jalea Real." },
  { rol: "Subtítulos", fuente: "Italiana", regla: "Solo desde 24 px. Como título no se lee bien." },
  { rol: "Texto", fuente: "Jost Light", regla: "Cuerpo de lectura, con interlineado amplio." },
  { rol: "Etiquetas", fuente: "Jost Medium", regla: "En mayúsculas y con espaciado, en Sello." },
];

export const iconos = ["hive", "code", "draw", "movie", "campaign", "science", "insights", "smartphone"];

export const aplicaciones = [
  { src: `${h}/app-web.webp`, ancho: 1800, alto: 1468, alt: "Aplicación del sistema en el sitio web", pie: "Sitio web: el mismo sistema que estás viendo." },
  { src: `${h}/app-redes.webp`, ancho: 1800, alto: 1292, alt: "Aplicación del sistema en LinkedIn e Instagram", pie: "Redes: portadas, carruseles y publicaciones." },
];

export const movimiento = [
  { nombre: "Aparecer", detalle: "Los bloques suben y se aclaran al entrar en pantalla, uno detrás de otro." },
  { nombre: "Panal que se dibuja", detalle: "Las celdas se trazan siguiendo el avance del scroll." },
  { nombre: "Vuelo", detalle: "La abeja aletea y recorre la página mientras bajas." },
  { nombre: "Código que se escribe", detalle: "La ventana de la portada se escribe sola, letra por letra." },
];

// Todo el caso en el idioma pedido.
export function honeycombDe(idioma: Idioma) {
  const en = idioma === "en";
  return {
    concepto: mezclar(idioma, concepto, conceptoEn),
    direcciones: mezclar(idioma, direcciones, direccionesEn),
    abeja: mezclar(idioma, abeja, abejaEn),
    colores: en ? colores.map((c, i) => ({ ...c, uso: usosColorEn[i] })) : colores,
    reglasColor: en ? reglasColorEn : reglasColor,
    paletas: en ? paletas.map((p, i) => ({ ...p, alt: paletasEn[i] })) : paletas,
    tipos: mezclar(idioma, tipos, tiposEn),
    aplicaciones: mezclar(idioma, aplicaciones, aplicacionesEn),
    movimiento: mezclar(idioma, movimiento, movimientoEn),
    iconos,
  };
}

import { Archivo, Big_Shoulders, JetBrains_Mono } from "next/font/google";

// Tipografías de los wireframes de petitedriver.com (solo se cargan en ese caso).
export const bigShoulders = Big_Shoulders({ weight: "variable", axes: ["opsz"], subsets: ["latin"], display: "swap" });
export const jetbrains = JetBrains_Mono({ weight: ["400", "500"], subsets: ["latin"], display: "swap" });
export const archivo = Archivo({ weight: ["400", "600"], subsets: ["latin"], display: "swap" });

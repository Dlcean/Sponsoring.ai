import { Bebas_Neue, Fraunces, Inter, Nunito, Oswald, Playfair_Display, Space_Grotesk } from "next/font/google";

// Police de l'interface
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

// Polices des templates de personnalité (aperçus web)
export const bebasNeue = Bebas_Neue({ subsets: ["latin"], weight: "400", variable: "--font-bebas", display: "swap" });
export const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
export const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
export const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald", display: "swap" });
export const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const fontVariables = [inter, spaceGrotesk, bebasNeue, playfair, fraunces, oswald, nunito]
  .map((f) => f.variable)
  .join(" ");

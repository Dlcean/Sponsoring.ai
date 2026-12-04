import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/ui/sonner";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "sponsoring.ai · Ton dossier de sponsoring en 10 minutes",
    template: "%s · sponsoring.ai",
  },
  description:
    "Génère un dossier de sponsoring professionnel (PDF + slides) à partir de tes photos et de ton palmarès, guidé de A à Z.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={fontVariables}>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}

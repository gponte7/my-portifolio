import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const title = "Guilherme Ponte | Desenvolvedor de Software";
const description =
  "Portfólio de Guilherme Ponte, desenvolvedor de software com foco em front-end, React, Next.js e TypeScript.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/hero.png"], type: "website" },
  twitter: { card: "summary_large_image", title, description, images: ["/hero.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["cyrillic", "latin"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["cyrillic", "latin"], variable: "--font-cormorant", display: "swap" });

export const metadata: Metadata = {
  title: "PROFI — маникюр и педикюр в Новосибирске",
  description: "PROFI — студия маникюра и педикюра на ул. Динамовцев, 14. Аккуратная эстетика, внимательный сервис и запись без лишних шагов.",
  keywords: ["маникюр Новосибирск", "педикюр Новосибирск", "PROFI", "Динамовцев 14"],
  openGraph: {
    title: "PROFI — маникюр и педикюр в Новосибирске",
    description: "Красивые руки и ноги без спешки. Запишитесь в PROFI.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body className={`${inter.variable} ${cormorant.variable}`}>{children}</body></html>;
}
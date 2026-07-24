import type { Metadata } from "next";
import { Sora, DM_Sans, Playfair_Display } from "next/font/google";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import WhatsAppFloat from "../components/layout/WhatsAppFloat";
import "./globals.css";
import "./home.css";
import "./sobre.css";
import "./blog.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lavanderia 5 Estrelas",
  description:
    "Lavanderia 5 Estrelas — Cuidado profissional com suas roupas. Lavagem, secagem e passadoria com qualidade superior em Areado, MG.",
  openGraph: {
    title: "Lavanderia 5 Estrelas",
    description: "Cuidado profissional com suas roupas. Calcule o valor agora.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${dmSans.variable} ${playfair.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { M_PLUS_Rounded_1c, Nunito_Sans } from "next/font/google";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import WhatsAppFloat from "../components/layout/WhatsAppFloat";
import "./globals.css";
import "./home.css";
import "./sobre.css";
import "./blog.css";

const rounded = M_PLUS_Rounded_1c({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-rounded",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lavanderia 5 Estrelas | Coleta e entrega em Areado, MG",
  description:
    "Buscamos, lavamos, passamos e entregamos sua roupa em Areado, MG. Veja o preço de cada peça, monte seu pedido e envie pelo WhatsApp.",
  openGraph: {
    title: "Lavanderia 5 Estrelas",
    description: "Buscamos, lavamos, passamos e entregamos sua roupa em Areado, MG.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1769c4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${rounded.variable} ${nunitoSans.variable}`}>
      <body>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

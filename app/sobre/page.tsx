import type { Metadata } from "next";
import PageHero from "../../components/sobre/PageHero";
import StatsStrip from "../../components/sobre/StatsStrip";
import History from "../../components/sobre/History";
import Team from "../../components/sobre/Team";
import Values from "../../components/sobre/Values";
import Certifications from "../../components/sobre/Certifications";
import FirstOrder from "../../components/home/FirstOrder";

export const metadata: Metadata = {
  title: "Sobre nós | Lavanderia 5 Estrelas",
  description:
    "Conheça a história e a equipe da Lavanderia 5 Estrelas: 8 anos cuidando da roupa das famílias de Areado, MG.",
  openGraph: {
    title: "Sobre nós | Lavanderia 5 Estrelas",
    description: "A história e as pessoas por trás da lavanderia de Areado, MG.",
  },
};

export default function SobrePage() {
  return (
    <>
      <PageHero />
      <StatsStrip />
      <History />
      <Team />
      <Values />
      <Certifications />
      <FirstOrder />
    </>
  );
}

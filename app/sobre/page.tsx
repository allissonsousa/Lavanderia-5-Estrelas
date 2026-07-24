import type { Metadata } from "next";
import PageHero from "../../components/sobre/PageHero";
import MissionVisionValues from "../../components/sobre/MissionVisionValues";
import StatsStrip from "../../components/sobre/StatsStrip";
import History from "../../components/sobre/History";
import Team from "../../components/sobre/Team";
import Values from "../../components/sobre/Values";
import Certifications from "../../components/sobre/Certifications";
import CtaSplit from "../../components/sobre/CtaSplit";

export const metadata: Metadata = {
  title: "Sobre Nós — Lavanderia 5 Estrelas",
  description:
    "Conheça a história, missão e a equipe da Lavanderia 5 Estrelas — 8 anos cuidando das suas roupas em Areado, MG.",
  openGraph: {
    title: "Sobre Nós — Lavanderia 5 Estrelas",
    description: "Conheça nossa história, missão e a equipe apaixonada por cuidar das suas roupas.",
  },
};

export default function SobrePage() {
  return (
    <>
      <PageHero />
      <MissionVisionValues />
      <StatsStrip />
      <History />
      <Team />
      <Values />
      <Certifications />
      <CtaSplit />
    </>
  );
}

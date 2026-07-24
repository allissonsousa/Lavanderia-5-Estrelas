import Link from "next/link";
import Hero from "../components/home/Hero";
import Differentials from "../components/home/Differentials";
import Services from "../components/home/Services";
import Calculator from "../components/home/Calculator";
import Plans from "../components/home/Plans";
import Testimonials from "../components/home/Testimonials";
import TrustBadges from "../components/home/TrustBadges";
import CtaBanner from "../components/home/CtaBanner";
import ContactForm from "../components/home/ContactForm";
import ParallaxBanner from "../components/ui/ParallaxBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Differentials />

      <ParallaxBanner
        image="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=1600&q=80"
        eyebrow="Qualidade que você vê e sente"
        title={<>Cada peça tratada com <span>cuidado artesanal</span></>}
        text="Combinamos tecnologia de ponta com atenção aos detalhes para garantir que suas roupas voltem impecáveis — sempre."
      >
        <Link href="/#calculadora" className="btn btn--primary">Calcular preço agora</Link>
        <Link href="/#planos" className="btn btn--white">Ver planos mensais</Link>
      </ParallaxBanner>

      <Services />
      <Calculator />
      <Plans />

      <ParallaxBanner
        image="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=80"
        overlay="linear-gradient(rgba(16,24,29,.6), rgba(12,42,61,.5))"
        eyebrow="Mais de 5.000 famílias satisfeitas"
        title={<>Entregamos mais do que<br />roupas limpas — entregamos <span>tranquilidade</span></>}
        text="Coleta em domicílio, prazo garantido e qualidade que você vê. Experimente agora com 20% de desconto no primeiro pedido."
      >
        <Link href="/#contato" className="btn btn--primary">Solicitar orçamento grátis</Link>
        <Link href="/sobre" className="btn btn--white">Conheça nossa história</Link>
      </ParallaxBanner>

      <Testimonials />
      <TrustBadges />
      <CtaBanner />
      <ContactForm />
    </>
  );
}

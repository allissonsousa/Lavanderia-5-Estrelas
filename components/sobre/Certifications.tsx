import Image from "next/image";
import Reveal from "../layout/Reveal";

const CERTS = [
  { icon: "/assets/icons/premio.png", label: "Melhor Lavanderia em Areado 2025" },
  { icon: "/assets/icons/energia-sustentavel.png", label: "Empresa Sustentável SEBRAE" },
  { icon: "/assets/icons/estrela-2.png", label: "Nota 4.8 no Google" },
  { icon: "/assets/icons/ok-1.png", label: "ISO 9001 — Gestão de Qualidade" },
  { icon: "/assets/icons/gotas-de-agua.png", label: "Certificado Uso Racional da Água" },
  { icon: "/assets/icons/construcao-de-confianca.png", label: "Procon — Empresa Confiável" },
];

export default function Certifications() {
  return (
    <section className="section section--alt" aria-label="Certificações e reconhecimentos">
      <div className="container">
        <Reveal className="section-header section-header--center">
          <span className="badge">Reconhecimentos</span>
          <h2 className="section-title">Qualidade <span>certificada</span></h2>
          <p className="section-subtitle">Premiações e certificações que atestam nosso compromisso com a excelência.</p>
        </Reveal>
        <Reveal className="certs-row">
          {CERTS.map((cert) => (
            <div className="cert-pill" key={cert.label}>
              <Image src={cert.icon} alt="" width={28} height={28} aria-hidden />
              {cert.label}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

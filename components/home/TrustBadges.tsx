import Image from "next/image";

const BADGES = [
  { icon: "/assets/icons/estrela-2.png", label: "Nota 4.8 no Google" },
  { icon: "/assets/icons/ok-1.png", label: "ISO 9001 — Gestão de Qualidade" },
  { icon: "/assets/icons/construcao-de-confianca.png", label: "Procon — Empresa Confiável" },
  { icon: "/assets/icons/energia-sustentavel.png", label: "Empresa Sustentável SEBRAE" },
];

export default function TrustBadges() {
  return (
    <section className="trust-strip" aria-label="Selos e reconhecimentos">
      <div className="container">
        <div className="certs-row">
          {BADGES.map((badge) => (
            <div className="cert-pill" key={badge.label}>
              <Image src={badge.icon} alt="" width={28} height={28} aria-hidden />
              {badge.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

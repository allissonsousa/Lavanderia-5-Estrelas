"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, X, Star, ShieldCheck, CreditCard, Truck, ChevronDown } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";

type Feature = { label: string; included: boolean };

type Plan = {
  name: string;
  amount: string;
  period?: string;
  desc: string;
  features: Feature[];
  popular?: boolean;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Plano Single",
    amount: "150",
    period: "/mês",
    desc: "Ideal para solteiros ou estudantes que querem praticidade no cotidiano.",
    featured: true,
    features: [
      { label: "1 pessoa", included: true },
      { label: "Lavagem + secagem", included: true },
      { label: "1 coleta + 1 entrega/semana", included: true },
      { label: "Prazo padrão (3 dias úteis)", included: true },
      { label: "Passadoria incluída", included: false },
      { label: "Serviço expresso", included: false },
      { label: "Peças especiais", included: false },
    ],
  },
  {
    name: "Plano Duplo",
    amount: "260",
    period: "/mês",
    desc: "Ideal para casais ou colegas de quarto que têm uma rotina agitada.",
    features: [
      { label: "2 pessoas", included: true },
      { label: "Lavagem + secagem", included: true },
      { label: "1 coleta + 1 entrega/semana", included: true },
      { label: "Prazo padrão (3 dias úteis)", included: true },
      { label: "Passadoria incluída", included: false },
      { label: "Serviço expresso", included: false },
      { label: "Peças especiais", included: false },
    ],
  },
  {
    name: "Plano Família",
    amount: "380",
    period: "/mês",
    desc: "Perfeito para pequenas famílias. Volume maior, passadoria incluída e coletas semanais.",
    popular: true,
    featured: true,
    features: [
      { label: "3 pessoas", included: true },
      { label: "Lavagem + secagem", included: true },
      { label: "4 coletas + 4 entregas/mês", included: true },
      { label: "Prazo padrão (3 dias úteis)", included: true },
      { label: "Passadoria incluída", included: true },
      { label: "2 peças especiais/mês", included: true },
      { label: "Serviço expresso", included: false },
    ],
  },
  {
    name: "Plano Premium",
    amount: "480",
    period: "/mês",
    desc: "Para grandes famílias que querem conforto e tempo de qualidade juntos sem se preocupar com as roupas sujas.",
    featured: true,
    features: [
      { label: "4 pessoas", included: true },
      { label: "Lavagem + secagem", included: true },
      { label: "Coletas ilimitadas", included: true },
      { label: "Passadoria incluída", included: true },
      { label: "Serviço expresso incluso", included: true },
      { label: "Peças especiais ilimitadas", included: true },
      { label: "Atendimento prioritário", included: true },
    ],
  },
  {
    name: "Plano Custom",
    amount: "Sob consulta",
    desc: "Assine um plano personalizado para atender às necessidades específicas da sua família ou empresa. Entre em contato para criar o plano ideal para você.",
    features: [
      { label: "Mais de 400 peças/mês", included: true },
      { label: "Lavagem + secagem", included: true },
      { label: "Coletas ilimitadas", included: true },
      { label: "Passadoria incluída", included: true },
      { label: "Serviço expresso incluso", included: true },
      { label: "Uniformes da sua empresa", included: true },
      { label: "Atendimento prioritário", included: true },
    ],
  },
];

export default function Plans() {
  const [showAll, setShowAll] = useState(false);
  const visiblePlans = showAll ? PLANS : PLANS.filter((plan) => plan.featured);

  return (
    <section className="section" id="planos" aria-label="Planos e mensalidades">
      <div className="container">
        <SectionHeader
          center
          badge="Economia todo mês"
          title={<>Planos para <span>todos os perfis</span></>}
          subtitle="Assine um plano e economize até 30% em relação ao avulso. Cancele quando quiser."
        />
        <div className="plans-grid">
          {visiblePlans.map((plan) => (
            <div className={`plan-card ${plan.popular ? "plan-card--popular" : ""}`} key={plan.name}>
              {plan.popular && (
                <div className="plan-badge">
                  <Star size={14} fill="currentColor" /> Mais popular
                </div>
              )}
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
                {/[0-9]/.test(plan.amount) ? (
                  <>
                    <span className="plan-currency">R$</span>
                    <span className="plan-amount">{plan.amount}</span>
                  </>
                ) : (
                  <span className="plan-amount">{plan.amount}</span>
                )}
              </div>
              {plan.period && <div className="plan-period">{plan.period}</div>}
              <p className="plan-desc">{plan.desc}</p>
              <ul className="plan-features">
                {plan.features.map((feature) => (
                  <li className={`plan-feature ${feature.included ? "" : "plan-feature--disabled"}`} key={feature.label}>
                    <span className="plan-feature-icon">
                      {feature.included ? <Check size={16} /> : <X size={16} />}
                    </span>
                    {feature.label}
                  </li>
                ))}
              </ul>
              <Link href="/#contato" className="plan-cta">
                Assinar {plan.name.replace("Plano ", "")}
              </Link>
            </div>
          ))}
        </div>

        <button type="button" className="plans-toggle" onClick={() => setShowAll((v) => !v)}>
          {showAll ? "Ver menos opções" : "Ver mais opções"}
          <ChevronDown size={16} className={showAll ? "plans-toggle-icon plans-toggle-icon--open" : "plans-toggle-icon"} />
        </button>

        <p className="plans-note">
          <span className="plans-note-item">
            <ShieldCheck size={18} /> Cancelamento após 6 meses sem multa
          </span>
          ·
          <span className="plans-note-item">
            <CreditCard size={18} /> Boleto ou cartão de crédito
          </span>
          ·
          <span className="plans-note-item">
            <Truck size={18} /> Coleta e entrega grátis
          </span>
        </p>
      </div>
    </section>
  );
}

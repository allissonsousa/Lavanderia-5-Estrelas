import { Check, Minus } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import { formatBRL } from "../../lib/priceTable";
import { whatsappUrl } from "../../lib/site";

type PlanRow = { label: string; included: boolean };

type Plan = {
  name: string;
  people: number;
  price: number;
  popular?: boolean;
  rows: PlanRow[];
};

const PLANS: Plan[] = [
  {
    name: "Single",
    people: 1,
    price: 150,
    rows: [
      { label: "1 coleta e entrega por semana", included: true },
      { label: "Pronto em 3 dias úteis", included: true },
      { label: "Sem passadoria", included: false },
      { label: "Sem peças especiais", included: false },
    ],
  },
  {
    name: "Duplo",
    people: 2,
    price: 260,
    rows: [
      { label: "1 coleta e entrega por semana", included: true },
      { label: "Pronto em 3 dias úteis", included: true },
      { label: "Sem passadoria", included: false },
      { label: "Sem peças especiais", included: false },
    ],
  },
  {
    name: "Família",
    people: 3,
    price: 380,
    popular: true,
    rows: [
      { label: "4 coletas e entregas por mês", included: true },
      { label: "Pronto em 3 dias úteis", included: true },
      { label: "Passadoria incluída", included: true },
      { label: "2 peças especiais por mês", included: true },
    ],
  },
  {
    name: "Premium",
    people: 4,
    price: 480,
    rows: [
      { label: "Coletas ilimitadas", included: true },
      { label: "Serviço expresso incluído", included: true },
      { label: "Passadoria incluída", included: true },
      { label: "Peças especiais ilimitadas", included: true },
    ],
  },
];

export default function Plans() {
  return (
    <section className="section" id="planos" aria-label="Planos mensais">
      <div className="container">
        <SectionHeader
          title="Quantas pessoas moram na sua casa?"
          subtitle="Com o plano mensal você paga um valor fixo e economiza até 30% em relação ao avulso. Lavagem e secagem em todos."
        />
        <ul className="plans-grid">
          {PLANS.map((plan) => (
            <li className={`plan ${plan.popular ? "plan--popular" : ""}`} key={plan.name}>
              <h3>
                <span className="plan-people">
                  {plan.people} {plan.people === 1 ? "pessoa" : "pessoas"}
                </span>
                <span className="plan-name">Plano {plan.name}</span>
              </h3>
              {plan.popular && <span className="plan-flag">Mais escolhido</span>}
              <p className="plan-price">
                <strong>R$ {plan.price}</strong> por mês
              </p>
              <p className="plan-each">
                {plan.people > 1 ? `${formatBRL(plan.price / plan.people)} por pessoa` : "Para quem mora só"}
              </p>
              <ul className="plan-rows">
                {plan.rows.map((row) => (
                  <li className={row.included ? "" : "is-out"} key={row.label}>
                    {row.included ? <Check size={18} aria-hidden /> : <Minus size={18} aria-hidden />}
                    {row.label}
                  </li>
                ))}
              </ul>
              <a
                href={whatsappUrl(`Olá! Quero assinar o Plano ${plan.name} (R$ ${plan.price} por mês).`)}
                className={`btn ${plan.popular ? "btn--primary" : "btn--quiet"}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Assinar o {plan.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="plan-custom">
          <div>
            <h3>Casa maior ou empresa?</h3>
            <p>
              Montamos um plano sob medida para mais de 400 peças por mês, com uniformes, coletas ilimitadas e atendimento
              prioritário.
            </p>
          </div>
          <a
            href={whatsappUrl("Olá! Quero montar um plano sob medida.")}
            className="btn btn--quiet"
            target="_blank"
            rel="noopener noreferrer"
          >
            Montar meu plano
          </a>
        </div>

        <p className="plans-note">
          Pagamento por boleto ou cartão de crédito. Depois de 6 meses, você cancela sem multa.
        </p>
      </div>
    </section>
  );
}

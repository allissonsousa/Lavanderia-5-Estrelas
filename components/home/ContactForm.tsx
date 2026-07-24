"use client";

import { useState, type FormEvent } from "react";
import { Phone, MessageCircle, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";

const CONTACT_ITEMS = [
  { icon: Phone, label: "Telefone", value: "(35) 9 9702-4901" },
  { icon: MessageCircle, label: "WhatsApp", value: "(35) 9 9702-4901" },
  { icon: Mail, label: "E-mail", value: "contato@lavanderia5estrelas.com.br" },
  { icon: MapPin, label: "Endereço", value: "Rua das Flores, 123 — Belo Horizonte, MG" },
  { icon: Clock, label: "Horário", value: "Seg–Sex: 8h–18h · Sáb: 8h–13h" },
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const nome = (form.elements.namedItem("nome") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();

    if (!nome || !email) {
      alert("Por favor, preencha nome e e-mail.");
      return;
    }

    setSubmitted(true);
  }

  return (
    <section className="section section--alt" id="contato" aria-label="Contato">
      <div className="container">
        <SectionHeader
          badge="Fale conosco"
          title={<>Entre em <span>contato</span></>}
          subtitle="Tire dúvidas, solicite orçamento ou assine um plano. Retornamos em até 2 horas."
        />
        <div className="contact-layout">
          <div className="contact-info">
            <h3>Atendimento</h3>
            <p>Estamos prontos para atender você da melhor forma. Entre em contato pelo canal de sua preferência.</p>
            <div className="contact-items">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value }) => (
                <div className="contact-item" key={label}>
                  <div className="contact-item-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="contact-item-label">{label}</div>
                    <div className="contact-item-value">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-card">
            {submitted ? (
              <div className="form-success">
                <div className="icon">
                  <CheckCircle2 size={48} />
                </div>
                <h4>Mensagem enviada!</h4>
                <p>Recebemos seu contato e retornaremos em até 2 horas durante o horário comercial.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label" htmlFor="nome">Nome completo</label>
                    <input className="form-input" type="text" id="nome" name="nome" placeholder="Seu nome" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">E-mail</label>
                    <input className="form-input" type="email" id="email" name="email" placeholder="seu@email.com" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="telefone">Telefone / WhatsApp</label>
                    <input className="form-input" type="tel" id="telefone" name="telefone" placeholder="(35) 9 0000-0000" />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="servico">Tipo de serviço</label>
                    <select className="form-select" id="servico" name="servico" defaultValue="">
                      <option value="">Selecione...</option>
                      <option>Lavagem a seco</option>
                      <option>Passadoria</option>
                      <option>Plano mensal</option>
                      <option>Atendimento empresarial</option>
                    </select>
                  </div>
                  <div className="form-group form-group--full">
                    <label className="form-label" htmlFor="mensagem">Mensagem</label>
                    <textarea
                      className="form-textarea"
                      id="mensagem"
                      name="mensagem"
                      placeholder="Descreva seu pedido, dúvida ou solicitação..."
                    />
                  </div>
                </div>
                <button className="form-submit" type="submit">
                  Solicitar orçamento <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

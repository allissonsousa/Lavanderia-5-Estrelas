"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeader from "../ui/SectionHeader";
import { SITE, whatsappUrl } from "../../lib/site";

const SERVICE_OPTIONS = [
  "Roupas do dia a dia",
  "Passadoria",
  "Cama e banho",
  "Cobertores, edredons ou cortinas",
  "Tapetes",
  "Plano mensal",
  "Atendimento para empresa",
];

export default function ContactForm() {
  const [nameError, setNameError] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (key: string) => String(data.get(key) ?? "").trim();

    if (!field("nome")) {
      setNameError(true);
      (form.elements.namedItem("nome") as HTMLInputElement).focus();
      return;
    }

    const message = [
      `Olá! Meu nome é ${field("nome")}.`,
      field("servico") && `Preciso de: ${field("servico")}`,
      field("endereco") && `Endereço para coleta: ${field("endereco")}`,
      field("mensagem"),
    ]
      .filter(Boolean)
      .join("\n");

    const url = whatsappUrl(message);
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="section section--blue" id="contato" aria-label="Contato">
      <div className="container">
        <SectionHeader title="Fale com a gente" subtitle="Escreva por aqui, ligue ou passe na loja." />
        <div className="contact-layout">
          <div className="contact-store">
            <div className="contact-photo">
              <Image
                src="/assets/fotos/fachada.webp"
                alt="Fachada da Lavanderia 5 Estrelas, com parede branca e barrado azul"
                fill
                sizes="(max-width: 900px) 100vw, 520px"
              />
            </div>
            <dl className="contact-list">
              <div>
                <dt>Loja</dt>
                <dd>
                  {SITE.street}
                  <br />
                  {SITE.city}
                  <br />
                  <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                    Ver no mapa
                  </a>
                </dd>
              </div>
              <div>
                <dt>Telefone e WhatsApp</dt>
                <dd>
                  <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt>Horário</dt>
                <dd>{SITE.hours}</dd>
              </div>
              <div>
                <dt>E-mail</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </dd>
              </div>
            </dl>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="nome">Seu nome</label>
              <input
                type="text"
                id="nome"
                name="nome"
                autoComplete="name"
                required
                aria-invalid={nameError}
                aria-describedby={nameError ? "nome-erro" : undefined}
                onChange={() => setNameError(false)}
              />
              {nameError && (
                <p className="field-error" id="nome-erro">
                  Escreva seu nome para a gente saber com quem está falando.
                </p>
              )}
            </div>
            <div className="field">
              <label htmlFor="servico">Do que você precisa?</label>
              <select id="servico" name="servico" defaultValue="">
                <option value="">Escolha uma opção</option>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="endereco">
                Endereço para coleta <span>(opcional)</span>
              </label>
              <input type="text" id="endereco" name="endereco" autoComplete="street-address" />
            </div>
            <div className="field">
              <label htmlFor="mensagem">
                Quer contar mais alguma coisa? <span>(opcional)</span>
              </label>
              <textarea id="mensagem" name="mensagem" rows={4} />
            </div>
            <button className="btn btn--whatsapp btn--large" type="submit">
              <FaWhatsapp size={20} aria-hidden /> Continuar no WhatsApp
            </button>
            <p className="form-hint" role="status">
              {sentUrl ? (
                <>
                  Abrimos o WhatsApp com sua mensagem pronta, é só enviar. Não abriu?{" "}
                  <a href={sentUrl} target="_blank" rel="noopener noreferrer">
                    Toque aqui
                  </a>
                  .
                </>
              ) : (
                "Sua mensagem abre pronta no WhatsApp para você conferir e enviar."
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

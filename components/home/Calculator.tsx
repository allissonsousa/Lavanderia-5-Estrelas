"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Minus, Plus, ShoppingBasket } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { PRICE_CATEGORIES, PRICE_TABLE, categoryAnchor, formatBRL } from "../../lib/priceTable";
import { whatsappUrl } from "../../lib/site";
import SectionHeader from "../ui/SectionHeader";

const STORAGE_KEY = "pedido-5-estrelas";

type Quantities = Record<string, number>;

function readSavedOrder(): Quantities {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}") as Record<string, unknown>;
    const entries = PRICE_TABLE.map((item) => [item.name, saved[item.name]] as const).filter(
      (entry): entry is readonly [string, number] => Number.isInteger(entry[1]) && (entry[1] as number) > 0
    );
    return Object.fromEntries(entries);
  } catch {
    return {};
  }
}

export default function Calculator() {
  const [quantities, setQuantities] = useState<Quantities>({});
  const [restored, setRestored] = useState(false);
  const [category, setCategory] = useState(PRICE_CATEGORIES[0]);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [summaryVisible, setSummaryVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  // O pedido sobrevive a uma visita a outra página do site.
  useEffect(() => {
    setQuantities(readSavedOrder());
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Navegação privada sem armazenamento: o pedido só não fica salvo.
    }
  }, [quantities, restored]);

  // Links "ver preços" (#preco-cama-e-banho) abrem a categoria certa.
  useEffect(() => {
    const openFromHash = () => {
      const match = PRICE_CATEGORIES.find((name) => `#${categoryAnchor(name)}` === window.location.hash);
      if (match) setCategory(match);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const items = useMemo(
    () =>
      PRICE_TABLE.filter((item) => quantities[item.name] > 0).map((item) => ({
        ...item,
        qty: quantities[item.name],
        subtotal: quantities[item.name] * item.price,
      })),
    [quantities]
  );
  const total = items.reduce((sum, item) => sum + item.subtotal, 0);
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const countLabel = `${count} ${count === 1 ? "item" : "itens"}`;

  // No celular, a barra com o total acompanha a lista até o resumo aparecer.
  useEffect(() => {
    const section = sectionRef.current;
    const summary = summaryRef.current;
    if (!section || !summary) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === section) setSectionVisible(entry.isIntersecting);
        if (entry.target === summary) setSummaryVisible(entry.isIntersecting);
      });
    });
    observer.observe(section);
    observer.observe(summary);
    return () => observer.disconnect();
  }, []);

  // Enquanto o cliente monta o pedido, o botão flutuante sai da frente da barra e do "Enviar pedido".
  const ordering = sectionVisible && count > 0;
  const barVisible = ordering && !summaryVisible;
  useEffect(() => {
    document.body.classList.toggle("is-ordering", ordering);
    return () => document.body.classList.remove("is-ordering");
  }, [ordering]);

  const changeQty = (name: string, delta: number) => {
    setQuantities((prev) => ({ ...prev, [name]: Math.max(0, (prev[name] ?? 0) + delta) }));
  };

  const orderMessage = [
    "Olá! Montei este pedido no site e quero combinar a coleta:",
    "",
    ...items.map((item) => `${item.qty}x ${item.name}: ${formatBRL(item.subtotal)}`),
    "",
    `Total estimado: ${formatBRL(total)}`,
  ].join("\n");

  return (
    <section className="section section--blue calculator" id="calculadora" ref={sectionRef} aria-label="Preços por peça">
      <div className="container">
        <SectionHeader
          title="Monte seu pedido e veja quanto fica"
          subtitle="Escolha as peças, confira o total e mande a lista pronta pelo WhatsApp."
        />

        <div className="calc-layout">
          <div className="calc-list">
            {PRICE_CATEGORIES.map((name) => (
              <span className="calc-anchor" id={categoryAnchor(name)} key={name} />
            ))}

            <div className="calc-tabs" role="group" aria-label="Tipo de peça">
              {PRICE_CATEGORIES.map((name) => {
                const selected = items.filter((item) => item.category === name).reduce((sum, item) => sum + item.qty, 0);
                return (
                  <button type="button" key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>
                    {name}
                    {selected > 0 && (
                      <span className="calc-tab-count" aria-label={`${selected} no pedido`}>
                        {selected}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <ul className="calc-items">
              {PRICE_TABLE.filter((item) => item.category === category).map((item) => {
                const qty = quantities[item.name] ?? 0;
                return (
                  <li className={qty > 0 ? "is-selected" : ""} key={item.name}>
                    <span className="calc-item-name">{item.name}</span>
                    <span className="calc-item-price">{formatBRL(item.price)}</span>
                    <div className="stepper">
                      <button
                        type="button"
                        onClick={() => changeQty(item.name, -1)}
                        disabled={qty === 0}
                        aria-label={`Tirar ${item.name}`}
                      >
                        <Minus size={18} aria-hidden />
                      </button>
                      <output aria-label={`Quantidade de ${item.name}`}>{qty}</output>
                      <button type="button" onClick={() => changeQty(item.name, 1)} aria-label={`Adicionar ${item.name}`}>
                        <Plus size={18} aria-hidden />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="calc-summary" id="resumo-pedido" ref={summaryRef}>
            <h3>Seu pedido</h3>
            {items.length === 0 ? (
              <div className="calc-empty">
                <ShoppingBasket size={36} strokeWidth={1.6} aria-hidden />
                <p>O cesto está vazio. Toque no + ao lado de cada peça para somar.</p>
              </div>
            ) : (
              <ul className="calc-summary-items">
                {items.map((item) => (
                  <li key={item.name}>
                    <span>
                      {item.qty}x {item.name}
                    </span>
                    <span>{formatBRL(item.subtotal)}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="calc-total" aria-live="polite">
              <span>Total estimado</span>
              <strong>{formatBRL(total)}</strong>
            </p>
            {items.length > 0 && (
              <>
                <a href={whatsappUrl(orderMessage)} className="btn btn--whatsapp" target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp size={20} aria-hidden /> Enviar pedido pelo WhatsApp
                </a>
                <button type="button" className="calc-reset" onClick={() => setQuantities({})}>
                  Esvaziar o cesto
                </button>
              </>
            )}
            <p className="calc-note">
              Coleta e entrega grátis em Areado. O valor pode variar com o tamanho e o material da peça e é confirmado com
              você no balcão.
            </p>
          </div>
        </div>
      </div>

      {barVisible && (
        <div className="order-bar">
          <span>
            {countLabel}
            <strong>{formatBRL(total)}</strong>
          </span>
          <a href="#resumo-pedido" className="btn btn--yellow btn--small">
            Ver pedido
          </a>
        </div>
      )}
    </section>
  );
}

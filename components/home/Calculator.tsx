"use client";

import { Fragment, useMemo, useState } from "react";
import { PackageOpen, Shirt, Briefcase, BedDouble, Sparkles, type LucideIcon } from "lucide-react";
import { PRICE_TABLE } from "../../lib/priceTable";
import SectionHeader from "../ui/SectionHeader";

function formatBRL(value: number) {
  return `R$${value.toFixed(2).replace(".", ",")}`;
}

function categorySlug(category: string) {
  return `calc-cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "Roupas do dia a dia": Shirt,
  "Roupas sociais": Briefcase,
  "Cama e Banho": BedDouble,
  "Peças Especiais": Sparkles,
};

export default function Calculator() {
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const changeQty = (idx: number, delta: number) => {
    setQuantities((prev) => ({ ...prev, [idx]: Math.max(0, (prev[idx] ?? 0) + delta) }));
  };

  const resetCalc = () => setQuantities({});

  const goToCategory = (category: string) => {
    document.getElementById(categorySlug(category))?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const categoryPreview = useMemo(() => {
    const minByCategory = new Map<string, number>();
    PRICE_TABLE.forEach((item) => {
      const current = minByCategory.get(item.category);
      if (current === undefined || item.price < current) minByCategory.set(item.category, item.price);
    });
    return Array.from(minByCategory.entries()).map(([category, minPrice]) => ({
      category,
      minPrice,
      icon: CATEGORY_ICONS[category] ?? Sparkles,
    }));
  }, []);

  const { items, total } = useMemo(() => {
    const items: { name: string; qty: number; subtotal: number }[] = [];
    let total = 0;
    PRICE_TABLE.forEach((item, idx) => {
      const qty = quantities[idx] ?? 0;
      if (qty > 0) {
        const subtotal = qty * item.price;
        total += subtotal;
        items.push({ name: item.name, qty, subtotal });
      }
    });
    return { items, total };
  }, [quantities]);

  let currentCategory = "";

  return (
    <section className="section section--alt calculator" id="calculadora" aria-label="Calculadora de preços">
      <div className="container">
        <SectionHeader
          badge="Transparência total"
          title={<>Calcule o valor <span>do seu pedido</span></>}
          subtitle="Selecione as peças e veja o total em tempo real."
        />
        <small className="section-note">
          * Os preços podem variar conforme o tamanho e a qualidade dos materiais.
          <br />* Favor confirmar o valor no balcão
        </small>

        <div className="calc-quickglance">
          {categoryPreview.map(({ category, minPrice, icon: Icon }) => (
            <button type="button" className="calc-quickglance-item" key={category} onClick={() => goToCategory(category)}>
              <span className="calc-quickglance-icon">
                <Icon size={22} />
              </span>
              <span className="calc-quickglance-text">
                <strong>{category}</strong>
                <span>a partir de {formatBRL(minPrice)}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="calc-layout">
          <div className="calc-table-wrap">
            <table className="calc-table" aria-label="Tabela de preços">
              <thead>
                <tr>
                  <th>Peça / Item</th>
                  <th>Preço unitário</th>
                  <th>Quantidade</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_TABLE.map((item, idx) => {
                  const showCategory = item.category !== currentCategory;
                  currentCategory = item.category;
                  const qty = quantities[idx] ?? 0;
                  return (
                    <Fragment key={item.name}>
                      {showCategory && (
                        <tr className="calc-category-row" id={categorySlug(item.category)}>
                          <td colSpan={3}>{item.category}</td>
                        </tr>
                      )}
                      <tr>
                        <td>
                          <span className="item-name">{item.name}</span>
                        </td>
                        <td>
                          <span className="item-price">{formatBRL(item.price)}</span>
                        </td>
                        <td>
                          <div className="qty-control">
                            <button
                              className="qty-btn"
                              onClick={() => changeQty(idx, -1)}
                              aria-label={`Diminuir ${item.name}`}
                            >
                              −
                            </button>
                            <span className="qty-value">{qty}</span>
                            <button
                              className="qty-btn"
                              onClick={() => changeQty(idx, 1)}
                              aria-label={`Aumentar ${item.name}`}
                            >
                              +
                            </button>
                          </div>
                        </td>
                      </tr>
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="calc-summary" aria-live="polite">
            <h3>Resumo do pedido</h3>
            <div className="calc-items-list">
              {items.length === 0 ? (
                <div className="calc-empty">
                  <div className="icon">
                    <PackageOpen size={40} />
                  </div>
                  <p>
                    Adicione peças para
                    <br />
                    calcular o total
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div className="calc-item-row" key={item.name}>
                    <span className="calc-item-name">
                      {item.name} × {item.qty}
                    </span>
                    <span className="calc-item-val">{formatBRL(item.subtotal)}</span>
                  </div>
                ))
              )}
            </div>
            <hr className="calc-divider" />
            <div className="calc-total-row">
              <div>
                <div className="calc-total-label">Total estimado</div>
                <p className="calc-note">
                  Frete e descontos de plano
                  <br />
                  aplicados na finalização
                </p>
                <small className="calc-note">
                  * Os preços podem variar conforme o tamanho e a qualidade dos materiais.
                  <br />* Favor confirmar o valor no balcão
                </small>
              </div>
              <div className="calc-total-value">{formatBRL(total)}</div>
            </div>
            <a
              href={total > 0 ? "#contato" : undefined}
              className={`calc-cta ${total === 0 ? "calc-cta--disabled" : ""}`}
              aria-disabled={total === 0}
              onClick={(e) => {
                if (total === 0) e.preventDefault();
              }}
            >
              Solicitar este pedido →
            </a>
            {total === 0 && <p className="calc-hint">Selecione ao menos 1 peça para continuar</p>}
            <span className="calc-reset" onClick={resetCalc}>
              Limpar seleção
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

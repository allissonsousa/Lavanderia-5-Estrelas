export type PriceItem = {
  category: string;
  name: string;
  price: number;
};

export const PRICE_TABLE: PriceItem[] = [
  // Roupas do dia a dia
  { category: "Roupas do dia a dia", name: "Camiseta", price: 3.0 },
  { category: "Roupas do dia a dia", name: "Calça jeans", price: 5.0 },
  { category: "Roupas do dia a dia", name: "Calça social", price: 15.0 },
  { category: "Roupas do dia a dia", name: "Short / Bermuda", price: 3.0 },
  { category: "Roupas do dia a dia", name: "Vestido simples", price: 15.0 },
  { category: "Roupas do dia a dia", name: "Saia", price: 10.0 },
  { category: "Roupas do dia a dia", name: "Meia (par)", price: 3.0 },
  { category: "Roupas do dia a dia", name: "Cueca / Calcinha", price: 3.0 },
  { category: "Roupas do dia a dia", name: "Sutiã", price: 3.0 },
  { category: "Roupas do dia a dia", name: "Tênis (par)", price: 12.0 },
  // Roupas sociais / especiais
  { category: "Roupas sociais", name: "Camisa social", price: 10.0 },
  { category: "Roupas sociais", name: "Blazer / Paletó", price: 15.0 },
  { category: "Roupas sociais", name: "Terno (calça + paletó)", price: 30.0 },
  { category: "Roupas sociais", name: "Vestido longo / Festa", price: 30.0 },
  { category: "Roupas sociais", name: "Gravata", price: 5.0 },
  // Cama e banho
  { category: "Cama e banho", name: "Lençol solteiro", price: 6.0 },
  { category: "Cama e banho", name: "Lençol casal / queen", price: 10.0 },
  { category: "Cama e banho", name: "Fronha", price: 3.0 },
  { category: "Cama e banho", name: "Toalha de banho", price: 5.0 },
  { category: "Cama e banho", name: "Toalha de rosto", price: 3.0 },
  { category: "Cama e banho", name: "Roupão", price: 20.0 },
  // Peças especiais
  { category: "Peças especiais", name: "Cobertor solteiro", price: 30.0 },
  { category: "Peças especiais", name: "Cobertor casal", price: 40.0 },
  { category: "Peças especiais", name: "Edredom solteiro", price: 30.0 },
  { category: "Peças especiais", name: "Edredom casal", price: 40.0 },
  { category: "Peças especiais", name: "Cortina (por metro linear)", price: 8.0 },
  { category: "Peças especiais", name: "Tapete (por metro quadrado)", price: 10.0 },
];

export const PRICE_CATEGORIES = Array.from(new Set(PRICE_TABLE.map((item) => item.category)));

export function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/** Âncora usada nos links "ver preços" (ex.: "Cama e banho" vira "preco-cama-e-banho"). */
export function categoryAnchor(category: string) {
  const slug = category
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
  return "preco-" + slug;
}

/** Menor preço entre os itens cujo nome começa com um dos termos informados. */
export function priceFrom(...prefixes: string[]) {
  const matches = PRICE_TABLE.filter((item) => prefixes.some((prefix) => item.name.startsWith(prefix)));
  return Math.min(...matches.map((item) => item.price));
}

export function categoryPriceFrom(category: string) {
  return Math.min(...PRICE_TABLE.filter((item) => item.category === category).map((item) => item.price));
}

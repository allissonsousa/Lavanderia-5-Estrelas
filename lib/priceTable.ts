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
  { category: "Roupas do dia a dia", name: "Tenis (par)", price: 12.0 },
  // Roupas sociais / especiais
  { category: "Roupas sociais", name: "Camisa social", price: 10.0 },
  { category: "Roupas sociais", name: "Blazer / Paletó", price: 15.0 },
  { category: "Roupas sociais", name: "Terno (calça + paletó)", price: 30.0 },
  { category: "Roupas sociais", name: "Vestido longo / Festa", price: 30.0 },
  { category: "Roupas sociais", name: "Gravata", price: 5.0 },
  // Cama e banho
  { category: "Cama e Banho", name: "Lençol solteiro", price: 6.0 },
  { category: "Cama e Banho", name: "Lençol casal / queen", price: 10.0 },
  { category: "Cama e Banho", name: "Fronha", price: 3.0 },
  { category: "Cama e Banho", name: "Toalha de banho", price: 5.0 },
  { category: "Cama e Banho", name: "Toalha de rosto", price: 3.0 },
  { category: "Cama e Banho", name: "Roupão", price: 20.0 },
  // Peças especiais
  { category: "Peças Especiais", name: "Cobertor solteiro", price: 30.0 },
  { category: "Peças Especiais", name: "Cobertor casal", price: 40.0 },
  { category: "Peças Especiais", name: "Edredom solteiro", price: 30.0 },
  { category: "Peças Especiais", name: "Edredom casal", price: 40.0 },
  { category: "Peças Especiais", name: "Cortina (por metro linear)", price: 8.0 },
  { category: "Peças Especiais", name: "Tapete (por metro quadrado)", price: 10.0 },
];

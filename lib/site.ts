/** Dados da loja em um só lugar: cabeçalho, rodapé, contato e botões leem daqui. */
export const SITE = {
  name: "Lavanderia 5 Estrelas",
  foundedYear: 2018,
  phoneDisplay: "(35) 99702-4901",
  phoneHref: "tel:+5535997024901",
  whatsapp: "5535997024901",
  email: "contato@lavanderia5estrelas.com.br",
  street: "Rua Alfenas, 837",
  city: "Areado, MG",
  hours: "Segunda a sexta, das 7h às 18h",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Alfenas+837+Areado+MG",
} as const;

export function whatsappUrl(message = "Olá! Quero pedir uma coleta de roupas.") {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

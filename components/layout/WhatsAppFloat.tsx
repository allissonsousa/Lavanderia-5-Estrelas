import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../../lib/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl("Olá! Vim pelo site e queria tirar uma dúvida.")}
      className="whatsapp-float"
      aria-label="Falar com a lavanderia no WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp size={28} aria-hidden />
    </a>
  );
}

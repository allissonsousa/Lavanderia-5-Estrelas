"use client";

import { useEffect, useState } from "react";
import { Link2, Check } from "lucide-react";
import { FaWhatsapp, FaFacebookF } from "react-icons/fa";

export default function PostShare({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => setShareUrl(window.location.href), []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Permissão de área de transferência negada: não há o que recuperar no navegador.
    }
  }

  return (
    <div className="post-share">
      <a
        aria-label="Compartilhar no WhatsApp"
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${shareUrl}`)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp size={19} aria-hidden />
      </a>
      <a
        aria-label="Compartilhar no Facebook"
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaFacebookF size={17} aria-hidden />
      </a>
      <button type="button" aria-label="Copiar link" onClick={copyLink}>
        {copied ? <Check size={19} aria-hidden /> : <Link2 size={19} aria-hidden />}
      </button>
      <span className="sr-only" role="status">{copied ? "Link copiado" : ""}</span>
    </div>
  );
}

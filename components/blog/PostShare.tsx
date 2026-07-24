"use client";

import { useState } from "react";
import { Link2, Check } from "lucide-react";
import { FaWhatsapp, FaFacebookF } from "react-icons/fa";

export default function PostShare({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard permission denied — nothing to recover from client-side
    }
  }

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  return (
    <div className="post-share">
      <span className="share-label">Compartilhar</span>
      <a
        className="share-btn"
        title="Compartilhar no WhatsApp"
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${shareUrl}`)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp size={16} />
      </a>
      <a
        className="share-btn"
        title="Compartilhar no Facebook"
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaFacebookF size={16} />
      </a>
      <button className="share-btn" title="Copiar link" onClick={copyLink}>
        {copied ? <Check size={16} /> : <Link2 size={16} />}
      </button>
    </div>
  );
}

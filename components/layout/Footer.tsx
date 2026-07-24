import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              <Image src="/assets/img/logo.jpeg" alt="Lavanderia 5 Estrelas" width={44} height={44} style={{ borderRadius: 6 }} />
              <div className="logo-text">
                <span className="logo-name">Lavanderia 5 Estrelas</span>
                <span className="logo-tagline">Qualidade superior</span>
              </div>
            </div>
            <p className="footer-about">
              Cuidado profissional com suas roupas desde 2018. Lavagem, secagem, passadoria e planos mensais para sua
              praticidade em Areado, MG.
            </p>
            <div className="footer-socials">
              <a href="https://www.instagram.com" className="footer-social" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <FaInstagram size={16} />
              </a>
              <a href="#" className="footer-social" aria-label="Facebook">
                <FaFacebookF size={16} />
              </a>
              <a href="https://wa.me/5535997024901" className="footer-social" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4>Navegação</h4>
            <ul className="footer-links">
              <li><Link href="/#servicos">Serviços</Link></li>
              <li><Link href="/#calculadora">Calcule o Preço</Link></li>
              <li><Link href="/#planos">Planos</Link></li>
              <li><Link href="/#depoimentos">Depoimentos</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/sobre">Sobre nós</Link></li>
            </ul>
          </div>

          <div>
            <h4>Serviços</h4>
            <ul className="footer-links">
              <li><Link href="/#servicos">Lavagem Convencional</Link></li>
              <li><Link href="/#servicos">Passadoria</Link></li>
              <li><Link href="/#servicos">Cama e Banho</Link></li>
              <li><Link href="/#servicos">Peças Especiais</Link></li>
              <li><Link href="/#servicos">Empresarial</Link></li>
              <li><Link href="/#servicos">Tapeçaria</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contato</h4>
            <div className="footer-contact-item">
              <span className="footer-contact-icon"><Phone size={16} /></span>
              <div className="footer-contact-text">(35) 9 9702-4901</div>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon"><FaWhatsapp size={16} /></span>
              <div className="footer-contact-text">(35) 9 9702-4901</div>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon"><Mail size={16} /></span>
              <div className="footer-contact-text">contato@lavanderia5estrelas.com.br</div>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon"><MapPin size={16} /></span>
              <div className="footer-contact-text">Rua Alfenas, 837<br />Areado — MG</div>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-icon"><Clock size={16} /></span>
              <div className="footer-contact-text">Seg–Sex: 7h–18h</div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Lavanderia 5 Estrelas. Todos os direitos reservados.</span>
          <a href="https://www.instagram.com/aspixelweb?igsh=MTJxMnZheGY1aThtbw==" target="_blank" rel="noopener noreferrer">
            <p>Desenvolvido por ASPIXEL Web Technology.</p>
          </a>
        </div>
      </div>
    </footer>
  );
}

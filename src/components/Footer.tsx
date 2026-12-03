import { Phone, Mail, Instagram, ArrowUp } from 'lucide-react';
import { site } from '../config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  const phoneDisplay = `+${site.whatsapp.slice(0, 2)} (${site.whatsapp.slice(2, 4)}) ${site.whatsapp.slice(4, 9)}-${site.whatsapp.slice(9)}`;

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-gradient">{site.name}</span>
            </div>
            <p className="brand-description">
              Tecnologia para pessoas e empresas. Manutenção de computadores,
              desenvolvimento web e suporte técnico com excelência.
            </p>
            <div className="social-links">
              <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da RDVEX">
                <Phone size={20} aria-hidden="true" />
              </a>
              <a href={`mailto:${site.email}`} aria-label={`E-mail: ${site.email}`}>
                <Mail size={20} aria-hidden="true" />
              </a>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram da RDVEX">
                <Instagram size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="footer-links-group">
            <h3>Serviços</h3>
            <ul>
              <li><a href="#servicos">Manutenção de PCs</a></li>
              <li><a href="#servicos">Desenvolvimento Web</a></li>
              <li><a href="#servicos">Suporte Técnico</a></li>
              <li><a href="#servicos">Rede e Wi-Fi</a></li>
              <li><a href="#servicos">Recuperação de Dados</a></li>
            </ul>
          </div>
          <div className="footer-links-group">
            <h3>Empresa</h3>
            <ul>
              <li><a href="#sobre">Sobre nós</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h3>Contato</h3>
            <div className="contact-item">
              <Phone size={18} aria-hidden="true" />
              <span>{phoneDisplay}</span>
            </div>
            <div className="contact-item">
              <Mail size={18} aria-hidden="true" />
              <span>{site.email}</span>
            </div>
            <div className="contact-item">
              <Instagram size={18} aria-hidden="true" />
              <span>@{site.instagram}</span>
            </div>
            <a className="btn btn-primary btn-small" href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
              Fale no WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="copyright">
            © {year} {site.name}. Todos os direitos reservados.
          </div>
          <div className="footer-meta">
            <span>{site.city}, {site.state}, Brasil</span>
            <span aria-hidden="true">•</span>
            <span>Atendimento {site.state} e região</span>
          </div>
        </div>
      </div>
      <button className="scroll-top" onClick={scrollToTop} aria-label="Voltar ao topo">
        <ArrowUp size={20} aria-hidden="true" />
      </button>
      <style>{`
        .footer {
          background: var(--color-bg-base);
          border-top: 1px solid var(--color-border);
          color: var(--color-text-secondary);
          position: relative;
        }
        .footer-main {
          padding: var(--space-12) var(--space-4);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: var(--space-8);
        }
        .footer-brand {
          grid-column: 1 / -1;
        }
        @media (min-width: 1024px) {
          .footer-brand {
            grid-column: 1 / 2;
          }
        }
        .logo {
          font-size: var(--font-size-2xl);
          font-weight: var(--font-weight-bold);
          margin-bottom: var(--space-4);
        }
        .logo-gradient {
          background: var(--color-accent-gradient);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .brand-description {
          color: var(--color-text-secondary);
          line-height: var(--line-height-normal);
          margin: 0 0 var(--space-6);
          max-width: 400px;
        }
        .social-links {
          display: flex;
          gap: var(--space-4);
        }
        .social-links a {
          width: 44px;
          height: 44px;
          background: var(--color-bg-elevated);
          border: 1px solid var(--color-border);
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-secondary);
          text-decoration: none;
          cursor: pointer;
          transition: background-color var(--transition-fast),
                      color var(--transition-fast),
                      border-color var(--transition-fast);
        }
        .social-links a:hover {
          background: var(--color-bg-surface);
          color: var(--color-accent-green);
          border-color: var(--color-border-strong);
        }
        .footer-links-group h3,
        .footer-contact h3 {
          color: var(--color-text-primary);
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-semibold);
          margin: 0 0 var(--space-4);
        }
        .footer-links-group ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          gap: var(--space-3);
        }
        .footer-links-group a {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          text-decoration: none;
          cursor: pointer;
          transition: color var(--transition-fast), opacity var(--transition-fast);
        }
        .footer-links-group a:hover {
          color: var(--color-accent-green);
          opacity: 0.9;
          text-decoration: none;
        }
        .footer-contact {
          display: flex;
          flex-direction: column;
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          margin-bottom: var(--space-3);
        }
        .btn-small {
          min-height: 44px;
          padding: 0.5rem 1rem;
          font-size: var(--font-size-sm);
          margin-top: var(--space-4);
          align-self: flex-start;
          cursor: pointer;
        }
        .footer .btn-small:hover {
          transform: none;
          opacity: 0.85;
        }
        .footer-bottom {
          border-top: 1px solid var(--color-border);
          padding: var(--space-6) var(--space-4);
          background: var(--color-bg-surface);
        }
        .footer-bottom-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--space-4);
          font-size: var(--font-size-sm);
        }
        .copyright {
          color: var(--color-text-muted);
        }
        .footer-meta {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          color: var(--color-text-muted);
        }
        .scroll-top {
          position: fixed;
          bottom: var(--space-6);
          right: var(--space-6);
          width: 48px;
          height: 48px;
          background: var(--color-accent-gradient);
          border: none;
          border-radius: 50%;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-lg);
          transition: opacity var(--transition-fast), box-shadow var(--transition-fast);
          z-index: 100;
        }
        .scroll-top:hover {
          opacity: 0.85;
          box-shadow: var(--shadow-lg);
        }
        @media (max-width: 768px) {
          .footer-bottom-inner {
            flex-direction: column;
            text-align: center;
          }
          .scroll-top {
            bottom: var(--space-4);
            right: var(--space-4);
            width: 44px;
            height: 44px;
          }
        }
      `}</style>
    </footer>
  );
}

import { motion, useReducedMotion } from 'framer-motion';
import { Phone, Mail, Instagram, MapPin, Clock, MessageCircle } from 'lucide-react';
import { site } from '../config/site';

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const phoneDisplay = `+${site.whatsapp.slice(0, 2)} (${site.whatsapp.slice(2, 4)}) ${site.whatsapp.slice(4, 9)}-${site.whatsapp.slice(9)}`;

  const revealY = (delay = 0, duration = 0.6) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay, duration },
        };

  const revealX = (distance: number, delay = 0, duration = 0.6) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, x: distance },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { delay, duration },
        };

  return (
    <section id="contato" className="section contact-section">
      <div className="container">
        <motion.div {...revealY()} className="section-header">
          <h2 className="section-title">Fale com a gente</h2>
          <p className="section-subtitle">
            Entre em contato para orçamento gratuito ou tirar dúvidas
          </p>
        </motion.div>
        <div className="contact-grid">
          <motion.div className="contact-card primary" {...revealX(-20)}>
            <div className="contact-icon">
              <MessageCircle size={24} aria-hidden="true" />
            </div>
            <h3>WhatsApp</h3>
            <p className="contact-value">{phoneDisplay}</p>
            <p className="contact-desc">Contato direto com a nossa equipe</p>
            <a
              className="btn btn-primary"
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir WhatsApp
            </a>
          </motion.div>

          <motion.div className="contact-card" {...revealY(0.1)}>
            <div className="contact-icon">
              <Mail size={24} aria-hidden="true" />
            </div>
            <h3>E-mail</h3>
            <p className="contact-value">{site.email}</p>
            <p className="contact-desc">Para orçamentos detalhados</p>
            <a className="btn btn-secondary" href={`mailto:${site.email}`}>
              Enviar e-mail
            </a>
          </motion.div>

          <motion.div className="contact-card" {...revealY(0.2)}>
            <div className="contact-icon">
              <Instagram size={24} aria-hidden="true" />
            </div>
            <h3>Instagram</h3>
            <p className="contact-value">@{site.instagram}</p>
            <p className="contact-desc">Acompanhe nossos trabalhos</p>
            <a
              className="btn btn-secondary"
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Seguir no Instagram
            </a>
          </motion.div>

          <motion.div className="contact-card" {...revealX(20, 0.3)}>
            <div className="contact-icon">
              <MapPin size={24} aria-hidden="true" />
            </div>
            <h3>Atendimento</h3>
            <p className="contact-value">{site.serviceRegion}</p>
            <div className="contact-hours">
              <Clock size={16} aria-hidden="true" />
              <span>{site.hours}</span>
            </div>
            <p className="contact-desc">Visita técnica sob agendamento</p>
          </motion.div>
        </div>
        <motion.div className="contact-info" {...revealY(0.4)}>
          <div className="info-item">
            <Phone size={18} aria-hidden="true" />
            <span>Atendimento rápido e consultivo</span>
          </div>
          <div className="info-item">
            <Clock size={18} aria-hidden="true" />
            <span>Atendimento por WhatsApp</span>
          </div>
          <div className="info-item">
            <MapPin size={18} aria-hidden="true" />
            <span>Atendemos {site.state} e região metropolitana</span>
          </div>
        </motion.div>
      </div>
      <style>{`
        .contact-section {
          background: var(--color-bg-muted);
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
        }
        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--space-6);
          margin-top: 0;
          margin-bottom: var(--space-12);
        }
        .contact-card {
          background: var(--color-bg-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: var(--space-8);
          text-align: center;
          transition: border-color var(--transition-normal),
                      background-color var(--transition-normal);
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .contact-card:hover {
          border-color: var(--color-border-strong);
          background: var(--color-bg-elevated);
        }
        .contact-card.primary {
          background: linear-gradient(135deg, rgba(34,197,94,0.1), rgba(59,130,246,0.1));
          border-color: rgba(34,197,94,0.2);
        }
        .contact-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto var(--space-4);
          background: var(--color-bg-elevated);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-accent-green);
          border: 1px solid var(--color-border);
        }
        .contact-card h3 {
          margin: 0 0 var(--space-3);
          font-size: var(--font-size-xl);
          font-weight: var(--font-weight-semibold);
          color: var(--color-text-primary);
        }
        .contact-value {
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-medium);
          color: var(--color-text-primary);
          margin: 0 0 var(--space-2);
        }
        .contact-desc {
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          margin: 0 0 var(--space-6);
          flex-grow: 1;
        }
        .contact-hours {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          margin: var(--space-2) 0;
        }
        .contact-card .btn {
          width: 100%;
          min-height: 44px;
          justify-content: center;
          cursor: pointer;
        }
        .contact-card .btn:hover {
          transform: none;
          opacity: 0.9;
        }
        .contact-card .btn.btn-primary {
          color: white;
        }
        .contact-card .btn.btn-secondary {
          color: var(--color-text-primary);
        }
        .contact-info {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: var(--space-6);
          padding: var(--space-6);
          background: var(--color-bg-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
        }
        .info-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
        }
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
          .contact-info {
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </section>
  );
}

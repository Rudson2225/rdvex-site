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
    </section>
  );
}

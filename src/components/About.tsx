import { motion, useReducedMotion } from 'framer-motion';
import {
  MapPin,
  ClipboardList,
  Award,
  RefreshCw,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { about, whyChooseUs } from '../content/site-content.json';

const WHY_ICONS: Record<string, LucideIcon> = {
  'Atendimento local no Rio': MapPin,
  'Diagnóstico transparente': ClipboardList,
  'Experiência técnica comprovada': Award,
  'Suporte pós-serviço': RefreshCw,
  'Foco em pequenos negócios': Building2,
};

export default function About() {
  const reduceMotion = useReducedMotion();
  const revealX = (distance: number, delay = 0, duration = 0.6) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, x: distance },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { delay, duration },
        };
  const paragraphs = about.text.split('\n\n').filter(Boolean);

  return (
    <section id="sobre" className="section about-section">
      <div className="container">
        <div className="about-grid">
          <motion.div {...revealX(-20)}>
            <h2 className="section-title">{about.title}</h2>
            {paragraphs.map((p, i) => (
              <p key={p} className="about-text">
                {p}
              </p>
            ))}
          </motion.div>
          <motion.div className="about-card" {...revealX(20, 0.1)}>
            <div className="card-header">
              <h3>Por que escolher a RDVEX?</h3>
            </div>
            <div className="card-content">
              {whyChooseUs.map((item) => {
                const Icon: LucideIcon =
                  WHY_ICONS[item.title] ?? CheckCircle2;
                return (
                  <div key={item.title} className="why-item">
                    <div className="why-icon">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="why-title">{item.title}</h4>
                      <p className="why-desc">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

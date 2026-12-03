import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Users, Clock, Award } from 'lucide-react';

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

  const highlights = [
    { icon: Users, text: 'Atendimento consultivo personalizado' },
    { icon: Clock, text: 'Prazos cumpridos com transparência' },
    { icon: Award, text: 'Experiência técnica comprovada' },
    { icon: CheckCircle2, text: 'Orçamento detalhado sem surpresas' },
  ];

  return (
    <section id="sobre" className="section about-section">
      <div className="container">
        <div className="about-grid">
          <motion.div {...revealX(-20)}>
            <h2 className="section-title">Sobre a RDVEX</h2>
            <p className="about-text">
              A RDVEX nasceu para simplificar a relação entre tecnologia e pessoas.
              Entregamos soluções práticas de informática e desenvolvimento web com foco
              em resultado e comunicação clara.
            </p>
            <p className="about-text">
              Atendemos pessoas físicas e empresas no Rio de Janeiro e região, com
              serviços que vão desde manutenção preventiva até desenvolvimento de
              sistemas completos. Nossa missão é fazer a tecnologia trabalhar para você,
              não contra você.
            </p>
            <ul className="highlights">
              {highlights.map((item, i) => (
                <motion.li key={item.text} {...revealX(-10, i * 0.05, 0.4)}>
                  <item.icon size={20} aria-hidden="true" />
                  <span>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div className="about-card" {...revealX(20, 0.1)}>
            <div className="card-header">
              <h3>Por que escolher a RDVEX?</h3>
            </div>
            <div className="card-content">
              <p>
                Experiência técnica, processos organizados e preço justo.
                Você sabe o que está pagando e quando será entregue.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        .about-section {
          background: var(--color-bg-muted);
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
        }
        .about-section .section-title {
          text-align: left;
          margin-bottom: var(--space-6);
        }
        .about-grid {
          display: grid;
          gap: var(--space-12);
          align-items: start;
        }
        .about-text {
          color: var(--color-text-secondary);
          font-size: var(--font-size-lg);
          line-height: var(--line-height-normal);
          margin: 0 0 var(--space-6);
        }
        .highlights {
          list-style: none;
          padding: 0;
          margin: var(--space-8) 0 0;
          display: grid;
          gap: var(--space-4);
        }
        .highlights li {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          color: var(--color-text-primary);
          font-weight: var(--font-weight-medium);
        }
        .highlights li svg {
          color: var(--color-accent-green);
          flex-shrink: 0;
        }
        .about-card {
          background: var(--color-bg-elevated);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }
        .card-header {
          background: linear-gradient(135deg, rgba(34,197,94,0.1), rgba(59,130,246,0.1));
          padding: var(--space-6);
          border-bottom: 1px solid var(--color-border);
        }
        .card-header h3 {
          margin: 0;
          font-size: var(--font-size-xl);
          font-weight: var(--font-weight-semibold);
          color: var(--color-text-primary);
        }
        .card-content {
          padding: var(--space-6);
        }
        .card-content p {
          color: var(--color-text-secondary);
          margin: 0;
          line-height: var(--line-height-normal);
        }
        @media (min-width: 1024px) {
          .about-grid {
            grid-template-columns: 1.1fr 0.9fr;
          }
        }
      `}</style>
    </section>
  );
}

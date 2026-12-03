import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { site } from '../config/site';

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const revealY = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay },
        };

  const revealScale = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.6, delay },
        };

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <motion.div {...revealY()}>
            <span className="hero-badge">
              <Sparkles size={16} aria-hidden="true" />
              Manutenção e desenvolvimento TI
            </span>
            <h1 className="hero-title">
              Tecnologia para pessoas e empresas
            </h1>
            <p className="hero-subtitle">
              Manutenção de computadores, desenvolvimento web e suporte técnico com clareza em cada etapa. 
              Soluções práticas, atendimento consultivo e prazos cumpridos.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
                Orçamento via WhatsApp
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="btn btn-ghost" href="#servicos">
                Ver serviços
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
            <div className="trust">
              <div className="trust-item">
                <Clock size={16} aria-hidden="true" />
                <span>Atendimento rápido</span>
              </div>
              <div className="trust-separator" aria-hidden="true">•</div>
              <div className="trust-item">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Garantia nos serviços</span>
              </div>
              <div className="trust-separator" aria-hidden="true">•</div>
              <div className="trust-item">
                <Sparkles size={16} aria-hidden="true" />
                <span>Transparência total</span>
              </div>
            </div>
          </motion.div>
        </div>
        <motion.div className="hero-card" {...revealScale(0.2)}>
          <div className="tech-panel" aria-label="Serviços da RDVEX">
            <h2 className="tech-panel-title">Nossos serviços</h2>
            <ul className="tech-list">
              <li className="tech-item">
                <h3 className="tech-title">Manutenção de computadores</h3>
                <p className="tech-desc">
                  Diagnóstico completo e correção de falhas em desktops e notebooks. Desempenho, estabilidade e longevidade para seu equipamento.
                </p>
              </li>
              <li className="tech-item">
                <h3 className="tech-title">Desenvolvimento web</h3>
                <p className="tech-desc">
                  Sites responsivos, rápidos e otimizados para Google. Código limpo e escalável com foco em conversão.
                </p>
              </li>
              <li className="tech-item">
                <h3 className="tech-title">Suporte remoto</h3>
                <p className="tech-desc">
                  Atendimento rápido via acesso remoto seguro. Resolução de problemas sem sair de casa ou do escritório.
                </p>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
      <style>{`
        /* Estilos exclusivos do Hero: os gerais vivem em global.css */
        .trust {
          flex-wrap: wrap;
          align-items: center;
        }
        .trust-item {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }
        .trust-separator {
          opacity: 0.3;
        }
        .hero-actions .btn {
          min-height: 44px;
          cursor: pointer;
        }
        /* Hover sem transform: feedback por cor/opacidade */
        .hero .btn-primary:hover {
          transform: none;
          filter: none;
          opacity: 0.88;
        }
        .hero .btn-ghost:hover {
          transform: none;
        }
        .hero-card {
          overflow: hidden;
        }
        .hero-card > * {
          position: relative;
          z-index: 1;
        }
        @media (max-width: 768px) {
          .hero {
            padding: var(--space-12) 0 var(--space-8);
            min-height: auto;
          }
          .trust {
            flex-direction: column;
            align-items: flex-start;
          }
          .trust-separator {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}

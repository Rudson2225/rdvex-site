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
          <div className="card-glow" />
          <h2 className="hero-card-title">Diagnóstico gratuito</h2>
          <p>Envie uma mensagem agora e receba uma avaliação inicial sem compromisso.</p>
          <a 
            className="btn btn-secondary" 
            href={`${site.whatsappUrl}?text=Olá%2C%20gostaria%20de%20um%20diagnóstico`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Iniciar conversa
          </a>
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
        .hero-actions .btn,
        .hero-card .btn {
          min-height: 44px;
          cursor: pointer;
        }
        /* Hover sem transform: feedback por cor/opacidade */
        .hero .btn-primary:hover {
          transform: none;
          filter: none;
          opacity: 0.88;
        }
        .hero .btn-secondary:hover,
        .hero .btn-ghost:hover {
          transform: none;
        }
        .hero-card {
          overflow: hidden;
        }
        .hero-card .card-glow {
          position: absolute;
          top: -50%;
          right: -50%;
          bottom: auto;
          left: auto;
          width: 200%;
          height: 200%;
          background: conic-gradient(from 0deg, transparent, rgba(34,197,94,0.1), transparent 30%);
          opacity: 1;
          filter: none;
          pointer-events: none;
          z-index: 0;
        }
        .hero-card > *:not(.card-glow) {
          position: relative;
          z-index: 1;
        }
        .hero-card-title {
          font-size: var(--font-size-2xl);
          margin: 0 0 var(--space-4);
          color: var(--color-text-primary);
        }
        @media (prefers-reduced-motion: no-preference) {
          .hero-card {
            backdrop-filter: blur(12px) saturate(140%);
            -webkit-backdrop-filter: blur(12px) saturate(140%);
          }
          .hero-card .card-glow {
            animation: hero-glow-rotate 20s linear infinite;
          }
          @keyframes hero-glow-rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        }
        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1.2fr 0.8fr;
          }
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

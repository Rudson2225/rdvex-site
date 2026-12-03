import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqs, site } from '../config/site';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  const revealY = (delay = 0, duration = 0.6) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay, duration },
        };

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <motion.div {...revealY()} className="section-header">
          <div className="header-icon">
            <HelpCircle size={28} aria-hidden="true" />
          </div>
          <h2 className="section-title">Perguntas Frequentes</h2>
          <p className="section-subtitle">
            Tire suas dúvidas sobre nossos serviços de informática e desenvolvimento
          </p>
        </motion.div>
        <div className="faq-list">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={faq.question}
                className="faq-item"
                {...revealY(i * 0.03, 0.4)}
              >
                <button
                  id={`faq-button-${i}`}
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                >
                  <span>{faq.question}</span>
                  <motion.span
                    className="faq-chevron"
                    aria-hidden="true"
                    animate={reduceMotion ? undefined : { rotate: isOpen ? 180 : 0 }}
                    style={reduceMotion && isOpen ? { transform: 'rotate(180deg)' } : undefined}
                    transition={{ duration: reduceMotion ? 0 : 0.2 }}
                  >
                    <ChevronDown size={20} />
                  </motion.span>
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  className={`faq-answer-wrapper${isOpen ? ' is-open' : ''}`}
                >
                  <div className="faq-answer-inner">
                    <p className="faq-answer">{faq.answer}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        <motion.div className="faq-cta" {...revealY(0.3)}>
          <p>Não encontrou sua pergunta?</p>
          <a
            className="btn btn-primary"
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Fale conosco no WhatsApp
          </a>
        </motion.div>
      </div>
      <style>{`
        .faq-section {
          background: var(--color-bg-base);
        }
        .header-icon {
          width: 64px;
          height: 64px;
          margin: 0 auto var(--space-4);
          background: linear-gradient(135deg, rgba(34,197,94,0.15), rgba(59,130,246,0.15));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-accent-green);
          border: 1px solid var(--color-border);
        }
        .faq-list {
          max-width: 800px;
          margin: 0 auto var(--space-12);
        }
        .faq-item {
          background: var(--color-bg-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-4);
          overflow: hidden;
          transition: border-color var(--transition-normal),
                      background-color var(--transition-normal);
        }
        .faq-item:hover {
          border-color: var(--color-border-strong);
          background: var(--color-bg-elevated);
        }
        .faq-question {
          width: 100%;
          min-height: 44px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-4);
          padding: var(--space-6);
          background: transparent;
          border: none;
          color: var(--color-text-primary);
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-medium);
          text-align: left;
          cursor: pointer;
          transition: color var(--transition-fast);
        }
        .faq-question:hover {
          color: var(--color-accent-green);
        }
        .faq-question span {
          flex: 1;
          line-height: var(--line-height-snug);
        }
        .faq-chevron {
          display: inline-flex;
          flex-shrink: 0;
          color: var(--color-text-muted);
          transition: color var(--transition-fast);
        }
        .faq-item:hover .faq-chevron {
          color: var(--color-accent-green);
        }
        .faq-answer-wrapper {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows var(--transition-normal);
        }
        .faq-answer-wrapper.is-open {
          grid-template-rows: 1fr;
        }
        .faq-answer-inner {
          min-height: 0;
          overflow: hidden;
        }
        .faq-answer {
          margin: 0;
          padding: var(--space-6);
          border-top: 1px solid var(--color-border);
          color: var(--color-text-secondary);
          line-height: var(--line-height-normal);
          font-size: var(--font-size-sm);
        }
        .faq-cta {
          text-align: center;
          padding: var(--space-8);
          background: var(--color-bg-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          max-width: 600px;
          margin: 0 auto;
        }
        .faq-cta p {
          color: var(--color-text-secondary);
          font-size: var(--font-size-lg);
          margin: 0 0 var(--space-4);
        }
        .faq-cta .btn {
          min-height: 44px;
          cursor: pointer;
        }
        .faq-cta .btn:hover {
          transform: none;
          opacity: 0.9;
        }
        @media (max-width: 768px) {
          .faq-question {
            padding: var(--space-4);
            font-size: var(--font-size-sm);
          }
          .faq-answer {
            padding: var(--space-4);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .faq-answer-wrapper {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

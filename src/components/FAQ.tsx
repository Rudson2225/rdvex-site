import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { site } from '../config/site';
import { faq } from '../content/site-content.json';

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
          {faq.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={item.question}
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
                  <span>{item.question}</span>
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
                    <p className="faq-answer">{item.answer}</p>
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
    </section>
  );
}

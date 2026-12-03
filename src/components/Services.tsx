import { motion, useReducedMotion } from 'framer-motion';
import { LucideProps } from 'lucide-react';
import {
  Wrench,
  Code2,
  RefreshCw,
  ShieldAlert,
  Headphones,
  User,
  Wifi,
  Globe,
  ShoppingCart,
  Settings,
  HardDrive,
  Cpu,
  Mouse,
  Laptop,
  Printer,
  Lock,
  Cloud,
  Building2,
} from 'lucide-react';
import siteContent from '../content/site-content.json';

const services = siteContent.services;

/* Ícone de lucide-react mapeado pelo id real de cada serviço em site-content.json */
const ICONS: Record<string, React.ComponentType<LucideProps>> = {
  'manutencao-computadores': Wrench,
  'instalacao-software': Code2,
  formatacao: RefreshCw,
  'limpeza-virus': ShieldAlert,
  'suporte-remoto': Headphones,
  'suporte-presencial': User,
  'rede-wifi': Wifi,
  'desenvolvimento-web': Code2,
  'criacao-sites': Globe,
  ecommerce: ShoppingCart,
  'manutencao-preventiva': Settings,
  'recuperacao-dados': HardDrive,
  'upgrade-hardware': Cpu,
  perifericos: Mouse,
  'notebooks-desktops': Laptop,
  impressoras: Printer,
  'seguranca-digital': Lock,
  'backup-nuvem': Cloud,
  'consultoria-ti': Building2,
};

/* Destaques do Bento Grid: ocupam 2 colunas; os demais ocupam 1.
   Sem cards altos (sem span de linha > 1) para manter o bento
   equilibrado e previsível. Máximo de 2 colunas distintas por card. */
const WIDE_CARDS: string[] = [
  'manutencao-computadores',
  'desenvolvimento-web',
  'seguranca-digital',
];

export default function Services() {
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
    <section id="servicos" className="section">
      <div className="container">
        <motion.div {...revealY()} className="section-header">
          <h2 className="section-title">Serviços Completos de TI</h2>
          <p className="section-subtitle">
            Soluções de informática e tecnologia para manter seu negócio e equipamentos funcionando com excelência
          </p>
        </motion.div>
        <div className="services-grid">
          {services.map((service, i) => {
            const Icon = ICONS[service.id] ?? Code2;
            const colSpan = WIDE_CARDS.includes(service.id) ? 2 : 1;
            const isWide = colSpan === 2;
            const color = i % 2 === 0 ? 'var(--color-accent-green)' : 'var(--color-accent-blue)';
            return (
              <motion.article
                key={service.id}
                className={`service-card${isWide ? ' service-card--large' : ''}`}
                style={{ gridColumn: `span ${colSpan}` }}
                {...revealY(i * 0.05, 0.5)}
              >
                <div className="service-icon" style={{ color }}>
                  <Icon size={isWide ? 34 : 28} aria-hidden="true" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

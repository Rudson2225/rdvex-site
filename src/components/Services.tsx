import { motion, useReducedMotion } from 'framer-motion';
import { 
  Wrench, 
  Code2, 
  ShieldCheck, 
  Zap, 
  HardDrive, 
  Network, 
  Smartphone,
  Printer,
  Cloud,
  LockKeyhole,
  HardDriveUpload
} from 'lucide-react';

const services = [
  { 
    icon: Wrench, 
    title: 'Manutenção de PCs', 
    desc: 'Limpeza interna, troca de peças, upgrade e diagnóstico completo.',
    color: 'var(--color-accent-green)'
  },
  { 
    icon: Code2, 
    title: 'Desenvolvimento Web', 
    desc: 'Sites rápidos, responsivos e otimizados para conversão.',
    color: 'var(--color-accent-blue)'
  },
  { 
    icon: ShieldCheck, 
    title: 'Suporte Técnico', 
    desc: 'Suporte remoto e presencial com atendimento ágil.',
    color: 'var(--color-accent-green)'
  },
  { 
    icon: Zap, 
    title: 'Rede e Wi-Fi', 
    desc: 'Instalação e otimização de redes domésticas e empresariais.',
    color: 'var(--color-accent-blue)'
  },
  { 
    icon: HardDrive, 
    title: 'Recuperação de Dados', 
    desc: 'Recuperação de arquivos perdidos em HDs, SSDs e pendrives.',
    color: 'var(--color-accent-green)'
  },
  { 
    icon: Network, 
    title: 'Formatação e Instalação', 
    desc: 'Instalação de sistemas operacionais e softwares essenciais.',
    color: 'var(--color-accent-blue)'
  },
  { 
    icon: Smartphone, 
    title: 'Limpeza de Vírus', 
    desc: 'Remoção completa de malware, antivírus e proteção digital.',
    color: 'var(--color-accent-green)'
  },
  { 
    icon: Printer, 
    title: 'Periféricos e Impressoras', 
    desc: 'Configuração, manutenção e solução de problemas de impressão.',
    color: 'var(--color-accent-blue)'
  },
  { 
    icon: Cloud, 
    title: 'Backup em Nuvem', 
    desc: 'Configuração de backup automático e recuperação segura.',
    color: 'var(--color-accent-green)'
  },
  { 
    icon: LockKeyhole, 
    title: 'Segurança Digital', 
    desc: 'Consultoria em segurança, senhas e proteção de dados.',
    color: 'var(--color-accent-blue)'
  },
  { 
    icon: HardDriveUpload, 
    title: 'Manutenção Preventiva', 
    desc: 'Prevenção de falhas com limpeza e otimização periódica.',
    color: 'var(--color-accent-green)'
  },
  { 
    icon: Code2, 
    title: 'E-commerce', 
    desc: 'Lojas virtuais completas com checkout seguro e integração.',
    color: 'var(--color-accent-blue)'
  },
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
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              className="service-card"
              {...revealY(i * 0.05, 0.5)}
            >
              <div className="service-icon" style={{ color: service.color }}>
                <service.icon size={28} aria-hidden="true" />
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
      <style>{`
        /* Títulos/subtítulos e reduced-motion: global.css */
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: var(--space-6);
        }
        .service-card {
          background: rgba(17,24,39,0.5);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: var(--radius-lg);
          padding: var(--space-6);
        }
        .service-icon {
          width: 56px;
          height: 56px;
          border-radius: var(--radius-md);
          background: rgba(255,255,255,0.03);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: var(--space-4);
          border: 1px solid rgba(255,255,255,0.06);
        }
        .service-card h3 {
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-semibold);
          margin: 0 0 var(--space-3);
          color: var(--color-text-primary);
        }
        .service-card p {
          color: var(--color-text-secondary);
          margin: 0;
          line-height: var(--line-height-normal);
          font-size: var(--font-size-sm);
        }
        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

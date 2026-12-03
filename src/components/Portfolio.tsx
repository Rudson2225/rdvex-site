import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Code, ShoppingCart, Building, Globe } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { site } from '../config/site';

interface Project {
  icon: LucideIcon;
  title: string;
  description: string;
  category: string;
  tag: string;
  url?: string;
}

const projects: Project[] = [
  {
    icon: Globe,
    title: '『𝕽𝕯』ᴰᵉᵛ Portfolio',
    description: 'Portfolio pessoal com projetos de backend, APIs REST e arquitetura de software. Veja os trabalhos reais do desenvolvedor.',
    category: 'Portfolio Pessoal',
    tag: 'HTML + CSS + JS',
    url: 'https://rudson2225.github.io/'
  },
  {
    icon: Code,
    title: 'DevHub API',
    description: 'API REST de gerenciamento de projetos com ASP.NET Core, PostgreSQL, Entity Framework Core, JWT e Clean Architecture.',
    category: 'Backend API',
    tag: 'C# .NET',
    url: 'https://github.com/Rudson2225/devhub-api'
  },
  {
    icon: ShoppingCart,
    title: 'Minecraft Launcher',
    description: 'Launcher multiplataforma para rede de servidores Minecraft com instalação e atualização de modpacks.',
    category: 'Desktop App',
    tag: 'C# .NET',
    url: 'https://github.com/Rudson2225'
  },
  {
    icon: Building,
    title: 'IA e Robótica Experimental',
    description: 'Projetos com IA local, automação e hardware usando Raspberry Pi, ESP32 e Arduino.',
    category: 'IoT / Hardware',
    tag: 'Python / ESP32',
    url: 'https://github.com/Rudson2225'
  },
  {
    icon: Globe,
    title: 'Site Institucional Corporativo',
    description: 'Desenvolvimento de site moderno para escritório de advocacia com área de membros',
    category: 'Desenvolvimento Web',
    tag: 'React + Next.js'
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce de Moda',
    description: 'Loja virtual completa com integração de pagamentos e gestão de estoque',
    category: 'E-commerce',
    tag: 'Shopify + Custom'
  },
];

export default function Portfolio() {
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
    <section id="portfolio" className="section portfolio-section">
      <div className="container">
        <motion.div {...revealY()} className="section-header">
          <h2 className="section-title">Portfolio de Projetos</h2>
          <p className="section-subtitle">
            Alguns dos projetos de desenvolvimento web e sistemas que já realizamos
          </p>
        </motion.div>
        <div className="portfolio-grid">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              className="project-card"
              {...revealY(i * 0.05, 0.5)}
            >
              <div className="project-header">
                <div className="project-icon">
                  <project.icon size={24} aria-hidden="true" />
                </div>
                <span className="project-tag">{project.tag}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-meta">
                <span className="project-category">{project.category}</span>
                {project.url && (
                  <a
                    className="project-link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver projeto: ${project.title}`}
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    <span>Ver projeto</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
        <motion.div className="portfolio-cta" {...revealY(0.3, 0.6)}>
          <p>Tem um projeto em mente?</p>
          <a className="btn btn-primary" href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
            Vamos conversar
          </a>
        </motion.div>
      </div>
    </section>
  );
}

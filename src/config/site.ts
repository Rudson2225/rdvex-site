/**
 * Fonte única de verdade para dados públicos de contato e FAQs da RDVEX.
 * Valores extraídos dos componentes atualmente visíveis no site.
 */

export interface SiteInfo {
  name: string;
  url: string;
  email: string;
  whatsapp: string;
  whatsappUrl: string;
  instagram: string;
  instagramUrl: string;
  city: string;
  state: string;
  country: string;
  address: string;
  hours: string;
  serviceRegion: string;
}

export const site: SiteInfo = {
  name: 'RDVEX',
  url: 'https://rdvex.pages.dev',
  email: 'rdvex.contato@gmail.com',
  whatsapp: '5521987837387',
  whatsappUrl: 'https://wa.me/5521987837387',
  instagram: 'rdvex.tech',
  instagramUrl: 'https://instagram.com/rdvex.tech',
  city: 'Rio de Janeiro',
  state: 'RJ',
  country: 'BR',
  address: 'Rio de Janeiro, RJ, Brasil',
  hours: 'Seg-Sex: 9h às 18h',
  serviceRegion: 'Rio de Janeiro e região metropolitana',
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'Vocês atendem presencialmente ou apenas remoto?',
    answer:
      'Atendemos ambos! Para manutenção, formatação e instalação fazemos visitas presenciais no Rio de Janeiro e região. Para suporte técnico, configuração de software e consultoria, oferecemos suporte remoto eficiente.',
  },
  {
    question: 'Quanto tempo leva para formatar um computador?',
    answer:
      'O tempo depende da quantidade de programas e drivers a instalar e do estado do equipamento. Avaliamos cada caso e informamos o que será feito antes de executar o serviço.',
  },
  {
    question: 'Fazem recuperação de dados de HD com defeito?',
    answer:
      'Sim. Avaliamos o caso e tentamos recuperar dados em laboratório. Para HDs com falha física, encaminhamos a serviços especializados parceiros com segurança e confidencialidade.',
  },
  {
    question: 'Qual o prazo para desenvolvimento de sites?',
    answer:
      'O cronograma depende do escopo de cada projeto. Definimos as etapas, as entregas e os detalhes no orçamento antes de iniciar o desenvolvimento.',
  },
  {
    question: 'Oferecem garantia nos serviços?',
    answer:
      'Os serviços são acompanhados após a entrega e as peças seguem a garantia do fabricante. As condições de suporte e cobertura são informadas no orçamento de cada serviço.',
  },
  {
    question: 'Atendem empresas com contrato de suporte mensal?',
    answer:
      'Sim, oferecemos planos de suporte mensal para empresas com atendimento prioritário, manutenção preventiva agendada e relatórios de saúde dos sistemas.',
  },
  {
    question: 'Cobram para diagnóstico?',
    answer:
      'O diagnóstico inicial é gratuito via WhatsApp. Se for necessário avaliar presencialmente ou com softwares específicos, informamos previamente o valor e pedimos autorização.',
  },
  {
    question: 'Trabalham com notebooks e desktops de todas as marcas?',
    answer:
      'Sim, atendemos Dell, HP, Lenovo, Acer, Apple, customizados e qualquer outra marca. Também trabalhamos com periféricos, impressoras e dispositivos móveis.',
  },
];

import aidigitalImg from '../assets/aidigital.png'
import currencyImg from '../assets/currency.png'
import srAaImg from '../assets/sr-aa.png'

export const PROJECT_CATEGORIES = [
  'Todos',
  'Empresarial',
  'Web & React',
  'IA & Automação',
]

// Lista desacoplada de projetos e empreendimentos para facil manutencao futura
export const PROJECTS = [
  {
    id: 'aidigital',
    title: 'AIDigital',
    subtitle: 'Arquitetos da Infraestrutura Digital',
    category: 'Empresarial',
    featured: true,
    badge: 'Empreendimento',
    image: aidigitalImg,
    imageAlt: 'Logotipo da AIDigital — Arquitetos da Infraestrutura Digital',
    imageMode: 'contain-light',
    zoomable: false,
    description:
      'Empreendimento fundado por mim com foco em estruturar a presença e a operação digital de empresas por meio de três pilares integrados: Criação de Sites, Automação de Processos com IA e Gestão de Marketing Digital.',
    tags: [
      'Criação de Sites',
      'Automação de Processos com IA',
      'Gestão de Marketing Digital',
    ],
    links: [
      {
        label: 'Site Oficial',
        href: 'https://aidigitalmarketing.com.br',
        type: 'primary',
        icon: 'external',
      },
      {
        label: 'Instagram @ai.digitaal',
        href: 'https://www.instagram.com/ai.digitaal',
        type: 'secondary',
        icon: 'instagram',
      },
    ],
  },
  {
    id: 'currency-converter',
    title: 'Currency Converter',
    subtitle: 'Conversão Cambial & Criptomoedas em Tempo Real',
    category: 'Web & React',
    featured: false,
    badge: 'Web & React',
    image: currencyImg,
    imageAlt: 'Interface da aplicação web Currency Converter desenvolvida em React',
    imageMode: 'cover',
    zoomable: false,
    description:
      'Aplicação web desenvolvida em React para conversão cambial em tempo real, reunindo as principais moedas fiduciárias e criptomoedas do mercado global. O projeto possui arquitetura pensada para evolução contínua, com o objetivo de expandir gradualmente sua cobertura entre as cerca de 180 moedas oficiais reconhecidas pela Organização das Nações Unidas (ONU).',
    tags: ['React', 'JavaScript (ES6+)', 'APIs REST', 'Moedas & Cripto'],
    links: [
      {
        label: 'Acessar Projeto',
        href: 'https://carlosmacedo-byte.github.io/currency-converter',
        type: 'primary',
        icon: 'external',
      },
      {
        label: 'Repositório GitHub',
        href: 'https://github.com/carlosmacedo-byte/currency-converter',
        type: 'secondary',
        icon: 'github',
      },
    ],
  },
  {
    id: 'sr-aa',
    title: 'Agente de IA — Sr. AA',
    subtitle: 'Atendimento Inteligente Multicanal com n8n & LangChain',
    category: 'IA & Automação',
    featured: false,
    badge: 'IA & Automação',
    image: srAaImg,
    imageAlt:
      'Fluxo e identidade do Agente de IA Sr. AA desenvolvido com n8n, LangChain e Redis',
    imageMode: 'contain-light',
    zoomable: true,
    zoomCaption: 'Agente de IA — Sr. AA (n8n + LangChain + Redis)',
    description:
      'Agente de Inteligência Artificial desenvolvido para a AIDigital utilizando n8n e arquitetura LangChain. Projetado para realizar atendimento humanizado e contextualizado com buffer de memória (Redis), operando de forma integrada nos canais de WhatsApp, Telegram e site institucional da empresa.',
    tags: ['n8n', 'LangChain', 'Redis (Buffer de Memória)', 'Agente de IA'],
    channels: [
      {
        channel: 'WhatsApp',
        status: 'Online • Testar agente',
        href: 'https://wa.me/553172684546',
        icon: 'whatsapp',
        tone: 'green',
      },
      {
        channel: 'Telegram',
        status: 'Online • @sr_aa_bot',
        href: 'https://t.me/sr_aa_bot',
        icon: 'telegram',
        tone: 'blue',
      },
      {
        channel: 'GitHub',
        status: 'Acessar repositório',
        href: 'https://github.com/carlosmacedo-byte/Agent-AI-Sr-AA',
        icon: 'github',
        tone: 'zinc',
      },
    ],
  },
]

import {
  FaBrain,
  FaCss3Alt,
  FaDatabase,
  FaRobot,
  FaServer,
} from 'react-icons/fa'
import {
  FaChartLine,
  FaFilm,
  FaMagnifyingGlassChart,
  FaPalette,
  FaPenNib,
  FaShareNodes,
  FaWandMagicSparkles,
} from 'react-icons/fa6'
import {
  SiDocker,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLangchain,
  SiN8N,
  SiNodedotjs,
  SiReact,
  SiRedis,
} from 'react-icons/si'

// Blocos de stack tecnologica organizados exatamente conforme o briefing oficial
export const SKILL_GROUPS = [
  {
    id: 'fullstack',
    title: 'Desenvolvimento Full Stack (Júnior)',
    badge: 'Engenharia Web',
    description:
      'Base sólida em desenvolvimento web moderno com JavaScript, React e ecossistema Node.js para construir interfaces responsivas e APIs escaláveis.',
    accent: 'green',
    items: [
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
      { name: 'JavaScript (ES6+)', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#6EA85D' },
      { name: 'Express', icon: SiExpress, color: '#E4E4E7' },
      { name: 'APIs REST', icon: FaServer, color: '#6EA85D' },
      { name: 'Git & GitHub', icon: SiGit, color: '#F05032' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    ],
  },
  {
    id: 'ai-automation',
    title: 'Automação & Inteligência Artificial',
    badge: 'Fluxos & Agentes',
    description:
      'Arquitetura de fluxos inteligentes, agentes autônomos e pipelines de contexto com memória persistente voltados à eficiência operacional.',
    accent: 'blue',
    items: [
      { name: 'n8n', icon: SiN8N, color: '#EA4B71' },
      { name: 'Agentes de IA', icon: FaRobot, color: '#6EA85D' },
      { name: 'LangChain', icon: SiLangchain, color: '#8EC37E' },
      {
        name: 'RAG (Retrieval-Augmented Generation)',
        icon: FaDatabase,
        color: '#3B82F6',
      },
      { name: 'Redis (Buffer de Memória)', icon: SiRedis, color: '#DC382D' },
      {
        name: 'Engenharia de Prompt',
        icon: FaWandMagicSparkles,
        color: '#60A5FA',
      },
      { name: 'IA aplicada a Negócios', icon: FaBrain, color: '#F472B6' },
    ],
  },
  {
    id: 'marketing-growth',
    title: 'Marketing Digital & Growth',
    badge: 'Aquisição & Posicionamento',
    description:
      'Visão estratégica de crescimento digital integrando busca orgânica, posicionamento para IAs, tráfego, copywriting e conteúdo visual.',
    accent: 'blend',
    items: [
      {
        name: 'SEO / GEO (Otimização para IA)',
        icon: FaMagnifyingGlassChart,
        color: '#6EA85D',
      },
      {
        name: 'Gestão de Tráfego Pago e Orgânico',
        icon: FaChartLine,
        color: '#8EC37E',
      },
      { name: 'Copywriting', icon: FaPenNib, color: '#60A5FA' },
      {
        name: 'Gestão de Redes Sociais',
        icon: FaShareNodes,
        color: '#3B82F6',
      },
      { name: 'Canva', icon: FaPalette, color: '#00C4CC' },
      { name: 'Edição de Vídeo', icon: FaFilm, color: '#F472B6' },
    ],
  },
]

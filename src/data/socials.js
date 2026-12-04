import { Globe } from 'lucide-react'
import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from 'react-icons/fa'

// Dados principais de posicionamento conforme Briefing Oficial do Portfolio
export const PROFILE = {
  name: 'Carlos Macedo',
  monogram: '<CM />',
  location: 'Belo Horizonte - MG',
  domain: 'https://carlosmacedoo.com.br',
  domainLabel: 'carlosmacedoo.com.br',
  availability: 'Disponível para projetos e oportunidades',
  headline: 'Desenvolvedor Full Stack & Especialista em Automação com IA',
  subtitle:
    'Construindo aplicações web modernas em JavaScript/React e arquitetando agentes inteligentes e automações de processos que geram eficiência real para negócios.',
}

export const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/carlosmacedoo',
    href: 'https://www.linkedin.com/in/carlosmacedoo',
    icon: FaLinkedin,
    category: 'Carreira & Rede',
    accent: '#0A66C2',
    showInHero: true,
    showInFooter: true,
    showInContact: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/carlosmacedo-byte',
    href: 'https://github.com/carlosmacedo-byte',
    icon: FaGithub,
    category: 'Código & Repositórios',
    accent: '#E4E4E7',
    showInHero: true,
    showInFooter: true,
    showInContact: true,
  },
  {
    id: 'aidigital',
    label: 'Site AIDigital',
    handle: 'aidigitalmarketing.com.br',
    href: 'https://aidigitalmarketing.com.br',
    icon: Globe,
    category: 'Empreendimento',
    accent: '#49743D',
    showInHero: false,
    showInFooter: true,
    showInContact: true,
  },
  {
    id: 'instagram',
    label: 'Instagram AIDigital',
    handle: '@ai.digitaal',
    href: 'https://www.instagram.com/ai.digitaal',
    icon: FaInstagram,
    category: 'Social & Conteúdo',
    accent: '#E1306C',
    showInHero: false,
    showInFooter: true,
    showInContact: true,
  },
  {
    id: 'email',
    label: 'E-mail Profissional',
    handle: 'carloseduprofissional@outlook.com',
    href: 'mailto:carloseduprofissional@outlook.com',
    icon: FaEnvelope,
    category: 'Contato Direto',
    accent: '#1D4ED8',
    showInHero: false,
    showInFooter: true,
    showInContact: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Comercial',
    handle: '+55 (31) 98865-6419',
    href: 'https://wa.me/5531988656419',
    icon: FaWhatsapp,
    category: 'Atendimento Rápido',
    accent: '#25D366',
    showInHero: false,
    showInFooter: true,
    showInContact: true,
  },
]

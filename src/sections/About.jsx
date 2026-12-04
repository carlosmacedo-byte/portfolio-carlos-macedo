import { motion } from 'framer-motion'
import { Briefcase, Code2, ShieldCheck } from 'lucide-react'

const PILLARS = [
  {
    title: 'Formação Full Stack',
    subtitle: 'DevClub (início em 01/2026)',
    description:
      'Construção de base técnica sólida em JavaScript, React, Node.js, APIs REST e boas práticas para entregas limpas e escaláveis.',
    icon: Code2,
    tone: 'green',
  },
  {
    title: 'Visão Empreendedora',
    subtitle: 'Fundador da AIDigital',
    description:
      'Experiência prática criando automações inteligentes e estratégias digitais integradas focadas em resultados reais para empresas.',
    icon: Briefcase,
    tone: 'blue',
  },
  {
    title: 'Valores & Ética Profissional',
    subtitle: 'Princípios Bíblicos na Tecnologia',
    description:
      'Integridade nas entregas, transparência na comunicação, ética nas parcerias e respeito para colaborar de forma saudável em equipes.',
    icon: ShieldCheck,
    tone: 'green',
  },
]

export default function About() {
  return (
    <section id="sobre" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center rounded-full border border-aid-blue-400/50 bg-aid-blue-500/20 px-3 py-1 text-xs font-semibold tracking-wider text-aid-blue-300 uppercase">
            Quem Sou
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Engenharia de software, visão de negócios e propósito
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6 text-base leading-relaxed text-zinc-300 backdrop-blur-md sm:p-8 lg:col-span-7"
          >
            <p>
              Olá! Sou <strong className="font-semibold text-white">Carlos Macedo</strong>,
              natural de Belo Horizonte - MG, Desenvolvedor Full Stack em formação pela{' '}
              <strong className="font-semibold text-aid-green-300">DevClub</strong> (início
              em 01/2026) e fundador da{' '}
              <strong className="font-semibold text-aid-green-300">AIDigital</strong>.
            </p>

            <p>
              Minha atuação une a base técnica do desenvolvimento de software em JavaScript
              com a visão prática de negócios adquirida na criação de automações
              inteligentes e estratégias digitais. Aos 27 anos, sigo em evolução constante
              para construir soluções limpas, escaláveis e orientadas a resultados reais.
            </p>

            <p>
              Sou <strong className="font-semibold text-white">Cristão Evangélico</strong> e
              carrego os princípios bíblicos como meu manual de vida e bússola
              profissional. Essa base guia diretamente minha postura no mercado de
              tecnologia: integridade nas entregas, transparência na comunicação, ética nas
              parcerias e respeito para colaborar de forma saudável e produtiva em diferentes
              equipes e ambientes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 lg:col-span-5">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon
              const isGreen = pillar.tone === 'green'

              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + index * 0.08,
                    ease: 'easeOut',
                  }}
                  className={`group rounded-2xl p-[1.5px] transition-all duration-300 ${
                    isGreen
                      ? 'bg-gradient-to-br from-aid-green-400/80 via-aid-blue-500/65 to-aid-green-500/45 shadow-[0_0_26px_rgba(73,116,61,0.18)] hover:shadow-[0_0_34px_rgba(73,116,61,0.3)]'
                      : 'bg-gradient-to-br from-aid-blue-400/80 via-aid-green-500/60 to-aid-blue-500/45 shadow-[0_0_26px_rgba(29,78,216,0.22)] hover:shadow-[0_0_34px_rgba(29,78,216,0.36)]'
                  }`}
                >
                  <div className="flex h-full items-start gap-4 rounded-[14.5px] bg-[#0B0F17]/95 p-5 backdrop-blur-xl">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isGreen
                          ? 'border-aid-green-400/45 bg-aid-green-500/15 text-aid-green-300'
                          : 'border-aid-blue-400/50 bg-aid-blue-500/20 text-aid-blue-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="text-xs font-medium text-aid-green-300">
                        {pillar.subtitle}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

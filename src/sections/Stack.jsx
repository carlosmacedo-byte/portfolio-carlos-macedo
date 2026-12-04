import { motion } from 'framer-motion'
import { Bot, Code2, TrendingUp } from 'lucide-react'
import { SKILL_GROUPS } from '../data/skills'

const GROUP_ICONS = {
  fullstack: Code2,
  'ai-automation': Bot,
  'marketing-growth': TrendingUp,
}

const ACCENT_STYLES = {
  green: {
    badge: 'border-aid-green-400/45 bg-aid-green-500/15 text-aid-green-300',
    iconBox: 'border-aid-green-400/45 bg-aid-green-500/15 text-aid-green-300',
    frame:
      'bg-gradient-to-br from-aid-green-400/80 via-aid-blue-500/60 to-aid-green-500/45 shadow-[0_0_32px_rgba(73,116,61,0.18)] hover:shadow-[0_0_40px_rgba(73,116,61,0.28)]',
  },
  blue: {
    badge: 'border-aid-blue-400/50 bg-aid-blue-500/20 text-aid-blue-300',
    iconBox: 'border-aid-blue-400/50 bg-aid-blue-500/20 text-aid-blue-300',
    frame:
      'bg-gradient-to-br from-aid-blue-400/80 via-aid-green-500/55 to-aid-blue-500/45 shadow-[0_0_32px_rgba(29,78,216,0.2)] hover:shadow-[0_0_40px_rgba(29,78,216,0.34)]',
  },
  blend: {
    badge: 'border-aid-green-400/45 bg-aid-green-500/15 text-aid-green-300',
    iconBox: 'border-aid-green-400/45 bg-aid-green-500/15 text-aid-green-300',
    frame:
      'bg-gradient-to-br from-aid-green-400/75 via-aid-blue-400/70 to-aid-blue-500/45 shadow-[0_0_32px_rgba(73,116,61,0.18)] hover:shadow-[0_0_40px_rgba(29,78,216,0.3)]',
  },
}

export default function Stack() {
  return (
    <section id="stack" className="relative py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 -z-10 h-80 w-80 -translate-y-1/2 rounded-full bg-aid-blue-500/15 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center rounded-full border border-aid-green-400/40 bg-aid-green-500/15 px-3 py-1 text-xs font-semibold tracking-wider text-aid-green-300 uppercase">
            Stack Tecnológica
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="text-white">Competências </span>
            <span className="text-aid-green-400">técnicas</span>
          </h2>
          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-aid-green-400 to-aid-blue-500 shadow-[0_0_14px_rgba(73,116,61,0.55)]" />
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Ferramentas e tecnologias aplicadas no dia a dia para desenvolver aplicações web
            modernas, agentes de IA e estratégias orientadas a resultados.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, groupIndex) => {
            const GroupIcon = GROUP_ICONS[group.id] || Code2
            const styles = ACCENT_STYLES[group.accent] || ACCENT_STYLES.green

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: groupIndex * 0.08,
                  ease: 'easeOut',
                }}
                className={`rounded-2xl p-[1.5px] transition-all duration-300 ${styles.frame}`}
              >
                <div className="flex h-full flex-col rounded-[14.5px] bg-[#0B0F17]/95 p-6 backdrop-blur-xl">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${styles.iconBox}`}
                    >
                      <GroupIcon className="h-5 w-5" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${styles.badge}`}
                    >
                      {group.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-white sm:text-xl">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {group.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-2 gap-2.5">
                    {group.items.map((skill) => {
                      const SkillIcon = skill.icon
                      return (
                        <li
                          key={skill.name}
                          className="group/item inline-flex items-center gap-2 rounded-xl border border-white/15 bg-zinc-900/85 px-3 py-2 text-xs font-medium text-zinc-200 transition-all duration-200 hover:border-aid-green-400/55 hover:bg-zinc-900 hover:text-white hover:shadow-[0_0_16px_rgba(73,116,61,0.26)]"
                        >
                          <SkillIcon
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/item:scale-110"
                            style={{ color: skill.color }}
                            aria-hidden="true"
                          />
                          <span>{skill.name}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

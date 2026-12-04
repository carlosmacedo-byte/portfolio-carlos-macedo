import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin, Sparkles } from 'lucide-react'
import profileImg from '../assets/foto.webp'
import { PROFILE, SOCIAL_LINKS } from '../data/socials'

export default function Hero() {
  const heroSocials = SOCIAL_LINKS.filter((item) => item.showInHero)

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <div className="bg-tech-grid pointer-events-none absolute inset-0 -z-20 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-aid-green-500/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 -z-10 h-[320px] w-[420px] rounded-full bg-aid-blue-500/20 blur-[120px]"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-aid-green-400/35 bg-aid-green-500/15 px-3.5 py-1.5 text-xs font-medium text-aid-green-200 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aid-green-300 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-aid-green-400" />
            </span>
            {PROFILE.availability}
          </div>

          <p className="mt-6 font-display text-sm font-semibold tracking-widest text-aid-green-300 uppercase sm:text-base">
            {PROFILE.name}
          </p>

          <h1 className="mt-2 font-display text-3xl leading-[1.12] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Desenvolvedor Full Stack &amp;{' '}
            <span className="text-aid-green-400">
              Especialista em Automação com IA
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {PROFILE.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-aid-green-500 to-aid-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(73,116,61,0.34)] transition-all duration-300 hover:brightness-115 hover:shadow-[0_0_36px_rgba(29,78,216,0.48)]"
            >
              Explorar Projetos
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-all duration-300 hover:border-aid-green-400/50 hover:bg-white/10"
            >
              Entrar em Contato
              <ArrowUpRight className="h-4 w-4 text-aid-green-300" />
            </a>

            <div className="flex items-center gap-2.5 sm:ml-2">
              {heroSocials.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-zinc-300 backdrop-blur-md transition-all duration-200 hover:border-aid-green-400/50 hover:bg-white/10 hover:text-aid-green-300"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <img
              src={profileImg}
              alt="Carlos Macedo — Desenvolvedor Full Stack & Especialista em Automação com IA"
              className="h-full w-full object-cover object-[center_18%]"
            />

            <div className="absolute inset-x-3 bottom-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#09090B]/80 px-3.5 py-2.5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-200">
                  <MapPin className="h-3.5 w-3.5 text-aid-green-400" />
                  {PROFILE.location}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-aid-blue-300">
                  <Sparkles className="h-3.5 w-3.5 text-aid-blue-400" />
                  Fundador da AIDigital
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

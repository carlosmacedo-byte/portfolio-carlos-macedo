import { motion } from 'framer-motion'
import { ArrowUpRight, Clock, ExternalLink, ZoomIn } from 'lucide-react'
import { FaGithub, FaInstagram } from 'react-icons/fa'
import { SiTelegram, SiWhatsapp } from 'react-icons/si'

const LINK_ICONS = {
  external: ExternalLink,
  github: FaGithub,
  instagram: FaInstagram,
}

const CHANNEL_ICONS = {
  whatsapp: SiWhatsapp,
  telegram: SiTelegram,
  github: FaGithub,
}

const CHANNEL_TONES = {
  green: 'border-aid-green-400/35 bg-aid-green-500/15 text-aid-green-200',
  blue: 'border-aid-blue-400/50 bg-aid-blue-500/20 text-aid-blue-200',
  zinc: 'border-white/15 bg-white/5 text-zinc-200 hover:border-aid-green-400/50 hover:bg-white/10',
}

export default function ProjectCard({ project, isSpotlight = false, onOpenZoom }) {
  const isLightShowcase = project.imageMode === 'contain-light'

  const renderMedia = () => {
    const mediaClasses = isLightShowcase
      ? 'flex h-full w-full items-center justify-center rounded-xl bg-white/95 p-6 shadow-inner'
      : 'h-full w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-950'

    const imgClasses = isLightShowcase
      ? 'max-h-56 w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]'
      : 'h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]'

    if (project.zoomable) {
      return (
        <button
          type="button"
          onClick={() => onOpenZoom?.(project)}
          className={`group/zoom relative block w-full overflow-hidden rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-aid-green-400 ${
            isSpotlight ? 'h-64 lg:h-full lg:min-h-[280px]' : 'h-60 sm:h-64'
          }`}
          aria-label={`Ampliar imagem de ${project.title}`}
        >
          <div className={mediaClasses}>
            <img src={project.image} alt={project.imageAlt} className={imgClasses} />
          </div>
          <span className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent p-3 opacity-90 transition-opacity duration-300 group-hover/zoom:opacity-100">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-aid-green-400/45 bg-zinc-950/90 px-3 py-1.5 text-xs font-medium text-aid-green-200 shadow-lg backdrop-blur-md">
              <ZoomIn className="h-3.5 w-3.5 text-aid-green-400" />
              Ampliar fluxo / visão
            </span>
          </span>
        </button>
      )
    }

    return (
      <div
        className={`overflow-hidden rounded-xl ${
          isSpotlight ? 'h-64 lg:h-full lg:min-h-[280px]' : 'h-60 sm:h-64'
        }`}
      >
        <div className={mediaClasses}>
          <img src={project.image} alt={project.imageAlt} className={imgClasses} />
        </div>
      </div>
    )
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-all duration-300 hover:border-aid-green-400/45 hover:bg-white/[0.07] hover:shadow-[0_0_35px_rgba(73,116,61,0.16)] sm:p-6 ${
        isSpotlight ? 'lg:col-span-2' : ''
      }`}
    >
      <div
        className={`flex h-full flex-col gap-6 ${
          isSpotlight ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-8' : ''
        }`}
      >
        <div className={isSpotlight ? 'lg:col-span-5 lg:h-full' : ''}>{renderMedia()}</div>

        <div className={`flex flex-1 flex-col justify-between ${isSpotlight ? 'lg:col-span-7' : ''}`}>
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-aid-green-400/35 bg-aid-green-500/15 px-3 py-1 text-xs font-medium text-aid-green-300">
                {project.badge}
              </span>
              {project.featured && (
                <span className="inline-flex items-center rounded-full border border-aid-blue-400/50 bg-aid-blue-500/20 px-3 py-1 text-xs font-medium text-aid-blue-300">
                  Projeto Principal
                </span>
              )}
            </div>

            <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="mt-1 text-sm font-medium text-aid-green-300">
                {project.subtitle}
              </p>
            )}

            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              {project.description}
            </p>

            {project.tags?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-zinc-900/70 px-2.5 py-1 text-xs font-medium text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {project.links?.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              {project.links.map((link) => {
                const Icon = LINK_ICONS[link.icon] || ExternalLink
                const isPrimary = link.type === 'primary'

                return (
                  <div key={link.label} className="flex flex-wrap items-center gap-2">
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        isPrimary
                          ? 'inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-aid-green-500 to-aid-blue-500 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:brightness-115'
                          : 'inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-aid-green-400/50 hover:bg-white/10 hover:text-white'
                      }
                    >
                      <Icon className="h-4 w-4" />
                      {link.label}
                    </a>
                    {link.note && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-200">
                        <Clock className="h-3 w-3" />
                        {link.note}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {project.channels?.length > 0 && (
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="mb-2.5 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                Canais do Agente &amp; Repositório
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {project.channels.map((item) => {
                  const ChannelIcon = CHANNEL_ICONS[item.icon] || Clock
                  const toneClass = CHANNEL_TONES[item.tone] || CHANNEL_TONES.zinc

                  if (item.href) {
                    return (
                      <a
                        key={item.channel}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group/channel flex items-start justify-between gap-2 rounded-xl border px-3 py-2.5 transition-all duration-200 hover:brightness-125 ${toneClass}`}
                      >
                        <div className="flex min-w-0 items-start gap-2.5">
                          <ChannelIcon className="mt-0.5 h-4 w-4 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white">
                              {item.channel}
                            </p>
                            <p className="text-[11px] leading-snug opacity-95">
                              {item.status}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-75 transition-transform duration-200 group-hover/channel:translate-x-0.5 group-hover/channel:-translate-y-0.5 group-hover/channel:opacity-100" />
                      </a>
                    )
                  }

                  return (
                    <div
                      key={item.channel}
                      className={`flex items-start gap-2.5 rounded-xl border px-3 py-2.5 ${toneClass}`}
                    >
                      <ChannelIcon className="mt-0.5 h-4 w-4 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white">{item.channel}</p>
                        <p className="text-[11px] leading-snug opacity-90">{item.status}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}

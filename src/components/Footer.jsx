import { ArrowUp } from 'lucide-react'
import { PROFILE, SOCIAL_LINKS } from '../data/socials'

export default function Footer() {
  const footerSocials = SOCIAL_LINKS.filter((item) => item.showInFooter)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/10 bg-[#09090B]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-white">
            &copy; 2026 {PROFILE.name}
          </p>
          <p className="mt-0.5 text-xs text-zinc-400">
            {PROFILE.domainLabel} &bull; {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {footerSocials.map((item) => {
            const Icon = item.icon
            const isMail = item.href.startsWith('mailto:')

            return (
              <a
                key={item.id}
                href={item.href}
                target={isMail ? undefined : '_blank'}
                rel={isMail ? undefined : 'noopener noreferrer'}
                aria-label={item.label}
                title={`${item.label} (${item.handle})`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-all duration-200 hover:border-aid-green-400/50 hover:bg-white/10 hover:text-aid-green-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            )
          })}
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-300 transition-all duration-200 hover:border-aid-green-400/50 hover:bg-white/10 hover:text-white"
        >
          Voltar ao topo
          <ArrowUp className="h-3.5 w-3.5 text-aid-green-400" />
        </button>
      </div>
    </footer>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/socials'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLinkClick = () => {
    setMobileMenuOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#09090B]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          onClick={handleLinkClick}
          className="group flex items-center gap-2.5 text-zinc-100 focus:outline-none"
        >
          <img
            src="/favicon.svg"
            alt=""
            aria-hidden="true"
            className="h-9 w-9 rounded-xl transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(73,116,61,0.45)]"
          />
          <span className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
            {PROFILE.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-aid-green-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contato"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-aid-green-500 to-aid-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_22px_rgba(73,116,61,0.3)] transition-all duration-300 hover:brightness-115 hover:shadow-[0_0_28px_rgba(29,78,216,0.48)]"
          >
            Falar Comigo
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2 text-zinc-200 transition-colors hover:border-aid-green-400/50 hover:text-white md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-white/10 bg-[#09090B]/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-aid-green-300"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contato"
                onClick={handleLinkClick}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-aid-green-500 to-aid-blue-500 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Entrar em Contato
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

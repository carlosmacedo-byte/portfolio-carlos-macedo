import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import ImageZoomModal from '../components/ImageZoomModal'
import ProjectCard from '../components/ProjectCard'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects'

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [zoomedProject, setZoomedProject] = useState(null)

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  return (
    <section id="projetos" className="relative py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 -z-10 h-96 w-96 rounded-full bg-aid-green-500/15 blur-[130px]"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-aid-green-400/40 bg-aid-green-500/15 px-3 py-1 text-xs font-semibold tracking-wider text-aid-green-300 uppercase">
              Projetos &amp; Empreendimento
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              <span className="text-white">Meu </span>
              <span className="text-aid-green-400">Portfólio</span>
            </h2>
            <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-aid-green-400 to-aid-blue-500 shadow-[0_0_14px_rgba(73,116,61,0.55)]" />
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Do empreendimento próprio em infraestrutura digital a aplicações em React e
              agentes inteligentes com n8n, LangChain e Redis.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-md"
            role="tablist"
            aria-label="Filtrar projetos por categoria"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-aid-green-500 to-aid-blue-500 shadow-[0_0_18px_rgba(73,116,61,0.35)]"
                    />
                  )}
                  {category}
                </button>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isSpotlight={Boolean(project.featured)}
                onOpenZoom={(selected) => setZoomedProject(selected)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ImageZoomModal
        isOpen={Boolean(zoomedProject)}
        image={zoomedProject?.image}
        alt={zoomedProject?.imageAlt}
        title={zoomedProject?.title}
        subtitle={zoomedProject?.zoomCaption || zoomedProject?.subtitle}
        onClose={() => setZoomedProject(null)}
      />
    </section>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects, projectFilters } from '../data/business'

const ease = [0.22, 1, 0.36, 1]

export default function FeaturedWork() {
  const [filter, setFilter] = useState('All')
  const visible =
    filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="bg-offwhite px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-content">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease }}
            className="font-display text-4xl text-charcoal md:text-5xl"
          >
            Selected work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="max-w-sm font-sans text-sm text-stone"
          >
            A closer look at the projects, ideas and work we bring together.
          </motion.p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {projectFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`border px-4 py-2 font-mono text-[11px] tracking-widest2 uppercase transition-all duration-300 ease-premium ${
                filter === f
                  ? 'border-charcoal bg-charcoal text-warmwhite'
                  : 'border-line text-stone hover:border-charcoal hover:text-charcoal'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Editorial mixed-size grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:mt-14 md:grid-cols-2 md:gap-8">
          {visible.map((project, i) => (
            <motion.a
              key={project.id}
              href="#contact"
              data-cursor="EXPLORE"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease, delay: (i % 2) * 0.1 }}
              className={`group relative block overflow-hidden ${
                project.size === 'large' ? 'md:col-span-2' : 'md:col-span-1'
              }`}
            >
              <div
                className={`overflow-hidden bg-line ${
                  project.size === 'large' ? 'aspect-[16/9]' : 'aspect-[4/5]'
                }`}
              >
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.category} project by ${project.location}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/0 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute inset-0 flex items-end p-6 md:p-8">
                  <div className="flex w-full items-end justify-between opacity-0 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    <div>
                      <p className="font-mono text-[11px] tracking-widest2 text-brass">
                        PROJECT {project.id}
                      </p>
                      <p className="mt-1 font-display text-xl text-warmwhite">
                        {project.name}
                      </p>
                    </div>
                    <span className="flex items-center gap-1 font-mono text-[11px] tracking-widest2 text-warmwhite">
                      EXPLORE PROJECT
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <p className="font-mono text-[11px] tracking-widest2 text-brass">
                    {project.category.toUpperCase()}
                  </p>
                  <h3 className="mt-1 font-display text-xl text-charcoal">
                    {project.name}
                  </h3>
                  <p className="mt-1 font-sans text-sm text-stone">
                    {project.location} &middot; {project.description}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

export default function CinematicCTA() {
  return (
    <section className="relative flex h-[70vh] min-h-[440px] items-center justify-center overflow-hidden bg-charcoal">
      <motion.img
        src="/images/project-house-sk.jpg"
        alt="Dhakwan Architects — The House of SK, a completed residential project"
        initial={{ scale: 1.1, opacity: 0.5 }}
        whileInView={{ scale: 1, opacity: 0.45 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/40" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease }}
          className="font-display text-4xl leading-tight text-warmwhite md:text-6xl"
        >
          Good work
          <br />
          deserves to be seen.
        </motion.h2>

        <motion.a
          href="#projects"
          data-cursor="VIEW"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease, delay: 0.2 }}
          className="mt-8 inline-flex items-center gap-2 border border-warmwhite/40 px-7 py-3.5 font-mono text-[11px] tracking-widest2 uppercase text-warmwhite transition-all duration-300 ease-premium hover:bg-warmwhite hover:text-charcoal"
        >
          View Projects
          <ArrowUpRight size={14} />
        </motion.a>
      </div>
    </section>
  )
}

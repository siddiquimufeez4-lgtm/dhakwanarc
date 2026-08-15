import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export default function Intro() {
  return (
    <section id="about" className="bg-warmwhite px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-content grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-8 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease }}
          className="md:col-span-6"
        >
          <span className="font-mono text-[11px] tracking-widest2 text-brass">
            OUR APPROACH
          </span>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] text-charcoal md:text-5xl">
            Built around your requirements.
          </h2>
          <p className="mt-8 max-w-lg font-sans text-lg leading-relaxed text-stone">
            Every project begins with a requirement, an idea or a vision. Our
            approach is to understand that vision, develop the right
            solution and bring it together with attention to detail.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease }}
          className="md:col-span-6"
        >
          <div className="aspect-[4/5] overflow-hidden bg-line">
            <img
              src="/images/project-living-room.jpg"
              alt="Dhakwan Architects — a completed living room interior project"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

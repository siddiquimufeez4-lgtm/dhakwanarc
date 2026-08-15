import { motion } from 'framer-motion'
import { approach } from '../data/business'

const ease = [0.22, 1, 0.36, 1]

export default function Expertise() {
  return (
    <section className="bg-offwhite px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-content">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease }}
          className="font-display text-4xl text-charcoal md:text-5xl"
        >
          Our approach
        </motion.h2>

        <div className="mt-14 grid grid-cols-1 divide-y divide-line border-t border-line md:mt-20 md:grid-cols-4 md:divide-x md:divide-y-0">
          {approach.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease, delay: i * 0.08 }}
              className="py-8 md:px-8 md:py-4 first:pl-0"
            >
              <span className="font-display text-5xl text-brass/30 md:text-6xl">
                {item.id}
              </span>
              <h3 className="mt-4 font-display text-2xl text-charcoal">
                {item.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-stone">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

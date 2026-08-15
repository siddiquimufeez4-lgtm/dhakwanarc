import { motion } from 'framer-motion'
import { gallery } from '../data/business'

const ease = [0.22, 1, 0.36, 1]

// varying heights to create a masonry rhythm
const heights = ['aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-square', 'aspect-[3/4]', 'aspect-[4/5]', 'aspect-square', 'aspect-[3/4]']

export default function Gallery() {
  return (
    <section id="gallery" className="bg-charcoal px-6 py-24 text-warmwhite md:px-10 md:py-32">
      <div className="mx-auto max-w-content">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease }}
          className="font-display text-4xl md:text-5xl"
        >
          Work that speaks for itself.
        </motion.h2>
        <p className="mt-3 max-w-md font-sans text-sm text-warmwhite/40">
          A closer look at completed and in-progress project photography.
        </p>

        <div className="mt-14 columns-2 gap-4 md:mt-20 md:columns-3 md:gap-6">
          {gallery.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease, delay: (i % 3) * 0.08 }}
              data-cursor="VIEW"
              className={`mb-4 overflow-hidden md:mb-6 ${heights[i % heights.length]} break-inside-avoid group cursor-pointer`}
            >
              <img
                src={src}
                alt="Dhakwan Architects project photography"
                className="h-full w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

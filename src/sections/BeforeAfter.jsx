import { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { beforeAfter } from '../data/business'

const ease = [0.22, 1, 0.36, 1]

export default function BeforeAfter() {
  const containerRef = useRef(null)
  const [position, setPosition] = useState(50)
  const dragging = useRef(false)

  const updateFromClientX = useCallback((clientX) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, pct)))
  }, [])

  const handlePointerDown = (e) => {
    dragging.current = true
    updateFromClientX(e.clientX ?? e.touches?.[0]?.clientX)
  }
  const handlePointerMove = (e) => {
    if (!dragging.current) return
    updateFromClientX(e.clientX ?? e.touches?.[0]?.clientX)
  }
  const stopDragging = () => {
    dragging.current = false
  }

  return (
    <section className="bg-warmwhite px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-content">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease }}
          className="font-display text-4xl text-charcoal md:text-5xl"
        >
          Construction to completion.
        </motion.h2>
        <p className="mt-3 max-w-md font-sans text-sm text-stone">
          Real project photography — drag to compare a project mid-construction
          with a separate completed home, illustrating the journey from site
          to finished result.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease, delay: 0.15 }}
          ref={containerRef}
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onTouchStart={handlePointerDown}
          onTouchMove={handlePointerMove}
          onTouchEnd={stopDragging}
          className="relative mt-12 aspect-[16/10] w-full select-none overflow-hidden bg-line md:mt-16 md:aspect-[21/9]"
        >
          <img
            src={beforeAfter.after}
            alt="Dhakwan Architects — a completed residential project"
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
          <div
            className="absolute inset-0 h-full w-full overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={beforeAfter.before}
              alt="Dhakwan Architects — a project under construction"
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>

          <div
            className="absolute top-0 bottom-0 z-10 flex w-0.5 -translate-x-1/2 cursor-ew-resize items-center justify-center bg-warmwhite"
            style={{ left: `${position}%` }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-warmwhite shadow-lg">
              <span className="font-mono text-[10px] text-charcoal">↔</span>
            </div>
          </div>

          <span className="absolute left-4 top-4 font-mono text-[11px] tracking-widest2 uppercase text-warmwhite drop-shadow">
            In Progress
          </span>
          <span className="absolute right-4 top-4 font-mono text-[11px] tracking-widest2 uppercase text-warmwhite drop-shadow">
            Completed
          </span>
        </motion.div>
      </div>
    </section>
  )
}

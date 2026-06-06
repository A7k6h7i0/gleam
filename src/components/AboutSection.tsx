import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="bg-white py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-block text-xs font-semibold tracking-[0.3em] text-gleam-accent uppercase"
        >
          About Us
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-8 font-[family-name:var(--font-heading)] text-3xl leading-snug font-medium text-gleam-dark sm:text-4xl md:text-5xl"
        >
          We&apos;re Gleam a small and enthusiastic photography studio based in New York
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto max-w-2xl text-sm leading-[1.9] text-gleam-text md:text-base"
        >
          We love photography and travel for meeting new beautiful people all over the world.
          Propriae voluptaria dissentias nam ei, posse diceret inciderint cum ut, gubergren
          sadipscing ei vim. Ancillae torquatos in nec, impetus nostrum ea eos.
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-10 h-px w-16 origin-center bg-gleam-accent"
        />
      </div>
    </section>
  )
}

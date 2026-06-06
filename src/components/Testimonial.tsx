import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { images } from '../data/content'

export default function Testimonial() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="relative bg-cover bg-center bg-no-repeat py-24 md:py-32"
      style={{ backgroundImage: `url('${images.slider2}')` }}
    >
      <div className="absolute inset-0 bg-gleam-dark/75" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center lg:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8 font-[family-name:var(--font-heading)] text-6xl text-gleam-accent md:text-8xl"
        >
          &ldquo;
        </motion.div>
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-8 font-[family-name:var(--font-heading)] text-xl leading-relaxed font-normal text-white italic md:text-2xl lg:text-3xl"
        >
          The creativity and talent of the Gleam team was amazing. Pro in hinc exerci
          gloriatur, ius ut agam consectetuer, quo te euismod corrumpit.
        </motion.blockquote>
        <motion.cite
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-sm font-semibold tracking-[0.15em] text-gleam-accent uppercase not-italic"
        >
          Anna Jones - Bride
        </motion.cite>
      </div>
    </section>
  )
}

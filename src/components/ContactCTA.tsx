import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function ContactCTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" ref={ref} className="bg-gleam-dark py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-4 font-[family-name:var(--font-heading)] text-3xl font-medium !text-white md:text-4xl"
        >
          We love meeting new people. If you want to work with us send a message.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a
            href="#contact"
            className="mt-8 inline-block border border-gleam-accent bg-gleam-accent px-10 py-3.5 text-xs font-semibold tracking-[0.2em] text-white uppercase transition-all duration-500 hover:bg-transparent hover:text-gleam-accent"
          >
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  )
}

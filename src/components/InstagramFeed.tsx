import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { instagramImages } from '../data/content'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 448 512" className={className} fill="currentColor">
      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zM370.9 369.9c-2.6 0-5.1-.5-7.4-1.4l-81.2 81.2c-1.5 1.5-3.5 2.3-5.6 2.3H144c-4.4 0-8-3.6-8-8V144c0-4.4 3.6-8 8-8h192c4.4 0 8 3.6 8 8v81.7c.7.5 1.4 1.1 2.1 1.7l81.2-81.2c.9-2.3 1.4-4.8 1.4-7.4 0-8.8-7.2-16-16-16h-224c-8.8 0-16 7.2-16 16v224c0 8.8 7.2 16 16 16h224c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16z" />
    </svg>
  )
}

export default function InstagramFeed() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section ref={ref} className="bg-white">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-center gap-2 border-b border-gleam-border py-4"
      >
        <InstagramIcon className="h-4 w-4 text-gleam-accent" />
        <span className="text-xs font-semibold tracking-[0.2em] text-gleam-dark uppercase">
          @gleamstudio
        </span>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
        {instagramImages.map((img, index) => (
          <motion.a
            key={img.alt}
            href="#"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group relative aspect-square overflow-hidden"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-gleam-accent/0 transition-all duration-500 group-hover:bg-gleam-accent/60">
              <InstagramIcon className="h-6 w-6 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

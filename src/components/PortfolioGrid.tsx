import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { portfolioItems } from '../data/content'

export default function PortfolioGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <section id="portfolio" ref={ref} className="bg-white pb-20 md:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center md:mb-16"
        >
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-medium text-gleam-dark md:text-4xl">
            Our Latest Works
          </h2>
        </motion.div>

        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
          {portfolioItems.map((item, index) => (
            <motion.a
              key={item.title}
              href="#"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group relative mb-4 block break-inside-avoid overflow-hidden lg:mb-5"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  style={{ aspectRatio: item.tall ? '3/4' : '4/3' }}
                />
                <div className="absolute inset-0 bg-gleam-dark/0 transition-all duration-500 group-hover:bg-gleam-dark/50" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <span className="translate-y-4 font-[family-name:var(--font-heading)] text-2xl text-white transition-transform duration-500 group-hover:translate-y-0 md:text-3xl">
                    {item.title}
                  </span>
                </div>
              </div>
              <div className="mt-3 text-center lg:hidden">
                <h3 className="font-[family-name:var(--font-heading)] text-xl text-gleam-dark">
                  {item.title}
                </h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { blogPosts } from '../data/content'

export default function BlogSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="blog" ref={ref} className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center font-[family-name:var(--font-heading)] text-3xl font-medium text-gleam-dark md:mb-16 md:text-4xl"
        >
          Read Our Blog
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group"
            >
              <a href="#" className="block">
                <div className="relative mb-5 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="aspect-[17/16] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gleam-accent/0 transition-colors duration-500 group-hover:bg-gleam-accent/20" />
                </div>
                <h3 className="mb-3 font-[family-name:var(--font-heading)] text-2xl text-gleam-dark transition-colors group-hover:text-gleam-accent">
                  {post.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gleam-text">{post.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-gleam-accent uppercase transition-gap duration-300 group-hover:gap-3">
                  Read More <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules'
import { motion } from 'framer-motion'
import type { Swiper as SwiperType } from 'swiper'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { heroSlides } from '../data/content'

export default function HeroSlider() {
  const swiperRef = useRef<SwiperType | null>(null)

  return (
    <section id="home" className="relative h-screen min-h-[600px] w-full">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        effect="fade"
        speed={1200}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true, el: '.hero-pagination' }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
        }}
        className="h-full w-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[8000ms] ease-out"
                style={{ backgroundImage: `url('${slide.image}')` }}
              />
              <div className="absolute inset-0 bg-black/35" />
              <div className="relative z-10 flex h-full items-center">
                <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-2xl"
                  >
                    <h1 className="mb-4 font-[family-name:var(--font-heading)] text-4xl leading-tight font-medium text-white sm:text-5xl md:text-6xl lg:text-7xl">
                      {slide.title}
                    </h1>
                    <p className="mb-8 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                      {slide.subtitle}
                    </p>
                    <a
                      href="#about"
                      className="inline-block border border-white px-8 py-3 text-xs font-semibold tracking-[0.2em] text-white uppercase transition-all duration-500 hover:bg-white hover:text-gleam-dark"
                    >
                      {slide.cta}
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="hero-pagination absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2" />

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => swiperRef.current?.slidePrev()}
        className="swiper-button-prev-custom absolute top-1/2 left-4 z-20 -translate-y-1/2 text-white/70 hover:text-white md:left-8"
      >
        <ChevronLeft className="h-8 w-8 md:h-10 md:w-10" strokeWidth={1} />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => swiperRef.current?.slideNext()}
        className="swiper-button-next-custom absolute top-1/2 right-4 z-20 -translate-y-1/2 text-white/70 hover:text-white md:right-8"
      >
        <ChevronRight className="h-8 w-8 md:h-10 md:w-10" strokeWidth={1} />
      </button>
    </section>
  )
}

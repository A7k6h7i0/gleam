import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { images, navItems } from '../data/content'

const socialLinks = [
  {
    label: 'Facebook',
    href: '#',
    icon: (
      <svg viewBox="0 0 320 512" className="h-4 w-4 fill-current">
        <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
      </svg>
    ),
  },
  {
    label: 'Twitter',
    href: '#',
    icon: (
      <svg viewBox="0 0 512 512" className="h-4 w-4 fill-current">
        <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 448 512" className="h-4 w-4 fill-current">
        <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zM370.9 369.9c-2.6 0-5.1-.5-7.4-1.4l-81.2 81.2c-1.5 1.5-3.5 2.3-5.6 2.3H144c-4.4 0-8-3.6-8-8V144c0-4.4 3.6-8 8-8h192c4.4 0 8 3.6 8 8v81.7c.7.5 1.4 1.1 2.1 1.7l81.2-81.2c.9-2.3 1.4-4.8 1.4-7.4 0-8.8-7.2-16-16-16h-224c-8.8 0-16 7.2-16 16v224c0 8.8 7.2 16 16 16h224c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16z" />
      </svg>
    ),
  },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white py-3 shadow-[0_1px_15px_rgba(0,0,0,0.05)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#home" className="relative z-10 block">
            <img
              src={scrolled ? images.logoDark : images.logoWhite}
              alt="Gleam"
              width={215}
              height={56}
              className="h-10 w-auto transition-opacity duration-300 md:h-12"
            />
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="group relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <a
                  href={item.href}
                  className={`relative flex items-center gap-1 text-xs font-semibold tracking-[0.15em] uppercase transition-colors duration-300 ${
                    scrolled ? 'text-gleam-dark hover:text-gleam-accent' : 'text-white hover:text-white'
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3 w-3 opacity-60" />}
                  <span
                    className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-500 group-hover:w-full ${
                      scrolled ? 'bg-gleam-accent' : 'bg-white'
                    }`}
                  />
                </a>
                {item.children && (
                  <div
                    className={`absolute top-full left-0 min-w-[220px] pt-4 transition-all duration-300 ${
                      openDropdown === item.label
                        ? 'visible translate-y-0 opacity-100'
                        : 'invisible -translate-y-2 opacity-0'
                    }`}
                  >
                    <ul className="bg-white py-4 shadow-[1px_1px_15px_rgba(0,0,0,0.05)]">
                      {item.children.map((child) => (
                        <li key={child}>
                          <a
                            href="#"
                            className="block px-8 py-2 text-xs text-gleam-dark transition-all duration-300 hover:translate-x-3 hover:text-gleam-accent"
                          >
                            {child}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <ul className="hidden items-center gap-4 lg:flex">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-label={link.label}
                  className={`transition-colors duration-300 hover:text-gleam-accent ${
                    scrolled ? 'text-gleam-dark' : 'text-white'
                  }`}
                >
                  {link.icon}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen(true)}
            className={`relative z-10 lg:hidden ${scrolled ? 'text-gleam-dark' : 'text-white'}`}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-[70] flex h-full w-[85%] max-w-sm flex-col bg-gleam-dark p-8 lg:hidden"
            >
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="mb-8 self-end text-white"
              >
                <X className="h-6 w-6" />
              </button>
              <nav className="flex flex-col gap-1">
                {navItems.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-white/10 py-4 font-[family-name:var(--font-heading)] text-2xl text-white transition-colors hover:text-gleam-accent"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </nav>
              <ul className="mt-auto flex gap-4 pt-8">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} aria-label={link.label} className="text-white hover:text-gleam-accent">
                      {link.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

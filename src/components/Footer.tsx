import { contactInfo } from '../data/content'

const quickLinks = ['Home', 'About', 'Portfolio', 'Contact']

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

export default function Footer() {
  return (
    <footer className="bg-gleam-dark pt-16 pb-8 text-white/70">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 grid gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <h2 className="mb-5 font-[family-name:var(--font-heading)] text-xl font-medium text-white">
              About Me
            </h2>
            <p className="text-sm leading-relaxed">
              Hi, I&apos;m Anna Smith, a photographer, traveler &amp; blogger. Sed ut perspiciatis
              unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
            </p>
          </div>
          <div>
            <h2 className="mb-5 font-[family-name:var(--font-heading)] text-xl font-medium text-white">
              Contact
            </h2>
            <p className="text-sm leading-relaxed">
              {contactInfo.address}
              <br />
              {contactInfo.phone}
              <br />
              <a href={`mailto:${contactInfo.email}`} className="transition-colors hover:text-gleam-accent">
                {contactInfo.email}
              </a>
            </p>
          </div>
          <div>
            <h2 className="mb-5 font-[family-name:var(--font-heading)] text-xl font-medium text-white">
              Quick Links
            </h2>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm transition-colors hover:text-gleam-accent"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="mb-10 flex justify-center gap-5">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                aria-label={link.label}
                className="text-white/60 transition-colors hover:text-gleam-accent"
              >
                {link.icon}
              </a>
            </li>
          ))}
        </ul>

        <div className="border-t border-white/10 pt-8 text-center text-xs tracking-wide">
          <span>{new Date().getFullYear()}</span> © Gleam. Designed by{' '}
          <a
            href="https://matchthemes.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gleam-accent transition-colors hover:text-white"
          >
            MatchThemes
          </a>
        </div>
      </div>
    </footer>
  )
}

import { Link } from 'react-router-dom'

const sitemap = [
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
]

const socials = [
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Behance', href: '#' },
  { label: 'Pinterest', href: '#' },
]

export default function Footer() {
  return (
    <footer className="relative bg-bg-secondary text-ink">
      <div className="container-editorial pt-section">
        {/* Brand line — full-width on every breakpoint, sets the chapter weight */}
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 mb-16 md:mb-24">
          <p className="col-span-12 md:col-span-9 font-serif text-display-lg leading-[1.02] text-balance">
            Designing <span className="italic font-light">spaces beyond</span> structure.
          </p>
          <p className="col-span-12 md:col-span-3 md:col-start-10 text-text-muted leading-relaxed self-end">
            A Scandinavian practice working between residential, civic and cultural commissions across Northern Europe.
          </p>
        </div>

        {/* Index row — tight pairs on mobile, four cleanly aligned columns on desktop */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Navigate</p>
            <nav className="flex flex-col gap-2.5">
              {sitemap.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="text-base text-ink hover:text-accent transition-colors duration-300 w-fit link-underline"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-5">Channels</p>
            <ul className="flex flex-col gap-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-base text-ink hover:text-accent transition-colors duration-300 link-underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <p className="eyebrow mb-5">Studio</p>
            <address className="not-italic flex flex-col gap-2 text-base">
              <span className="text-text-muted leading-snug">
                14 Karl Johans Gate
                <br />
                0150 Oslo, Norway
              </span>
              <span className="text-text-muted">+47 22 17 04 18</span>
            </address>
          </div>

          <div className="col-span-2 md:col-span-3">
            <p className="eyebrow mb-5">Enquiries</p>
            <a
              href="mailto:hello@saharchitects.com"
              className="font-serif text-xl text-ink hover:text-accent transition-colors duration-300 link-underline break-words"
            >
              hello@saharchitects.com
            </a>
            <p className="mt-3 text-sm text-text-muted">
              We respond within five working days.
            </p>
          </div>
        </div>
      </div>

      <div className="container-editorial mt-section-sm pb-10">
        <div className="hairline mb-6" />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs tracking-[0.18em] uppercase text-text-muted">
          <p>© {new Date().getFullYear()} SAH Architects · Drawn in Oslo</p>
          <ul className="flex items-center gap-4">
            <li>Privacy</li>
            <li className="h-px w-4 bg-line" aria-hidden />
            <li>Imprint</li>
            <li className="h-px w-4 bg-line" aria-hidden />
            <li>Press</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

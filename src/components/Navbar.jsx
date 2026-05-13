import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Projects', href: '/projects', meta: 'Selected work · 2012 / 2024' },
  { label: 'About', href: '/about', meta: 'The studio, the founder, the team' },
  { label: 'Services', href: '/services', meta: 'A full architectural practice' },
  { label: 'Contact', href: '/contact', meta: 'Begin a conversation' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const onHome = location.pathname === '/'
  const ghosted = onHome && !scrolled && !open

  return (
    <>
      {/* Floating fluid-island navbar. Detached from the top edge, glass shell,
          asymmetric weight (logo block left, links centre-right, CTA flush right). */}
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-50 pointer-events-none"
      >
        <div className="container-editorial pt-4 sm:pt-5 md:pt-6">
          <div
            className={[
              'pointer-events-auto relative flex items-center justify-between gap-3',
              'rounded-full transition-all duration-700 ease-spring',
              'min-h-[52px] pl-4 pr-1.5 py-1.5 md:min-h-[60px] md:pl-6 md:pr-2.5 md:py-2',
              ghosted
                ? 'bg-ink/25 ring-1 ring-cream/15 backdrop-blur-md'
                : 'bg-cream/90 ring-1 ring-line/70 backdrop-blur-xl shadow-[0_18px_40px_-28px_rgba(43,33,19,0.28)]',
            ].join(' ')}
          >
            <Link
              to="/"
              aria-label="SAH Architects · Home"
              className={`flex items-center gap-3 transition-colors duration-500 ${
                ghosted ? 'text-cream' : 'text-ink'
              }`}
            >
              <span className="font-display text-lg md:text-xl tracking-[0.32em] leading-none">SAH</span>
              <span className={`hidden sm:inline-block h-px w-6 ${ghosted ? 'bg-cream/40' : 'bg-line'}`} />
              <span
                className={`hidden md:inline-block text-[0.6rem] tracking-[0.28em] uppercase ${
                  ghosted ? 'text-cream/75' : 'text-text-muted'
                }`}
              >
                Architects · Oslo
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => {
                const active = location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href))
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative text-[0.68rem] tracking-[0.28em] uppercase transition-colors duration-300 ${
                      ghosted
                        ? `text-cream/80 hover:text-cream ${active ? 'text-cream' : ''}`
                        : `text-text-muted hover:text-ink ${active ? 'text-ink' : ''}`
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px transition-all duration-700 ease-spring ${
                        active ? 'w-full' : 'w-0'
                      } ${ghosted ? 'bg-cream' : 'bg-accent'}`}
                    />
                  </Link>
                )
              })}
            </nav>

            {/* Right cluster: enquire CTA (desktop) + hamburger (mobile) */}
            <div className="flex items-center gap-1.5">
              <Link
                to="/contact"
                className={[
                  'group hidden md:inline-flex items-center gap-3 rounded-full pl-5 pr-1.5 py-1.5 min-h-[44px]',
                  'text-[0.66rem] tracking-[0.28em] uppercase font-medium',
                  'transition-all duration-700 ease-spring active:scale-[0.98]',
                  ghosted
                    ? 'bg-cream text-ink hover:bg-accent hover:text-cream'
                    : 'bg-ink text-cream hover:bg-accent',
                ].join(' ')}
              >
                <span>Enquire</span>
                <span
                  aria-hidden
                  className={[
                    'flex h-8 w-8 items-center justify-center rounded-full',
                    'transition-all duration-700 ease-spring',
                    'group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:scale-105',
                    ghosted
                      ? 'bg-ink/10 text-ink group-hover:bg-ink group-hover:text-cream'
                      : 'bg-cream/15 text-cream group-hover:bg-cream group-hover:text-ink',
                  ].join(' ')}
                >
                  <span className="text-sm leading-none">→</span>
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                className={`relative flex h-11 w-11 md:hidden items-center justify-center rounded-full transition-colors duration-500 ${
                  ghosted ? 'text-cream bg-cream/10' : 'text-ink bg-ink/5'
                }`}
              >
                <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
                <span className="relative block h-2.5 w-5">
                  <span
                    className={`absolute left-0 right-0 top-0 h-px bg-current transition-transform duration-500 ease-spring ${
                      open ? 'translate-y-[5px] rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-px bg-current transition-transform duration-500 ease-spring ${
                      open ? '-translate-y-[5px] -rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu — massive glass overlay with staggered mask reveal */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-cream/95 backdrop-blur-3xl" />
            <motion.div
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
              }}
              className="relative flex h-full flex-col px-5 sm:px-8 pt-32 pb-12"
            >
              <ul className="flex flex-col">
                {navLinks.map((link, i) => {
                  const active = location.pathname.startsWith(link.href)
                  return (
                    <motion.li
                      key={link.href}
                      variants={{
                        hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
                        visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] } },
                      }}
                      className="border-b border-line/70"
                    >
                      <Link
                        to={link.href}
                        aria-current={active ? 'page' : undefined}
                        className="flex items-baseline justify-between py-6 group"
                      >
                        <span className={`font-display fr-display text-[2.75rem] leading-[0.95] tracking-[-0.01em] group-hover:text-accent transition-colors duration-500 ${active ? 'text-accent' : 'text-ink'}`}>
                          {link.label}
                        </span>
                        <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-text-faint">
                          0{i + 1}
                        </span>
                      </Link>
                      <p className="-mt-3 mb-5 text-sm text-text-muted">{link.meta}</p>
                    </motion.li>
                  )
                })}
              </ul>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] } },
                }}
                className="mt-auto"
              >
                <Link
                  to="/contact"
                  className="group flex w-full items-center justify-between gap-3 rounded-full bg-ink pl-7 pr-2 py-2 text-eyebrow uppercase text-cream hover:bg-accent transition-colors duration-500"
                >
                  <span>Begin a conversation</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 text-cream transition-all duration-500 ease-spring group-hover:translate-x-1 group-hover:scale-105">
                    →
                  </span>
                </Link>
                <div className="mt-8 flex items-center justify-between text-xs text-text-muted">
                  <span>hello@saharchitects.com</span>
                  <span>Oslo · Copenhagen</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

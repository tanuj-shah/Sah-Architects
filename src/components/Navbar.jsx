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
    const onScroll = () => setScrolled(window.scrollY > 40)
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
  const transparent = onHome && !scrolled && !open

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          transparent ? 'bg-transparent' : 'glass'
        }`}
      >
        <div className="container-editorial flex items-center justify-between py-4 md:py-5">
          <Link
            to="/"
            aria-label="SAH Architects · Home"
            className={`group flex items-center gap-3 transition-colors duration-400 ${
              transparent ? 'text-cream' : 'text-ink'
            }`}
          >
            <span className="font-serif text-xl md:text-2xl tracking-[0.32em]">SAH</span>
            <span className={`hidden md:inline-block h-px w-8 ${transparent ? 'bg-cream/40' : 'bg-line'}`} />
            <span className={`hidden md:inline-block text-[0.62rem] tracking-[0.32em] uppercase ${
              transparent ? 'text-cream/70' : 'text-text-muted'
            }`}>
              Architects · Est. 2012
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => {
              const active = location.pathname.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative text-[0.72rem] tracking-[0.28em] uppercase transition-colors duration-300 ${
                    transparent
                      ? `text-cream/80 hover:text-cream ${active ? 'text-cream' : ''}`
                      : `text-text-muted hover:text-ink ${active ? 'text-ink' : ''}`
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px transition-all duration-500 ease-cinema ${
                      active ? 'w-full' : 'w-0'
                    } ${transparent ? 'bg-cream' : 'bg-accent'}`}
                  />
                </Link>
              )
            })}
            <Link
              to="/contact"
              className={`ml-3 px-5 py-2.5 text-[0.7rem] tracking-[0.28em] uppercase transition-all duration-400 ${
                transparent
                  ? 'border border-cream/60 text-cream hover:bg-cream hover:text-ink'
                  : 'border border-ink text-ink hover:bg-ink hover:text-bg-primary'
              }`}
            >
              Enquire
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className={`md:hidden relative flex h-10 w-10 items-center justify-center -mr-2 ${
              transparent ? 'text-cream' : 'text-ink'
            }`}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span className="flex flex-col gap-[5px]">
              <span
                className={`block h-px w-6 bg-current transition-transform duration-400 ease-cinema ${
                  open ? 'translate-y-[3px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-px w-6 bg-current transition-transform duration-400 ease-cinema ${
                  open ? '-translate-y-[3px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-40 bg-bg-primary md:hidden"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
              }}
              className="flex h-full flex-col px-6 pt-28 pb-10"
            >
              <ul className="flex flex-col">
                {navLinks.map((link, i) => {
                  const active = location.pathname.startsWith(link.href)
                  return (
                    <motion.li
                      key={link.href}
                      variants={{
                        hidden: { opacity: 0, y: 24 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] } },
                      }}
                      className="border-b border-line/70"
                    >
                      <Link
                        to={link.href}
                        aria-current={active ? 'page' : undefined}
                        className="flex items-baseline justify-between py-6 group"
                      >
                        <span className={`font-serif text-4xl group-hover:text-accent transition-colors duration-300 ${active ? 'text-accent' : 'text-ink'}`}>
                          {link.label}
                        </span>
                        <span className="font-mono text-[0.62rem] tracking-[0.28em] uppercase text-text-muted">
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
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] } },
                }}
                className="mt-auto"
              >
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center gap-3 bg-ink px-7 py-5 text-eyebrow uppercase text-bg-primary hover:bg-accent transition-colors duration-400"
                >
                  Begin a conversation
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

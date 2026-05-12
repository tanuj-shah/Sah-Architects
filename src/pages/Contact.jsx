import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, stagger, viewportOnce, easeCinema } from '../animations/variants'
import SectionLabel from '../components/SectionLabel'
import FilmGrain from '../components/FilmGrain'

const projectTypes = [
  'Private Residence',
  'Commercial',
  'Civic / Cultural',
  'Interior',
  'Heritage / Renovation',
  'Landscape',
  'Other',
]

const info = [
  { label: 'Studio', value: '14 Karl Johans Gate', detail: '0150 Oslo, Norway' },
  { label: 'Hours', value: 'Mon to Fri', detail: '09:00 / 18:00 CET' },
  { label: 'Email', value: 'hello@saharchitects.com', detail: 'press@saharchitects.com' },
  { label: 'Phone', value: '+47 22 17 04 18', detail: '+45 33 27 09 14' },
]

const socials = [
  { label: 'Instagram', handle: '@sah.architects' },
  { label: 'LinkedIn', handle: '/sah-architects' },
  { label: 'Behance', handle: '/saharchitects' },
  { label: 'Pinterest', handle: '/sah_studio' },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    type: '',
    budget: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="pt-24 md:pt-32 bg-[#FDFBF7]">
      <FilmGrain />
      {/* Hero header — quieter than the other inner-page heroes. A conversation
          invitation reads tightly composed (smaller display, denser meta) rather
          than monumental. */}
      <section className="container-editorial pb-16 md:pb-24">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 items-end">
          <div className="col-span-12 md:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7, ease: easeCinema }}
              className="font-mono text-[0.7rem] tracking-[0.32em] uppercase text-[#A89C87] mb-7 flex items-center gap-4"
            >
              <span>005 · Contact</span>
              <span className="h-px w-10 bg-[#E6E1D6]" />
              <span className="text-[#C2A27C]">Open for 2025 commissions</span>
            </motion.p>
            <h1 className="overflow-hidden font-serif text-balance">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, ease: easeCinema, delay: 0.3 }}
                className="block text-[clamp(2.2rem,5vw,4.6rem)] leading-[1.02] text-[#2B2113]"
                style={{ fontFamily: 'Clash Display, Geist, serif' }}
              >
                Write to us. <span className="italic font-light text-[#7B6B53]">We read every note.</span>
              </motion.span>
            </h1>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: easeCinema }}
            className="col-span-12 md:col-span-3 md:col-start-10 border-t border-[#E6E1D6] pt-5"
          >
            <p className="font-mono text-[0.62rem] tracking-[0.32em] uppercase text-[#A89C87] mb-2">
              Reply time
            </p>
            <p className="font-serif text-3xl text-[#2B2113] leading-none" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
              5 days
            </p>
            <p className="mt-2 text-sm text-[#7B6B53]">
              Personally, from a principal.
            </p>
          </motion.aside>
        </div>
      </section>

      {/* Form + Info */}
      <section className="container-editorial pb-24 md:pb-36">
        <div className="grid grid-cols-12 gap-x-6 gap-y-14">
          {/* Form */}
          <div className="col-span-12 lg:col-span-7">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: easeCinema }}
                  className="p-2 rounded-[2rem] bg-[#F6F3ED] ring-1 ring-[#E6E1D6] shadow-[0_10px_36px_-14px_rgba(120,100,70,0.14)]"
                >
                  <div className="rounded-[calc(2rem-0.375rem)] bg-white px-8 py-10 md:px-12 md:py-14 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)]">
                    <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#C2A27C] mb-5">Message received</p>
                    <p className="font-serif text-display-md leading-[1.08] text-balance mb-5 text-[#2B2113]" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
                      Thank you, {form.name || 'friend'}.
                    </p>
                    <p className="text-[#7B6B53] leading-relaxed max-w-md">
                      Your note is now on a principal&apos;s desk. We will respond personally within five working days.
                    </p>
                    <button
                      onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', location: '', type: '', budget: '', message: '' }) }}
                      className="mt-10 text-[10px] uppercase tracking-[0.2em] font-medium text-[#2B2113] link-underline"
                    >
                      Send another enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  variants={stagger}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  className="p-2 rounded-[2rem] bg-[#F6F3ED] ring-1 ring-[#E6E1D6] shadow-[0_10px_36px_-14px_rgba(120,100,70,0.14)]"
                  noValidate
                >
                  <div className="rounded-[calc(2rem-0.375rem)] bg-white px-8 py-10 md:px-12 md:py-14 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)] flex flex-col gap-7">
                    <Field
                      name="name"
                      label="Your name"
                      value={form.name}
                      onChange={onChange}
                      required
                      autoComplete="name"
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                      <Field
                        name="email"
                        type="email"
                        label="Email"
                        value={form.email}
                        onChange={onChange}
                        required
                        autoComplete="email"
                      />
                      <Field
                        name="phone"
                        type="tel"
                        label="Phone (optional)"
                        value={form.phone}
                        onChange={onChange}
                        autoComplete="tel"
                      />
                    </div>
                    <Field
                      name="location"
                      label="Project location"
                      value={form.location}
                      onChange={onChange}
                      placeholder="City, country"
                    />

                    <motion.div variants={fadeUp}>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-medium text-[#A89C87] mb-3" htmlFor="type">
                        Project type
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {projectTypes.map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setForm((f) => ({ ...f, type: t }))}
                            className={`px-4 py-2 text-[0.72rem] tracking-[0.24em] uppercase rounded-full border transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                              form.type === t
                                ? 'border-[#C2A27C] bg-[#2B2113] text-[#FDFBF7]'
                                : 'border-[#E6E1D6] text-[#7B6B53] hover:border-[#2B2113] hover:text-[#2B2113]'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </motion.div>

                    <Field
                      name="budget"
                      label="Estimated budget (optional)"
                      value={form.budget}
                      onChange={onChange}
                      placeholder="e.g. EUR 1.2M to EUR 1.8M"
                    />

                    <motion.div variants={fadeUp}>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-medium text-[#A89C87] mb-3" htmlFor="message">
                        Tell us about the project
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={onChange}
                        required
                        rows={5}
                        placeholder="Site, context, intent, timeline, anything that helps us understand."
                        className="w-full bg-transparent border border-[#E6E1D6] p-4 text-[#2B2113] placeholder:text-[#CBBDA5] focus:border-[#2B2113] focus-visible:border-[#2B2113] focus-visible:ring-1 focus-visible:ring-[#2B2113]/10 outline-none transition-colors duration-300 text-base resize-none"
                      />
                    </motion.div>

                    <motion.div variants={fadeUp} className="pt-3">
                      <button
                        type="submit"
                        className="group inline-flex items-center gap-3 rounded-full bg-[#2B2113] text-[#FDFBF7] px-6 py-3 text-sm uppercase tracking-[0.2em] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#C2A27C] active:scale-[0.98] w-full sm:w-auto"
                      >
                        Send enquiry
                        <span className="grid place-items-center w-8 h-8 rounded-full bg-white/10 text-[#FDFBF7] group-hover:bg-white/15 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]">
                          &#8594;
                        </span>
                      </button>
                      <p className="mt-5 text-xs text-[#A89C87]">
                        Your details remain confidential. We respond within five working days.
                      </p>
                    </motion.div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Info column */}
          <motion.aside
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="col-span-12 lg:col-span-4 lg:col-start-9 flex flex-col gap-10"
          >
            <SectionLabel index="01" label="Studio" />
            <div className="grid grid-cols-2 gap-x-6 gap-y-8">
              {info.map((item) => (
                <motion.div key={item.label} variants={fadeUp}>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#C2A27C] mb-3">{item.label}</p>
                  <p className="font-serif text-lg text-[#2B2113] mb-1" style={{ fontFamily: 'Clash Display, Geist, serif' }}>{item.value}</p>
                  <p className="text-sm text-[#7B6B53]">{item.detail}</p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} className="pt-6 border-t border-[#E6E1D6]">
              <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#C2A27C] mb-5">Channels</p>
              <ul className="space-y-3">
                {socials.map((s) => (
                  <li key={s.label} className="flex items-center justify-between text-sm">
                    <span className="text-[#2B2113]">{s.label}</span>
                    <a href="#" className="text-[#7B6B53] hover:text-[#C2A27C] transition-colors duration-300 link-underline">
                      {s.handle}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.aside>
        </div>
      </section>

      {/* Map */}
      <section className="px-0">
        <div className="relative h-[440px] md:h-[520px] w-full overflow-hidden border-y border-[#E6E1D6]">
          <iframe
            title="SAH Architects · Oslo studio"
            src="https://www.openstreetmap.org/export/embed.html?bbox=10.7355%2C59.9095%2C10.7585%2C59.9195&layer=mapnik&marker=59.9145%2C10.7470"
            className="absolute inset-0 h-full w-full grayscale-[20%] opacity-90"
            loading="lazy"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#FDFBF7]/10 mix-blend-multiply" />
          <div className="absolute left-6 bottom-6 md:left-10 md:bottom-10 bg-[#FDFBF7] px-6 py-5 max-w-xs shadow-[0_30px_60px_-30px_rgba(120,100,70,0.25)] ring-1 ring-[#E6E1D6]">
            <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-[#C2A27C] mb-2">Studio Oslo</p>
            <p className="font-serif text-xl text-[#2B2113] leading-snug" style={{ fontFamily: 'Clash Display, Geist, serif' }}>
              14 Karl Johans Gate<br />0150 Oslo, Norway
            </p>
            <a
              href="https://www.openstreetmap.org/?mlat=59.9145&mlon=10.7470#map=17/59.9145/10.7470"
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-block link-underline text-[10px] uppercase tracking-[0.2em] font-medium text-[#2B2113] hover:text-[#C2A27C]"
            >
              Open in maps
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

function Field({ name, label, type = 'text', value, onChange, required, placeholder, autoComplete }) {
  return (
    <motion.div variants={fadeUp}>
      <label htmlFor={name} className="block text-[10px] uppercase tracking-[0.2em] font-medium text-[#A89C87] mb-3">
        {label} {required && <span className="text-[#C2A27C] normal-case tracking-normal">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full bg-transparent border-b border-[#E6E1D6] py-3 text-[#2B2113] placeholder:text-[#CBBDA5] focus:border-[#2B2113] focus-visible:border-[#2B2113] focus-visible:ring-0 outline-none transition-colors duration-300 text-base"
      />
    </motion.div>
  )
}

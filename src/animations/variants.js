// Premium motion primitives — light, cinematic, mobile-friendly.

export const easeCinema = [0.19, 1, 0.22, 1]
export const easeSmooth = [0.25, 0.46, 0.45, 0.94]

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easeCinema, delay: i * 0.08 },
  }),
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: { duration: 0.7, ease: 'easeOut', delay: i * 0.08 },
  }),
}

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}

export const staggerSlow = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: easeCinema },
  },
}

export const slideInLeft = {
  hidden: { opacity: 0, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: easeCinema },
  },
}

export const slideInRight = {
  hidden: { opacity: 0, x: 48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: easeCinema },
  },
}

export const lineDraw = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.1, ease: easeCinema },
  },
}

export const wordsMask = {
  hidden: { y: '110%' },
  visible: (i = 0) => ({
    y: '0%',
    transition: { duration: 0.95, ease: easeCinema, delay: 0.05 + i * 0.08 },
  }),
}

export const viewportOnce = { once: true, amount: 0.25 }

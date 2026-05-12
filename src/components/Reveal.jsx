import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../animations/variants'

export default function Reveal({
  as = 'div',
  delay = 0,
  variants = fadeUp,
  className = '',
  children,
  amount,
  ...rest
}) {
  const Comp = motion[as] || motion.div
  return (
    <Comp
      variants={variants}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={amount ? { once: true, amount } : viewportOnce}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  )
}

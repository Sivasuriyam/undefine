import { motion } from 'framer-motion'

/**
 * Reveal wraps children in a fade + slide-up animation that triggers
 * when the element scrolls into view.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.6,
  once = true,
  className = '',
  as = 'div',
}) {
  const Component = motion[as] || motion.div

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  )
}

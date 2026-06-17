import { motion } from 'framer-motion'

/**
 * Wraps a page section with consistent spacing and a background
 * tone, and reveals children with a fade/slide-up the first time
 * they scroll into view.
 */
export default function Section({ id, tone = 'base', children, className = '' }) {
  const bgClass = tone === 'alt' ? 'bg-bg-alt' : 'bg-bg'

  return (
    <section id={id} className={`${bgClass} px-5 py-16 sm:px-8 sm:py-24 lg:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

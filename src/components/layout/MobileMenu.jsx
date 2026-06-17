import { AnimatePresence, motion } from 'framer-motion'
import { navLinks } from '../../data/portfolioData.js'

export default function MobileMenu({ open, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="glass fixed left-0 right-0 top-[65px] z-40 overflow-hidden border-b border-edge bg-bg/95 px-6 sm:hidden"
        >
          <nav className="py-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => onNavigate(link.href)}
                className="block w-full border-b border-edge py-3.5 text-left font-display text-base font-semibold text-text last:border-none"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

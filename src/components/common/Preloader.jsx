import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { personalInfo } from '../../data/portfolioData.js'

export default function Preloader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
        >
          <motion.span
            animate={{ scale: [1, 1.08, 1], opacity: [1, 0.75, 1] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-14 w-14 items-center justify-center rounded-2xl gradient-bg font-display text-base font-extrabold text-white shadow-glow"
          >
            {personalInfo.initials}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

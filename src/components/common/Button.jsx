import { motion } from 'framer-motion'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-display font-bold text-sm transition-colors cursor-pointer select-none'

const variants = {
  primary: 'gradient-bg text-white shadow-glow px-6 py-3',
  outline: 'border-[1.5px] border-primary/30 bg-primary/10 text-primary px-5 py-3',
  ghost: 'border-[1.5px] border-edge text-muted hover:text-text hover:border-text px-5 py-3',
}

export default function Button({
  as = 'button',
  variant = 'primary',
  href,
  target,
  rel,
  onClick,
  className = '',
  children,
  type = 'button',
}) {
  const classes = `${base} ${variants[variant]} ${className}`
  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.97 },
    transition: { duration: 0.15 },
  }

  if (as === 'a') {
    return (
      <motion.a href={href} target={target} rel={rel} className={classes} {...motionProps}>
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button type={type} onClick={onClick} className={classes} {...motionProps}>
      {children}
    </motion.button>
  )
}

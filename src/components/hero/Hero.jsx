import { motion } from 'framer-motion'
import { FiArrowDown, FiArrowRight, FiDownload, FiMail } from 'react-icons/fi'
import { useTypingEffect } from '../../hooks/useTypingEffect.js'
import { heroStats, personalInfo, socialLinks } from '../../data/portfolioData.js'
import CircuitBackground from './CircuitBackground.jsx'
import AvatarOrbit from './AvatarOrbit.jsx'

export default function Hero() {
  const typedRole = useTypingEffect(personalInfo.roles)

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative flex min-h-screen items-center overflow-hidden bg-bg">
      <CircuitBackground />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 70% at 62% 50%, rgb(var(--color-primary) / 0.07), transparent 55%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-24 sm:px-8 sm:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5">
              <span className="h-[7px] w-[7px] rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
              <span className="font-mono text-[11px] font-medium text-primary">
                Open to opportunities
              </span>
            </div>

            <p className="font-display mb-1.5 text-lg text-muted">Hi, I&apos;m</p>
            <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-text sm:text-6xl lg:text-7xl">
              Godspower
              <br />
              <span className="gradient-text">Essien</span>
            </h1>

            <div className="my-5 flex min-h-[40px] items-center gap-1">
              <span className="font-mono text-base font-semibold text-accent sm:text-xl">
                {typedRole}
              </span>
              <span className="animate-blink text-2xl text-accent leading-none">|</span>
            </div>

            <p className="mb-9 max-w-lg text-[15px] leading-relaxed text-muted sm:text-base">
              {personalInfo.heroIntro}
            </p>

            <div className="mb-11 flex flex-wrap gap-3">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 rounded-xl gradient-bg px-6 py-3 font-display text-sm font-bold text-white shadow-glow"
              >
                View Projects <FiArrowRight size={15} />
              </motion.button>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-primary/30 bg-primary/10 px-5 py-3 font-display text-sm font-semibold text-primary"
              >
                <FiDownload size={14} /> Resume
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={socialLinks.email}
                className="inline-flex items-center gap-2 rounded-xl border-[1.5px] border-edge px-5 py-3 font-display text-sm font-medium text-muted hover:text-text hover:border-text"
              >
                <FiMail size={14} /> Contact Me
              </motion.a>
            </div>

            <div className="flex gap-8">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl font-extrabold leading-none text-primary">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Avatar column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="mx-auto hidden sm:block lg:mx-0"
          >
            <AvatarOrbit />
          </motion.div>
        </div>
      </div>

      <button
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 opacity-45"
      >
        <span className="font-mono text-[10px] text-muted">scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown size={15} className="text-muted" />
        </motion.span>
      </button>
    </section>
  )
}

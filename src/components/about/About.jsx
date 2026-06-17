import { FiMapPin } from 'react-icons/fi'
import Section, { Reveal } from '../common/Section.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import GlassCard from '../common/GlassCard.jsx'
import { aboutHighlights, aboutStats } from '../../data/portfolioData.js'

export default function About() {
  return (
    <Section id="about" tone="alt">
      <SectionHeading eyebrow="About me" title="The developer" highlight="behind the screen" />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal delay={0.1}>
          <div className="space-y-4 text-[15.5px] leading-[1.85] text-muted">
            <p>
              I&apos;m <strong className="font-semibold text-text">Godspower Essien</strong>, a
              self-taught software developer from{' '}
              <strong className="font-semibold text-accent">Uyo, Akwa Ibom, Nigeria</strong>. Since
              2024, I&apos;ve been building software with growing confidence — learning fast,
              shipping real things, and treating every project as a lesson.
            </p>
            <p>
              My stack spans Python and Django for backends, React for frontends, and Flutter for
              mobile. I believe in learning by building — each line of code teaches me something,
              and I ship things that{' '}
              <strong className="font-semibold text-text">actually work in the real world</strong>.
            </p>
            <p>
              AI isn&apos;t just a trend to me — I use it daily, build AI-powered apps, and study
              the fundamentals. And cybersecurity reminded me that great software must be{' '}
              <strong className="font-semibold text-text">secure and trustworthy</strong> at its
              core, not just functional.
            </p>
          </div>

          <ul className="mt-7 space-y-2.5">
            {aboutHighlights.map((item) => (
              <li key={item.text} className="flex items-start gap-2.5 text-sm text-muted">
                <span className="flex-shrink-0 text-base leading-none">{item.emoji}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mb-3.5 grid grid-cols-2 gap-3.5">
            {aboutStats.map((stat) => (
              <GlassCard key={stat.label} className="px-5 py-5 text-center" hover>
                <div className="text-2xl">{stat.emoji}</div>
                <div className="mt-1.5 font-display text-3xl font-extrabold leading-none text-primary">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-[11px] font-semibold text-muted">{stat.label}</div>
              </GlassCard>
            ))}
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-accent/5 px-4 py-4">
            <FiMapPin size={18} className="flex-shrink-0 text-accent" />
            <div>
              <p className="text-[13px] font-bold text-text">Uyo, Akwa Ibom, Nigeria 🇳🇬</p>
              <p className="mt-0.5 text-xs text-muted">Available · Open to Remote · Relocatable</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

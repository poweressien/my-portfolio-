import Section, { Reveal } from '../common/Section.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import GlassCard from '../common/GlassCard.jsx'
import { certifications } from '../../data/portfolioData.js'

export default function Certifications() {
  return (
    <Section tone="alt">
      <SectionHeading
        eyebrow="Certifications"
        title="Future"
        highlight="Credentials"
        subtitle="Actively working toward certifications that formally validate expertise across software, AI, and cybersecurity."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal key={cert.name} delay={i * 0.06}>
            <GlassCard className="relative border-dashed p-5">
              <span className="absolute right-3 top-3 rounded border border-accent/30 bg-accent/10 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wide text-accent">
                IN PROGRESS
              </span>
              <div className="mb-2.5 text-2xl">{cert.emoji}</div>
              <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-muted">
                {cert.provider}
              </p>
              <p className="font-display text-sm font-bold text-text">{cert.name}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

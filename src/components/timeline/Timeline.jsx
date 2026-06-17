import Section, { Reveal } from '../common/Section.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import GlassCard from '../common/GlassCard.jsx'
import { timeline } from '../../data/portfolioData.js'

export default function Timeline() {
  return (
    <Section id="journey" tone="base">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow="Journey" title="Learning" highlight="Timeline" />

        <div className="relative pl-11">
          <div className="absolute bottom-2 left-[18px] top-2 w-px gradient-bg opacity-40" />

          {timeline.map((item, i) => (
            <Reveal key={item.year} delay={i * 0.1} className="relative mb-9 last:mb-0">
              <span className="absolute -left-[33px] top-2 h-3.5 w-3.5 rounded-full border-[3px] border-bg gradient-bg shadow-glow" />
              <span className="mb-2.5 inline-block rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 font-mono text-[11px] font-bold text-primary">
                {item.emoji} {item.year}
              </span>
              <GlassCard hover={false} className="p-5">
                <h3 className="mb-1.5 font-display text-lg font-bold text-text">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

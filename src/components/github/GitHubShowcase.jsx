import { FiGithub } from 'react-icons/fi'
import Section, { Reveal } from '../common/Section.jsx'
import GlassCard from '../common/GlassCard.jsx'
import ContributionGrid from './ContributionGrid.jsx'
import { socialLinks } from '../../data/portfolioData.js'

const legendSteps = [0.05, 0.25, 0.5, 0.75, 1]

export default function GitHubShowcase() {
  return (
    <Section tone="base">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="mb-3 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary font-display">
            GitHub
          </span>
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-text sm:text-5xl">
            Open Source <span className="gradient-text">Activity</span>
          </h2>
          <p className="mx-auto mt-3.5 max-w-md text-base leading-relaxed text-muted">
            Explore repositories and contributions at github.com/poweressien
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex justify-center">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="glass inline-flex items-center gap-2.5 rounded-xl border-[1.5px] border-edge bg-bg-alt px-7 py-3.5 font-display text-base font-bold text-text transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            <FiGithub size={20} /> @poweressien
          </a>
        </Reveal>

        <Reveal delay={0.2} className="mt-7">
          <GlassCard hover={false} className="p-6 text-left sm:p-7">
            <p className="mb-3.5 font-mono text-[11px] text-muted">
              {'// contribution activity · visit GitHub for live data'}
            </p>
            <ContributionGrid />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-muted/70">Less</span>
                {legendSteps.map((op) => (
                  <span
                    key={op}
                    className="h-[11px] w-[11px] rounded-[2px]"
                    style={{ background: `rgb(var(--color-primary) / ${op})` }}
                  />
                ))}
                <span className="text-[11px] text-muted/70">More</span>
              </div>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] font-semibold text-primary"
              >
                github.com/poweressien →
              </a>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  )
}

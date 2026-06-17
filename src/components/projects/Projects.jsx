import { FiGithub } from 'react-icons/fi'
import Section, { Reveal } from '../common/Section.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects, socialLinks } from '../../data/portfolioData.js'

export default function Projects() {
  return (
    <Section id="projects" tone="alt">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've"
        highlight="Built"
        subtitle="From concepts to deployed software — real projects, real problems solved."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.08}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <div className="mt-11 text-center">
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2.5 rounded-xl border-[1.5px] border-primary/30 bg-primary/10 px-7 py-3 font-display text-sm font-bold text-primary transition-transform hover:-translate-y-0.5"
        >
          <FiGithub size={17} /> View all on GitHub
        </a>
      </div>
    </Section>
  )
}

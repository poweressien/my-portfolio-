import Section from '../common/Section.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import { Reveal } from '../common/Section.jsx'
import SkillCard from './SkillCard.jsx'
import { skillCategories } from '../../data/portfolioData.js'

export default function Skills() {
  return (
    <Section id="skills" tone="base">
      <SectionHeading
        eyebrow="Skills"
        title="My Technical"
        highlight="Stack"
        subtitle="Tools, languages, and frameworks I build with."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, i) => (
          <Reveal key={category.id} delay={i * 0.1}>
            <SkillCard category={category} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

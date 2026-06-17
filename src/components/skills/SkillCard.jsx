import { FiCode, FiCpu, FiShield } from 'react-icons/fi'
import GlassCard from '../common/GlassCard.jsx'
import SkillBar from './SkillBar.jsx'
import { getColor } from '../../utils/colorMap.js'

const icons = { code: FiCode, cpu: FiCpu, shield: FiShield }

export default function SkillCard({ category }) {
  const color = getColor(category.color)
  const Icon = icons[category.icon] || FiCode

  return (
    <GlassCard className={`p-7 ${color.ring}`}>
      <div className="mb-6 flex items-center gap-2.5">
        <span className={`flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border ${color.iconBg} ${color.iconBorder} ${color.text}`}>
          <Icon size={18} />
        </span>
        <h3 className="font-display text-[15px] font-bold text-text">{category.name}</h3>
      </div>

      {category.skills.map((skill) => (
        <SkillBar key={skill.name} name={skill.name} level={skill.level} color={color} />
      ))}

      <div className="mt-4 flex flex-wrap gap-1.5">
        {category.tags.map((tag) => (
          <span
            key={tag}
            className={`rounded-[5px] border px-2.5 py-1 font-mono text-[10px] ${color.tagBg} ${color.tagBorder} ${color.tagText}`}
          >
            {tag}
          </span>
        ))}
      </div>
    </GlassCard>
  )
}

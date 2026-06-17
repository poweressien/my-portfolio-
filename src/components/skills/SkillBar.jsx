import { motion } from 'framer-motion'

export default function SkillBar({ name, level, color }) {
  return (
    <div className="mb-3.5 last:mb-0">
      <div className="mb-1.5 flex justify-between">
        <span className="text-[13px] font-medium text-text">{name}</span>
        <span className={`font-mono text-[11px] font-semibold ${color.text}`}>{level}%</span>
      </div>
      <div className="h-[5px] overflow-hidden rounded-full bg-edge/40">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.1, ease: [0.25, 0.8, 0.25, 1] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color.barFrom}, ${color.barTo})` }}
        />
      </div>
    </div>
  )
}

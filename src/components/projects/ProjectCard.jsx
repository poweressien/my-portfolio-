import { FiArrowUpRight, FiGithub, FiRefreshCw, FiTarget } from 'react-icons/fi'
import GlassCard from '../common/GlassCard.jsx'
import { getColor } from '../../utils/colorMap.js'

const statusMeta = {
  live: { label: 'Live', dotClass: 'bg-green-500 shadow-[0_0_6px_#22c55e]' },
  'in-development': { label: 'In development', icon: FiRefreshCw },
  concept: { label: 'Concept', icon: FiTarget },
}

export default function ProjectCard({ project }) {
  const color = getColor(project.color)
  const meta = statusMeta[project.status]

  return (
    <GlassCard className={`flex flex-col overflow-hidden ${color.ring}`}>
      <div className="h-1" style={{ background: `linear-gradient(90deg, ${color.barFrom}, ${color.barTo})` }} />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3.5 flex items-start justify-between">
          <span className="text-[28px] leading-none">{project.emoji}</span>
          {project.status === 'live' ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-2.5 py-1 font-mono text-[10px] font-bold text-green-500">
              <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
              {meta.label.toUpperCase()}
            </span>
          ) : (
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold ${color.statusBg} ${color.statusBorder} ${color.statusText}`}>
              <meta.icon size={11} />
              {meta.label.toUpperCase()}
            </span>
          )}
        </div>

        <h3 className="mb-2 font-display text-lg font-extrabold text-text">{project.title}</h3>
        <p className="mb-4 flex-1 text-[13.5px] leading-relaxed text-muted">{project.description}</p>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className={`rounded-[5px] border px-2.5 py-1 font-mono text-[10px] ${color.tagBg} ${color.tagBorder} ${color.tagText}`}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 font-display text-xs font-bold text-white"
              style={{ background: `linear-gradient(135deg, ${color.barFrom}, ${color.barTo})` }}
            >
              <FiArrowUpRight size={13} /> Live demo
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-edge px-3.5 py-2 font-display text-xs font-medium text-muted transition-colors hover:border-text hover:text-text"
          >
            <FiGithub size={13} /> Code
          </a>
        </div>
      </div>
    </GlassCard>
  )
}

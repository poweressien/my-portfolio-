import { Reveal } from './Section.jsx'

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : ''

  return (
    <Reveal className={`mb-12 max-w-xl ${alignClass}`}>
      <span className="mb-3 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary font-display">
        {eyebrow}
      </span>
      <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-text sm:text-5xl">
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
      {subtitle && <p className="mt-3.5 text-base leading-relaxed text-muted">{subtitle}</p>}
    </Reveal>
  )
}

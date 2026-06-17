export default function GlassCard({ children, className = '', hover = true, as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={`glass rounded-2xl border border-edge bg-surface/80 transition-all duration-300 ${
        hover ? 'hover:-translate-y-1.5' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}

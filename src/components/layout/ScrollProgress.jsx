import { useScrollProgress } from '../../hooks/useScrollProgress.js'

export default function ScrollProgress() {
  const progress = useScrollProgress()

  return (
    <div
      className="fixed left-0 top-0 z-[60] h-[3px] gradient-bg transition-[width] duration-100"
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    />
  )
}

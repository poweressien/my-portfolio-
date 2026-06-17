// Deterministic pseudo-activity pattern so the grid looks alive without
// needing a live GitHub API call (which would require a backend/token
// to avoid rate limits). Swap for a real GitHub contributions API call
// if you add a server — see README for notes.
const WEEKS = 52
const DAYS = 7

function levelFor(i) {
  const seed = (i * 17 + 3) % 100
  if (seed < 52) return 0
  if (seed < 70) return 1
  if (seed < 83) return 2
  if (seed < 93) return 3
  return 4
}

const opacityByLevel = [0.05, 0.25, 0.5, 0.75, 1]

export default function ContributionGrid() {
  const cells = Array.from({ length: WEEKS * DAYS }, (_, i) => levelFor(i))

  return (
    <div
      className="grid gap-[2px]"
      style={{ gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))` }}
      aria-hidden="true"
    >
      {cells.map((level, i) => (
        <div
          key={i}
          className="aspect-square rounded-[2px]"
          style={{ background: `rgb(var(--color-primary) / ${opacityByLevel[level]})` }}
        />
      ))}
    </div>
  )
}

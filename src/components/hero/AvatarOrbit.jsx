import { useState } from 'react'

/**
 * Looks for a real photo at /public/images/avatar.jpg (or .png/.jpeg/.webp).
 * Until you add one, it shows a clean illustrated avatar instead — so the
 * site looks complete on day one, then upgrades itself the moment you drop
 * a photo in. See public/images/README.txt for instructions.
 */
export default function AvatarOrbit() {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <div className="relative h-[230px] w-[230px] flex-shrink-0 animate-float sm:h-[260px] sm:w-[260px] lg:h-[285px] lg:w-[285px]">
      {/* Orbit ring with traveling dots */}
      <div className="absolute -inset-4 animate-orbit rounded-full border border-dashed border-primary/30">
        <Dot className="-top-[4.5px] left-1/2 -translate-x-1/2 bg-accent shadow-[0_0_10px_rgb(var(--color-accent))]" />
        <Dot className="left-[calc(100%-4.5px)] top-1/2 -translate-y-1/2 bg-primary shadow-[0_0_10px_rgb(var(--color-primary))]" />
        <Dot className="-bottom-[4.5px] left-1/2 -translate-x-1/2 bg-accent shadow-[0_0_10px_rgb(var(--color-accent))]" />
        <Dot className="left-[-4.5px] top-1/2 -translate-y-1/2 bg-primary shadow-[0_0_10px_rgb(var(--color-primary))]" />
      </div>

      {/* Avatar frame */}
      <div className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-transparent bg-gradient-to-br from-primary to-accent p-[3px] shadow-glow">
        <div className="h-full w-full overflow-hidden rounded-full bg-bg">
          {!photoFailed ? (
            <img
              src="/images/avatar.jpg"
              alt="Godspower Essien"
              onError={() => setPhotoFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <IllustratedAvatar />
          )}
        </div>
      </div>

      {/* Floating tech chips */}
      <div className="glass absolute bottom-[8%] left-[-22%] animate-floatDelay rounded-[10px] border border-edge bg-surface/80 px-3.5 py-1.5">
        <span className="font-mono text-[11px] font-semibold text-primary">{'{ Python + Django }'}</span>
      </div>
      <div className="glass absolute top-[8%] right-[-16%] animate-float rounded-[10px] border border-edge bg-surface/80 px-3.5 py-1.5">
        <span className="font-mono text-[11px] font-semibold text-accent">AI / Security</span>
      </div>
    </div>
  )
}

function Dot({ className }) {
  return <span className={`absolute h-[9px] w-[9px] rounded-full ${className}`} aria-hidden="true" />
}

function IllustratedAvatar() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full">
      <defs>
        <linearGradient id="avatarGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <radialGradient id="avatarBg" cx="50%" cy="35%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="98" fill="url(#avatarBg)" />
      <g opacity="0.35">
        <polyline points="20,58 42,58 42,38" fill="none" stroke="#3B82F6" strokeWidth="1.2" />
        <circle cx="20" cy="58" r="2.5" fill="#22D3EE" />
      </g>
      <g opacity="0.35">
        <polyline points="180,58 158,58 158,38" fill="none" stroke="#3B82F6" strokeWidth="1.2" />
        <circle cx="180" cy="58" r="2.5" fill="#22D3EE" />
      </g>
      <ellipse cx="100" cy="163" rx="54" ry="37" fill="url(#avatarGradient)" opacity="0.82" />
      <ellipse cx="100" cy="133" rx="36" ry="10" fill="url(#avatarGradient)" opacity="0.65" />
      <rect x="91" y="120" width="18" height="14" rx="3" fill="#7B8EA3" />
      <ellipse cx="100" cy="90" rx="33" ry="37" fill="#8FA4B8" />
      <ellipse cx="67" cy="90" rx="4.5" ry="7.5" fill="#7B90A4" />
      <ellipse cx="133" cy="90" rx="4.5" ry="7.5" fill="#7B90A4" />
      <path d="M68 74 Q73 47 100 45 Q127 47 132 74 Q127 58 100 56 Q73 58 68 74Z" fill="#1F2D3D" />
      <rect x="79" y="83" width="17" height="12" rx="4" fill="none" stroke="#22D3EE" strokeWidth="1.8" opacity="0.75" />
      <rect x="104" y="83" width="17" height="12" rx="4" fill="none" stroke="#22D3EE" strokeWidth="1.8" opacity="0.75" />
      <line x1="96" y1="89" x2="104" y2="89" stroke="#22D3EE" strokeWidth="1.8" opacity="0.75" />
      <circle cx="88" cy="89" r="3.5" fill="#1a2433" />
      <circle cx="113" cy="89" r="3.5" fill="#1a2433" />
      <circle cx="89.5" cy="87.5" r="1.5" fill="rgba(255,255,255,.85)" />
      <circle cx="114.5" cy="87.5" r="1.5" fill="rgba(255,255,255,.85)" />
      <path d="M89 102 Q100 111 111 102" stroke="#1a2433" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.65" />
      <text x="100" y="168" textAnchor="middle" fill="rgba(255,255,255,.92)" fontSize="12" fontFamily="monospace" fontWeight="700">
        {'</>'}
      </text>
    </svg>
  )
}

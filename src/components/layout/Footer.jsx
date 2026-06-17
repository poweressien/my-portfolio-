import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from 'react-icons/fa6'
import { personalInfo, socialLinks } from '../../data/portfolioData.js'

const footerSocials = [
  { href: socialLinks.github, icon: FaGithub, label: 'GitHub' },
  { href: socialLinks.linkedin, icon: FaLinkedinIn, label: 'LinkedIn' },
  { href: socialLinks.instagram, icon: FaInstagram, label: 'Instagram' },
  { href: socialLinks.twitter, icon: FaXTwitter, label: 'X (Twitter)' },
  { href: socialLinks.whatsapp, icon: FaWhatsapp, label: 'WhatsApp' },
  { href: socialLinks.email, icon: FaEnvelope, label: 'Email' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-edge bg-bg-alt px-5 pb-7 pt-11 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="font-display text-lg font-extrabold text-text">{personalInfo.name}</p>
            <p className="text-[13px] text-muted">{personalInfo.title}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {footerSocials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={label}
                className="flex h-[38px] w-[38px] items-center justify-center rounded-[9px] border border-edge text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-edge pt-5">
          <span className="font-mono text-[11px] text-muted/70">
            © {year} {personalInfo.name} · Built with precision
          </span>
          <span className="font-mono text-[11px] text-muted/70">Made with care in Nigeria 🇳🇬</span>
        </div>
      </div>
    </footer>
  )
}

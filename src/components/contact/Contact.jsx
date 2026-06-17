import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from 'react-icons/fa6'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import Section, { Reveal } from '../common/Section.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import GlassCard from '../common/GlassCard.jsx'
import ContactForm from './ContactForm.jsx'
import { personalInfo, socialLinks } from '../../data/portfolioData.js'

const infoItems = [
  { icon: FiMail, label: 'Email', value: personalInfo.email, href: socialLinks.email },
  { icon: FiPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phoneIntl}` },
  { icon: FiMapPin, label: 'Location', value: 'Uyo, Akwa Ibom, Nigeria 🇳🇬', href: null },
]

const socials = [
  { href: socialLinks.github, icon: FaGithub, label: 'GitHub' },
  { href: socialLinks.linkedin, icon: FaLinkedinIn, label: 'LinkedIn' },
  { href: socialLinks.instagram, icon: FaInstagram, label: 'Instagram' },
  { href: socialLinks.twitter, icon: FaXTwitter, label: 'X' },
  { href: socialLinks.whatsapp, icon: FaWhatsapp, label: 'WhatsApp' },
]

export default function Contact() {
  return (
    <Section id="contact" tone="alt">
      <SectionHeading
        eyebrow="Contact"
        title="Let's Build"
        highlight="Something Great"
        subtitle="Open for internships, collaborations, and interesting projects. Let's connect."
      />

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal delay={0.1}>
          <div className="space-y-3">
            {infoItems.map((item) => {
              const Icon = item.icon
              const content = (
                <>
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[10px] border border-primary/30 bg-primary/10 text-primary">
                    <Icon size={16} />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-wide text-muted">
                      {item.label}
                    </span>
                    <span className="block text-[13.5px] font-semibold text-text">{item.value}</span>
                  </span>
                </>
              )

              return (
                <GlassCard key={item.label} hover={false} className="flex items-center gap-3.5 px-4 py-4">
                  {item.href ? (
                    <a href={item.href} className="flex items-center gap-3.5">
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-3.5">{content}</div>
                  )}
                </GlassCard>
              )
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[10px] border-[1.5px] border-edge bg-surface px-4 py-2.5 font-display text-[13px] font-semibold text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <Icon size={14} /> {label}
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}

import { useEffect, useState } from 'react'
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext.jsx'
import { navLinks, personalInfo } from '../../data/portfolioData.js'
import MobileMenu from './MobileMenu.jsx'

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 70)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <nav
        className={`fixed left-0 right-0 top-[3px] z-50 flex h-[62px] items-center px-5 transition-colors duration-300 sm:px-8 ${
          scrolled ? 'glass border-b border-edge bg-bg/90' : ''
        }`}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5"
            aria-label="Scroll to top"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] gradient-bg font-display text-[13px] font-extrabold text-white shadow-glow">
              {personalInfo.initials}
            </span>
            <span className="font-display text-[15px] font-bold text-text">
              {personalInfo.firstName}
            </span>
          </button>

          <div className="hidden items-center gap-7 sm:flex">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="font-display text-sm font-medium text-muted transition-colors hover:text-text"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark and light theme"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-[9px] border border-edge bg-bg-alt text-text transition-transform hover:scale-105"
            >
              {isDark ? <FiSun size={15} /> : <FiMoon size={15} />}
            </button>
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-[38px] w-[38px] items-center justify-center rounded-[9px] border border-edge bg-bg-alt text-text sm:hidden"
            >
              {menuOpen ? <FiX size={16} /> : <FiMenu size={16} />}
            </button>
          </div>
        </div>
      </nav>
      <MobileMenu open={menuOpen} onNavigate={scrollToSection} />
    </>
  )
}

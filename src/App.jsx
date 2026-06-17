import Preloader from './components/common/Preloader.jsx'
import ScrollProgress from './components/layout/ScrollProgress.jsx'
import Navbar from './components/layout/Navbar.jsx'
import BackToTop from './components/layout/BackToTop.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/hero/Hero.jsx'
import About from './components/about/About.jsx'
import Skills from './components/skills/Skills.jsx'
import Projects from './components/projects/Projects.jsx'
import Timeline from './components/timeline/Timeline.jsx'
import Certifications from './components/certifications/Certifications.jsx'
import GitHubShowcase from './components/github/GitHubShowcase.jsx'
import Contact from './components/contact/Contact.jsx'

export default function App() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Certifications />
        <GitHubShowcase />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

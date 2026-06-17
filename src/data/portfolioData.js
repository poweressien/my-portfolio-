// ─────────────────────────────────────────────────────────
// All editable site content lives here. Update text, links,
// projects, and skills in this single file — components just
// render whatever is exported below.
// ─────────────────────────────────────────────────────────

export const personalInfo = {
  name: 'Godspower Essien',
  firstName: 'Godspower',
  initials: 'GE',
  email: 'essiengodspower447@gmail.com',
  phone: '09037086084',
  phoneIntl: '+2349037086084',
  location: 'Uyo, Akwa Ibom State, Nigeria',
  title: 'Software Engineer | AI Enthusiast | Cybersecurity Learner',
  tagline: 'Building intelligent software, exploring AI, and securing digital systems.',
  heroIntro:
    'I build practical software solutions, explore artificial intelligence, and study cybersecurity to create secure and intelligent digital experiences.',
  roles: ['Software Engineer', 'AI Enthusiast', 'Cybersecurity Learner'],
}

// Update these any time your handles change — every button/icon
// across the site (Contact section, footer, nav) pulls from here.
export const socialLinks = {
  github: 'https://github.com/poweressien',
  linkedin: 'https://www.linkedin.com/in/power-essien★🇳🇬-03a337289',
  instagram: 'https://www.instagram.com/poweressiien',
  twitter: 'https://x.com/INWEKOBONG',
  whatsapp: 'https://wa.me/2349037086084',
  email: 'mailto:essiengodspower447@gmail.com',
}

export const aboutHighlights = [
  { emoji: '🎯', text: 'Focused on monetizable, user-first products' },
  { emoji: '🌍', text: 'Building for Africa and the global market' },
  { emoji: '📚', text: 'Self-taught, always learning, always shipping' },
  { emoji: '🔐', text: 'Security-first mindset across everything I build' },
]

export const aboutStats = [
  { emoji: '🚀', value: '4+', label: 'Projects Shipped' },
  { emoji: '⚡', value: '2+', label: 'Years Coding' },
  { emoji: '🧰', value: '10+', label: 'Technologies' },
  { emoji: '🌐', value: '1', label: 'Live Product' },
]

export const heroStats = [
  { value: '4+', label: 'Projects' },
  { value: '3', label: 'Tech Domains' },
  { value: '2+', label: 'Years Coding' },
]

export const skillCategories = [
  {
    id: 'software-engineering',
    name: 'Software Engineering',
    color: 'primary',
    icon: 'code',
    skills: [
      { name: 'Python', level: 80 },
      { name: 'JavaScript', level: 72 },
      { name: 'React', level: 68 },
      { name: 'Django', level: 75 },
      { name: 'Flutter', level: 50 },
      { name: 'Git & GitHub', level: 78 },
    ],
    tags: ['Python', 'JavaScript', 'React', 'Django', 'Flutter', 'Git'],
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    color: 'accent',
    icon: 'cpu',
    skills: [
      { name: 'Prompt Engineering', level: 82 },
      { name: 'AI App Development', level: 65 },
      { name: 'ML Fundamentals', level: 55 },
    ],
    tags: ['Prompt Eng.', 'AI Dev', 'ML Basics'],
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    color: 'violet',
    icon: 'shield',
    skills: [
      { name: 'Security Fundamentals', level: 62 },
      { name: 'Vulnerability Assessment', level: 50 },
      { name: 'Incident Response', level: 46 },
      { name: 'Cloud Security', level: 45 },
    ],
    tags: ['Sec Fundamentals', 'Vuln. Assessment', 'IR', 'Cloud Security'],
  },
]

export const projects = [
  {
    id: '2048-game',
    title: '2048 Game',
    emoji: '🎮',
    status: 'live',
    statusLabel: 'Live',
    description:
      'A modern React-based implementation of the classic 2048 game featuring animations, sound effects, progress tracking, undo functionality, and responsive gameplay.',
    tech: ['React', 'JavaScript', 'CSS'],
    liveUrl: 'https://my2048-eight.vercel.app',
    githubUrl: 'https://github.com/poweressien',
    color: 'primary',
  },
  {
    id: 'toppers',
    title: 'Toppers',
    emoji: '🏆',
    status: 'in-development',
    statusLabel: 'In Development',
    description:
      'An educational platform with gamified quizzes, live 1v1 challenges, and airtime rewards — making learning competitive and engaging for African students. Currently under active development.',
    tech: ['Django', 'Python', 'Channels'],
    liveUrl: null,
    githubUrl: 'https://github.com/poweressien',
    color: 'accent',
  },
  {
    id: 'simrecall',
    title: 'SimRecall',
    emoji: '📱',
    status: 'concept',
    statusLabel: 'Concept & Prototype',
    description:
      'A telecom-focused solution concept that helps restore contacts and messages during SIM replacement processes — solving a painful, everyday problem for millions of mobile users.',
    tech: ['Django', 'Python', 'Telecom API'],
    liveUrl: null,
    githubUrl: 'https://github.com/poweressien',
    color: 'violet',
  },
  {
    id: 'brainquest-africa',
    title: 'BrainQuest Africa',
    emoji: '🧠',
    status: 'in-development',
    statusLabel: 'In Development',
    description:
      'An educational game platform designed to improve learning through interactive quizzes, logic challenges, and knowledge-based gameplay for African students.',
    tech: ['React', 'Django', 'Gaming'],
    liveUrl: null,
    githubUrl: 'https://github.com/poweressien',
    color: 'amber',
  },
]

export const timeline = [
  {
    year: '2024',
    emoji: '🔥',
    title: 'The Spark',
    description:
      'Wrote my first lines of Python. Built a Snake game, studied algorithms, and discovered the joy of making machines do things. The obsession began.',
  },
  {
    year: '2025',
    emoji: '⚡',
    title: 'Building Momentum',
    description:
      'Mastered Python fundamentals, built Django backends, explored AI tools and prompt engineering, and started studying cybersecurity fundamentals.',
  },
  {
    year: '2026',
    emoji: '🚀',
    title: 'Shipping Products',
    description:
      'Built and deployed React applications, full-stack Django projects, and live web products. Exploring AI integrations and secure software design.',
  },
  {
    year: 'Future',
    emoji: '🌍',
    title: 'The Horizon',
    description:
      'Specializing deeply in Software Engineering, Artificial Intelligence, and Cybersecurity. Building impactful products for Africa and the world.',
  },
]

export const certifications = [
  { provider: 'Google', name: 'Cybersecurity Certificate', emoji: '🔵' },
  { provider: 'Cisco', name: 'CyberOps Associate', emoji: '🟠' },
  { provider: 'IBM', name: 'AI Engineering Professional', emoji: '🔷' },
  { provider: 'Microsoft', name: 'Azure Fundamentals (AZ-900)', emoji: '🟦' },
  { provider: 'Coursera', name: 'Machine Learning Specialization', emoji: '🟣' },
  { provider: 'CompTIA', name: 'Security+', emoji: '🔴' },
]

export const navLinks = [
  { label: 'About', href: 'about' },
  { label: 'Skills', href: 'skills' },
  { label: 'Projects', href: 'projects' },
  { label: 'Journey', href: 'journey' },
  { label: 'Contact', href: 'contact' },
]

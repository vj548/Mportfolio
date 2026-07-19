export const INTRO_TEXT = [
  'Building the Future with AI.',
  "Hi, I'm Vijay D.",
  'AI Engineer. Builder. Problem Solver.',
]

export const ABOUT_CARDS = [
  {
    title: 'AI & Data Science Student',
    description: 'Deeply engaged in machine learning, deep learning, and data-driven problem solving.',
  },
  {
    title: 'Agentic AI Developer',
    description: 'Building autonomous AI agents that reason, plan, and execute complex tasks.',
  },
  {
    title: 'Mobile App Builder',
    description: 'Crafting cross-platform mobile experiences with React Native and modern tooling.',
  },
  {
    title: 'Machine Learning Enthusiast',
    description: 'Exploring CNNs, NLP, and computer vision to solve real-world challenges.',
  },
]

export const SKILL_CATEGORIES = [
  {
    name: 'Languages',
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    name: 'AI & ML',
    skills: ['TensorFlow', 'PyTorch', 'Scikit-Learn', 'OpenCV', 'NLP'],
  },
  {
    name: 'Backend & APIs',
    skills: ['FastAPI', 'Node.js', 'REST APIs', 'Snowflake'],
  },
  {
    name: 'Frontend & Mobile',
    skills: ['React', 'React Native', 'Next.js', 'Tailwind CSS'],
  },
  {
    name: 'Databases & Tools',
    skills: ['PostgreSQL', 'Firebase', 'MongoDB', 'Redis'],
  },
  {
    name: 'DevOps & Cloud',
    skills: ['Docker', 'Git', 'Linux', 'Vercel'],
  },
]

export const SKILLS = SKILL_CATEGORIES.flatMap((cat) =>
  cat.skills.map((name) => ({ name, category: cat.name }))
)

export const PROJECTS = [
  {
    id: 'healthscan',
    title: 'AI HealthScan',
    description:
      'AI-powered medical screening platform that analyzes eye and tongue images for early disease detection using deep learning.',
    tech: ['Python', 'TensorFlow', 'CNN', 'FastAPI', 'React'],
    category: 'AI Healthcare',
    gradient: ['#0a1628', '#1a0a2e'],
  },
  {
    id: 'career-guardian',
    title: 'Career Guardian AI',
    description:
      'AI-powered platform that detects fake job postings and employment scams to help students and job seekers stay safe.',
    tech: ['Python', 'Snowflake Cortex', 'LLMs', 'React'],
    category: 'AI Security',
    gradient: ['#0a1a0a', '#1a0a0a'],
  },
  {
    id: 'mail-guardian',
    title: 'Mail Guardian AI',
    description:
      'Intelligent phishing email detection system that analyzes emails and identifies potential threats using AI.',
    tech: ['Python', 'NLP', 'FastAPI', 'AI Models'],
    category: 'Cybersecurity',
    gradient: ['#0a0a1a', '#000a1a'],
  },
  {
    id: 'soloone',
    title: 'Soloone',
    description:
      'Gamified self-improvement platform inspired by RPG progression systems for productivity, fitness, and habit tracking.',
    tech: ['React Native', 'Firebase', 'TypeScript'],
    category: 'Productivity App',
    gradient: ['#1a1a0a', '#0a1a0a'],
  },
]

export const ACHIEVEMENTS = [
  {
    title: 'AI Application Builder',
    description:
      'Built multiple AI-powered applications across healthcare, cybersecurity, and productivity domains.',
    date: '2024-2025',
  },
  {
    title: 'AI for Good Hackathon',
    description:
      'Participated in the AI for Good Hackathon, building AI solutions for social impact.',
    date: '2024',
  },
  {
    title: 'Life Sciences Hackathon',
    description:
      'Participated in the Built with Claude Life Sciences Hackathon.',
    date: '2024',
  },
  {
    title: 'Full-Stack AI Developer',
    description:
      'Developed full-stack AI and mobile applications from concept to deployment.',
    date: '2024-2025',
  },
  {
    title: 'Open Source Contributor',
    description:
      'Active GitHub contributor and continuous learner in AI/ML and software engineering.',
    date: 'Ongoing',
  },
]

export const CERTIFICATIONS = [
  { title: 'Microsoft AI Fundamentals', issuer: 'Microsoft Learn', placeholder: true },
  { title: 'Google ML Specialization', issuer: 'Google / Coursera', placeholder: true },
  { title: 'Deep Learning Specialization', issuer: 'Coursera', placeholder: true },
  { title: 'NPTEL AI/ML Course', issuer: 'NPTEL', placeholder: true },
  { title: 'Python for Data Science', issuer: 'Various', placeholder: true },
  { title: 'React Native Development', issuer: 'Various', placeholder: true },
]

export const GITHUB_STATS = [
  { label: 'Repositories', value: 20, suffix: '+' },
  { label: 'Commits', value: 500, suffix: '+' },
  { label: 'Projects', value: 15, suffix: '+' },
  { label: 'Technologies', value: 20, suffix: '+' },
]

export const CONTACT = {
  email: 'vijayd@example.com',
  github: 'github.com/vijayd',
  linkedin: 'linkedin.com/in/vijayd',
}

'use client'

import dynamic from 'next/dynamic'
import LenisProvider from '@/lib/LenisProvider'
import ScrollProgress from '@/components/ui/ScrollProgress'

const Intro = dynamic(() => import('@/components/sections/Intro'), { ssr: false })
const About = dynamic(() => import('@/components/sections/About'), { ssr: false })
const Skills = dynamic(() => import('@/components/sections/Skills'), { ssr: false })
const Projects = dynamic(() => import('@/components/sections/Projects'), { ssr: false })
const Achievements = dynamic(() => import('@/components/sections/Achievements'), { ssr: false })
const Certifications = dynamic(() => import('@/components/sections/Certifications'), { ssr: false })
const GitHubImpact = dynamic(() => import('@/components/sections/GitHubImpact'), { ssr: false })
const Contact = dynamic(() => import('@/components/sections/Contact'), { ssr: false })

export default function Home() {
  return (
    <LenisProvider>
      <ScrollProgress />
      <main className="relative">
        <Intro />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <GitHubImpact />
        <Contact />
      </main>
    </LenisProvider>
  )
}

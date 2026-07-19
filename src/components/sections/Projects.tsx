'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import BackgroundMorph from '@/components/canvas/BackgroundMorph'
import FloatingParticles from '@/components/ui/FloatingParticles'
import LazyCanvas from '@/components/ui/LazyCanvas'
import { PROJECTS } from '@/lib/constants'

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <div ref={containerRef} className="relative">
      {PROJECTS.map((project, i) => (
        <ProjectSlide
          key={project.id}
          project={project}
          index={i}
          total={PROJECTS.length}
          scrollProgress={scrollYProgress}
        />
      ))}
    </div>
  )
}

function ProjectSlide({
  project,
  index,
  total,
  scrollProgress,
}: {
  project: (typeof PROJECTS)[0]
  index: number
  total: number
  scrollProgress: any
}) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const progressStart = index / total
  const progressEnd = (index + 1) / total

  const range = useTransform(
    scrollProgress,
    [progressStart, progressEnd],
    [0, 1]
  )

  const opacity = useTransform(range, [0, 0.15, 0.85, 1], [0, 1, 1, 0])
  const scale = useTransform(range, [0, 0.2], [0.8, 1])
  const y = useTransform(range, [0, 0.2, 0.8, 1], [100, 0, 0, -100])

  const titleY = useTransform(range, [0, 0.2], [80, 0])
  const titleBlur = useTransform(range, [0, 0.2], ['10px', '0px'])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden sticky top-0"
    >
      <LazyCanvas rootMargin="300px">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 10], fov: 60 }} dpr={[1, 1.5]} gl={{ antialias: false }}>
            <BackgroundMorph
              colorTop={project.gradient[0]}
              colorBottom={project.gradient[1]}
              speed={0.15 + index * 0.05}
              complexity={0.2 + index * 0.1}
            />
            <FloatingParticles
              count={100 + index * 50}
              color="#00d4ff"
              spread={8}
            />
          </Canvas>
        </div>
      </LazyCanvas>

      <motion.div
        style={{ opacity, scale, y }}
        className="absolute inset-0 z-10 flex items-center justify-center"
      >
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <motion.span
            style={{ y: titleY, filter: `blur(${titleBlur})` }}
            className="inline-block text-xs text-accent tracking-[0.3em] uppercase mb-6"
          >
            {project.category}
          </motion.span>

          <motion.h2
            style={{ y: titleY }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-white mb-6"
          >
            {project.title}
          </motion.h2>

          <motion.p
            style={{ y: titleY, filter: `blur(${titleBlur})` }}
            className="text-base md:text-lg text-white/50 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            {project.description}
          </motion.p>

          <motion.div
            style={{ y: titleY }}
            className="flex flex-wrap justify-center gap-3"
          >
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 text-xs tracking-wider text-white/60 border border-white/10 rounded-full uppercase"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

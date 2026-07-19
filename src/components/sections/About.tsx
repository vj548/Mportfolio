'use client'

import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import NeuralNetwork from '@/components/canvas/NeuralNetwork'
import TextReveal from '@/components/ui/TextReveal'
import GlassCard from '@/components/ui/GlassCard'
import { ABOUT_CARDS } from '@/lib/constants'

export default function About() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden py-20">
      <div className="absolute inset-0 z-0 opacity-30">
        <Canvas camera={{ position: [0, 0, 6], fov: 60 }} dpr={[1, 1.5]} gl={{ antialias: false }}>
          <ambientLight intensity={0.5} />
          <NeuralNetwork
            nodeCount={50}
            rotationSpeed={0.05}
            scale={0.4}
            color="#00d4ff"
            opacity={0.4}
          />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-16 md:mb-24">
          <TextReveal
            text="I turn ideas into intelligent systems."
            as="h2"
            className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-white/80"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {ABOUT_CARDS.map((card, i) => (
            <GlassCard key={i} delay={i * 0.15} tilt>
              <div className="space-y-3">
                <div className="w-8 h-px bg-accent" />
                <h3 className="text-lg md:text-xl font-medium text-white">
                  {card.title}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}

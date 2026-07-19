'use client'

import { Canvas } from '@react-three/fiber'
import TextReveal from '@/components/ui/TextReveal'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import NeuralNetwork from '@/components/canvas/NeuralNetwork'
import LazyCanvas from '@/components/ui/LazyCanvas'
import { GITHUB_STATS } from '@/lib/constants'

export default function GitHubImpact() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden py-20">
      <LazyCanvas rootMargin="200px">
        <div className="absolute inset-0 z-0 opacity-50">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }} dpr={[1, 1.5]} gl={{ antialias: false }}>
          <ambientLight intensity={0.5} />
          <NeuralNetwork
            nodeCount={100}
            rotationSpeed={0.3}
            color="#00d4ff"
            opacity={0.5}
            pulseIntensity={1}
          />
        </Canvas>
      </div>
      </LazyCanvas>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-16 md:mb-24 text-center">
          <TextReveal
            text="GitHub Impact"
            as="h2"
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white"
          />
          <TextReveal
            text="Code speaks louder than words"
            delay={0.3}
            className="text-sm text-white/40 mt-4 tracking-wider uppercase"
          />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 max-w-4xl mx-auto">
          {GITHUB_STATS.map((stat, i) => (
            <AnimatedCounter
              key={i}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

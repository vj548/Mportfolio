'use client'

import { Canvas } from '@react-three/fiber'
import NeuralNetwork from '@/components/canvas/NeuralNetwork'
import TextReveal from '@/components/ui/TextReveal'
import { INTRO_TEXT } from '@/lib/constants'

export default function Intro() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          dpr={[1, 1.5]}
          gl={{ antialias: false }}
        >
          <ambientLight intensity={0.5} />
          <NeuralNetwork
            nodeCount={60}
            rotationSpeed={0.15}
            color="#00d4ff"
            opacity={0.6}
          />
        </Canvas>
      </div>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4">
        <div className="space-y-4 md:space-y-6">
          {INTRO_TEXT.map((text, i) => (
            <TextReveal
              key={i}
              text={text}
              delay={i * 0.5}
              as="h1"
              className={`text-white ${
                i === 1
                  ? 'text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-tight'
                  : i === 2
                  ? 'text-lg sm:text-xl md:text-2xl text-white/60 font-light tracking-wider'
                  : 'text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-thin tracking-tight text-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

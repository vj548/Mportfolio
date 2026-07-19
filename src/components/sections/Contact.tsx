'use client'

import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import AICore from '@/components/canvas/AICore'
import MagneticButton from '@/components/ui/MagneticButton'
import TextReveal from '@/components/ui/TextReveal'
import LazyCanvas from '@/components/ui/LazyCanvas'
import { CONTACT } from '@/lib/constants'

export default function Contact() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <LazyCanvas rootMargin="200px">
        <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 1.5]} gl={{ antialias: false }}>
          <ambientLight intensity={0.5} />
          <AICore />
        </Canvas>
      </div>
      </LazyCanvas>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4">
        <TextReveal
          text="Let's Build Something Extraordinary."
          as="h2"
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white mb-12"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row items-center gap-4 md:gap-6"
        >
          <MagneticButton href={`mailto:${CONTACT.email}`}>
            Email
          </MagneticButton>
          <MagneticButton href={`https://${CONTACT.github}`}>
            GitHub
          </MagneticButton>
          <MagneticButton href={`https://${CONTACT.linkedin}`}>
            LinkedIn
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-0 right-0"
        >
          <p className="text-[10px] text-white/10 tracking-[0.3em] uppercase">
            Vijay D &mdash; AI Engineer
          </p>
        </motion.div>
      </div>
    </section>
  )
}

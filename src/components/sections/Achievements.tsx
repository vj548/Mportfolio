'use client'

import TextReveal from '@/components/ui/TextReveal'
import Timeline from '@/components/ui/Timeline'
import { ACHIEVEMENTS } from '@/lib/constants'

export default function Achievements() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-16 md:mb-24 text-center">
          <TextReveal
            text="Milestones"
            as="h2"
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white"
          />
          <TextReveal
            text="The journey so far"
            delay={0.3}
            className="text-sm text-white/40 mt-4 tracking-wider uppercase"
          />
        </div>

        <Timeline items={ACHIEVEMENTS} />
      </div>
    </section>
  )
}

'use client'

import TextReveal from '@/components/ui/TextReveal'
import InfiniteMovingCards from '@/components/ui/InfiniteMovingCards'
import { SKILL_CATEGORIES } from '@/lib/constants'

export default function Skills() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-16 md:mb-24">
        <div className="text-center">
          <TextReveal
            text="Technologies I Work With"
            as="h2"
            className="text-3xl sm:text-4xl md:text-6xl font-light tracking-tight text-white/80"
          />
          <TextReveal
            text="Endless toolkit — scroll to explore"
            delay={0.3}
            className="text-xs sm:text-sm text-white/30 mt-4 tracking-widest uppercase"
          />
        </div>
      </div>

      <InfiniteMovingCards
        items={SKILL_CATEGORIES}
        direction="left"
        speed="slow"
      />
    </section>
  )
}

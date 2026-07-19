'use client'

import TextReveal from '@/components/ui/TextReveal'
import GlassCard from '@/components/ui/GlassCard'
import { CERTIFICATIONS } from '@/lib/constants'

export default function Certifications() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-16 md:mb-24 text-center">
          <TextReveal
            text="Certifications"
            as="h2"
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white"
          />
          <TextReveal
            text="Continuous learning journey"
            delay={0.3}
            className="text-sm text-white/40 mt-4 tracking-wider uppercase"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto">
          {CERTIFICATIONS.map((cert, i) => (
            <GlassCard key={i} delay={i * 0.1} tilt>
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                  <span className="text-accent text-lg">+</span>
                </div>
                <div>
                  <h3 className="text-base md:text-lg font-medium text-white mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-white/40">{cert.issuer}</p>
                </div>
                {cert.placeholder && (
                  <div className="pt-3 border-t border-white/5">
                    <span className="text-[10px] text-white/20 tracking-wider uppercase">
                      Certificate placeholder — add yours
                    </span>
                  </div>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}

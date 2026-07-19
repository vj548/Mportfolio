'use client'

import { useRef, useEffect, useState } from 'react'

interface SkillCard {
  name: string
  skills: string[]
}

interface InfiniteMovingCardsProps {
  items: SkillCard[]
  direction?: 'left' | 'right'
  speed?: 'fast' | 'normal' | 'slow'
  pauseOnHover?: boolean
  className?: string
}

export default function InfiniteMovingCards({
  items,
  direction = 'left',
  speed = 'slow',
  pauseOnHover = true,
  className = '',
}: InfiniteMovingCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [start, setStart] = useState(false)

  useEffect(() => {
    if (!containerRef.current || !scrollerRef.current) return

    const scrollerContent = Array.from(scrollerRef.current.children)
    scrollerContent.forEach((item) => {
      const duplicated = item.cloneNode(true)
      scrollerRef.current?.appendChild(duplicated)
    })

    const speedMap = { fast: '30s', normal: '50s', slow: '80s' }
    containerRef.current.style.setProperty(
      '--animation-duration',
      speedMap[speed]
    )
    containerRef.current.style.setProperty(
      '--animation-direction',
      direction === 'left' ? 'forwards' : 'reverse'
    )

    setStart(true)
  }, [direction, speed])

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] ${className}`}
    >
      <div
        ref={scrollerRef}
        className={`flex w-max min-w-full gap-6 py-4 ${
          start ? 'animate-infinite-scroll' : ''
        } ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}
      >
        {items.map((item, idx) => (
          <div
            key={idx}
            className="w-[320px] md:w-[380px] shrink-0 rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-2xl p-6 md:p-8 select-none"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <h3 className="text-sm font-medium text-accent tracking-wider uppercase">
                {item.name}
              </h3>
            </div>
            <div className="space-y-3">
              {item.skills.map((skill, i) => (
                <div key={i} className="flex items-center gap-3 group">
                  <div className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-accent/50 transition-colors duration-300" />
                  <span className="text-sm md:text-base text-white/70 group-hover:text-white/90 transition-colors duration-300">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

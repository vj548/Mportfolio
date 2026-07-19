'use client'

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '@/lib/hooks/useInView'

interface AnimatedCounterProps {
  value: number
  suffix?: string
  label: string
}

export default function AnimatedCounter({
  value,
  suffix = '',
  label,
}: AnimatedCounterProps) {
  const { ref, inView } = useInView({ threshold: 0.3, once: true })
  const [displayValue, setDisplayValue] = useState(0)
  const animRef = useRef<number>(0)
  const startTime = useRef<number>(0)

  useEffect(() => {
    if (!inView) return

    const duration = 2000
    startTime.current = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTime.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(Math.floor(eased * value))

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate)
      } else {
        setDisplayValue(value)
      }
    }

    animRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animRef.current)
  }, [inView, value])

  return (
    <div ref={ref} className="text-center">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="block text-5xl md:text-7xl font-light text-accent mb-2 tabular-nums"
      >
        {displayValue}
        {suffix}
      </motion.span>
      <span className="text-sm md:text-base text-white/60 tracking-wider uppercase">
        {label}
      </span>
    </div>
  )
}

'use client'

import { useTransform, useScroll } from 'framer-motion'

export function useParallax(ref: React.RefObject<HTMLElement>, offset: number = 200) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return { y, opacity }
}

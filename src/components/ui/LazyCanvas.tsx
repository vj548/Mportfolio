'use client'

import { useRef, useState, useEffect, ReactNode } from 'react'

interface LazyCanvasProps {
  children: ReactNode
  rootMargin?: string
}

export default function LazyCanvas({ children, rootMargin = '200px' }: LazyCanvasProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true)
          observer.disconnect()
        }
      },
      { rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return <div ref={ref}>{mounted && children}</div>
}

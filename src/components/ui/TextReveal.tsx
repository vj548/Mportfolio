'use client'

import { motion } from 'framer-motion'
import { useInView } from '@/lib/hooks/useInView'

interface TextRevealProps {
  text: string
  className?: string
  delay?: number
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  once?: boolean
}

export default function TextReveal({
  text,
  className = '',
  delay = 0,
  as: Tag = 'p',
  once = true,
}: TextRevealProps) {
  const { ref, inView } = useInView({ threshold: 0.1, once })

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: 80, opacity: 0, filter: 'blur(10px)' }}
        animate={inView ? { y: 0, opacity: 1, filter: 'blur(0px)' } : {}}
        transition={{
          duration: 0.9,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <Tag className={className}>{text}</Tag>
      </motion.div>
    </div>
  )
}

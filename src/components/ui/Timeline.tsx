'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface TimelineItem {
  title: string
  description: string
  date: string
}

interface TimelineProps {
  items: TimelineItem[]
}

export default function Timeline({ items }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  })

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <div ref={containerRef} className="relative py-12 md:py-20">
      <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2">
        <motion.div
          className="w-full bg-accent origin-top"
          style={{ height: lineHeight }}
        />
      </div>

      <div className="space-y-16 md:space-y-24">
        {items.map((item, index) => (
          <TimelineCard
            key={index}
            item={item}
            index={index}
            isLeft={index % 2 === 0}
          />
        ))}
      </div>
    </div>
  )
}

function TimelineCard({
  item,
  index,
  isLeft,
}: {
  item: TimelineItem
  index: number
  isLeft: boolean
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <div className="relative grid grid-cols-[auto_30px_1fr] md:grid-cols-[1fr_30px_1fr] items-start">
      {/* Content */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{
          duration: 0.7,
          delay: index * 0.12,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`${
          isLeft
            ? 'col-start-1 col-end-2 md:col-end-2 text-left md:text-right pr-4 md:pr-10'
            : 'col-start-3 md:col-start-3 col-end-4 text-left pl-4 md:pl-10'
        }`}
      >
        <span className="inline-block text-[10px] md:text-xs text-accent tracking-[0.2em] uppercase mb-2 md:mb-3">
          {item.date}
        </span>
        <h3 className="text-lg md:text-xl font-medium text-white mb-1 md:mb-2">
          {item.title}
        </h3>
        <p className="text-sm text-white/50 leading-relaxed max-w-sm">
          {item.description}
        </p>
      </motion.div>

      {/* Dot */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.4,
          delay: index * 0.12 + 0.15,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="col-start-2 col-end-3 justify-self-center relative z-10"
      >
        <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-accent shadow-[0_0_16px_rgba(0,212,255,0.5)]" />
      </motion.div>
    </div>
  )
}

'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { cn } from '@/lib/utils'

type ParticlesBackgroundProps = {
  className?: string
  count?: number
}

export function ParticlesBackground({
  className,
  count = 26,
}: ParticlesBackgroundProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 6 + 2,
        duration: Math.random() * 10 + 8,
        delay: Math.random() * 6,
        drift: (Math.random() - 0.5) * 40,
      })),
    [count],
  )

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className,
      )}
    >
      {/* Aurora blobs */}
      <div className="animate-aurora absolute -top-32 -left-24 size-[28rem] rounded-full bg-brand-blue/25 blur-3xl" />
      <div className="animate-aurora absolute top-1/3 -right-24 size-[26rem] rounded-full bg-brand-purple/25 blur-3xl [animation-delay:-6s]" />
      <div className="animate-aurora absolute -bottom-32 left-1/3 size-[24rem] rounded-full bg-brand-cyan/20 blur-3xl [animation-delay:-12s]" />

      {/* Floating AI particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-primary/40"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, p.drift, 0],
            opacity: [0.1, 0.6, 0.1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

'use client'

import { motion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

type GlassCardProps = HTMLMotionProps<'div'> & {
  hover?: boolean
  delay?: number
}

export function GlassCard({
  className,
  children,
  hover = true,
  delay = 0,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        hover
          ? { y: -4, transition: { duration: 0.2 } }
          : undefined
      }
      className={cn(
        'glass rounded-2xl p-5 shadow-sm transition-shadow',
        hover && 'hover:shadow-lg hover:shadow-primary/5',
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}

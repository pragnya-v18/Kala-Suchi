'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type ProgressBarProps = {
  value: number
  className?: string
  barClassName?: string
  height?: number
  delay?: number
}

export function ProgressBar({
  value,
  className,
  barClassName,
  height = 8,
  delay = 0,
}: ProgressBarProps) {
  return (
    <div
      className={cn('w-full overflow-hidden rounded-full bg-muted', className)}
      style={{ height }}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className={cn('h-full rounded-full gradient-brand', barClassName)}
        initial={{ width: 0 }}
        whileInView={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  )
}

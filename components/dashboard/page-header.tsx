'use client'

import { motion } from 'framer-motion'

export function PageHeader({
  title,
  description,
  subtitle,
  action,
}: {
  title: string
  description?: string
  subtitle?: string
  action?: React.ReactNode
}) {
  const text = description ?? subtitle
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-balance md:text-3xl">
          {title}
        </h1>
        {text ? (
          <p className="mt-1.5 max-w-2xl text-muted-foreground text-pretty">
            {text}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </motion.div>
  )
}

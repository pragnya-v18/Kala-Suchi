import { Compass } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  showText = true,
}: {
  className?: string
  showText?: boolean
}) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <span className="grid size-9 place-items-center rounded-xl gradient-brand text-white shadow-md shadow-primary/30">
        <Compass className="size-5" />
      </span>
      {showText ? (
        <span className="font-display text-lg font-bold tracking-tight">
          Kala<span className="text-gradient-brand">suchi</span>
        </span>
      ) : null}
    </span>
  )
}

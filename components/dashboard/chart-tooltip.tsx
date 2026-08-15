'use client'

export function ChartTooltip({
  active,
  payload,
  label,
  unit = '',
}: {
  active?: boolean
  payload?: any[]
  label?: string
  unit?: string
}) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-border/80 bg-popover/95 p-3 text-xs shadow-xl backdrop-blur">
        {label && <p className="mb-1 font-semibold text-foreground">{label}</p>}
        <div className="space-y-1">
          {payload.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: item.color || item.fill || 'var(--primary)' }}
              />
              <span className="capitalize text-muted-foreground">{item.name || item.dataKey}:</span>
              <span className="font-semibold text-foreground">
                {item.value}
                {unit}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  }
  return null
}

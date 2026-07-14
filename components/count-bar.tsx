interface CountBarProps {
  value: number
  max: number
}

export function CountBar({ value, max }: CountBarProps) {
  const pct = max > 0 ? Math.max((value / max) * 100, 4) : 0
  return (
    <div className="flex items-center gap-3">
      <div className="h-2 w-full max-w-32 overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
      </div>
      <span className="font-mono text-sm font-semibold tabular-nums text-foreground">{value}</span>
    </div>
  )
}

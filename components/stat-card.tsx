import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function StatCard({
  label,
  value,
  icon: Icon,
  hint,
}: {
  label: string
  value: string | number
  icon: LucideIcon
  hint?: string
}) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 p-5">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="text-2xl font-semibold tracking-tight tabular-nums">{value}</span>
          <span className="truncate text-sm text-muted-foreground">{label}</span>
          {hint ? <span className="truncate text-xs text-muted-foreground/70">{hint}</span> : null}
        </div>
      </CardContent>
    </Card>
  )
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat("pl-PL").format(n)
}

export function formatCompact(n: number): string {
  return new Intl.NumberFormat("pl-PL", { notation: "compact", maximumFractionDigits: 1 }).format(n)
}

export function formatDateTime(value: string | null): string {
  if (!value) return "—"
  return new Intl.DateTimeFormat("pl-PL", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Warsaw",
  }).format(new Date(value))
}

export function formatTime(value: string | null): string {
  if (!value) return "--:--"
  return new Intl.DateTimeFormat("pl-PL", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Warsaw",
  }).format(new Date(value))
}

export function formatDuration(seconds: number | null): string {
  if (!seconds) return "—"
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${String(s).padStart(2, "0")}`
}

export function relativeTime(value: string | null): string {
  if (!value) return "—"
  const diff = Date.now() - new Date(value).getTime()
  const mins = Math.round(diff / 60000)
  if (mins < 1) return "teraz"
  if (mins < 60) return `${mins} min temu`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours} godz. temu`
  const days = Math.round(hours / 24)
  return `${days} dni temu`
}

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const STATUS_LABELS: Record<string, string> = {
  draft: "Szkic",
  queued: "W kolejce",
  script: "Scenariusz",
  tts: "Lektor",
  stock: "Materiały",
  rendering: "Render",
  thumbnail: "Miniatura",
  uploading: "Upload",
  published: "Opublikowany",
  failed: "Błąd",
}

const STATUS_STYLES: Record<string, string> = {
  published: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  failed: "bg-destructive/15 text-destructive",
  rendering: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  uploading: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  queued: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge variant="secondary" className={cn("font-medium", STATUS_STYLES[status])}>
      {STATUS_LABELS[status] ?? status}
    </Badge>
  )
}

const VISIBILITY_LABELS: Record<string, string> = {
  private: "Prywatny",
  unlisted: "Niepubliczny",
  public: "Publiczny",
}

export function VisibilityBadge({ visibility }: { visibility: string }) {
  return (
    <Badge
      variant="outline"
      className={cn(visibility === "public" && "border-emerald-500/40 text-emerald-600 dark:text-emerald-400")}
    >
      {VISIBILITY_LABELS[visibility] ?? visibility}
    </Badge>
  )
}

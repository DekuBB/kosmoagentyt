import { DashboardHeader } from "@/components/dashboard-header"
import { StatCard } from "@/components/stat-card"
import { PipelineDiagram } from "@/components/pipeline-diagram"
import { StatusBadge } from "@/components/status-badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getChannels, getDashboardStats, getRecentLogs, getVideos } from "@/lib/data"
import { formatCompact, relativeTime } from "@/lib/format"
import { Tv, Film, CheckCircle2, Users, Loader2, ArrowUpRight } from "lucide-react"
import Link from "next/link"

export const dynamic = "force-dynamic"

const LEVEL_DOT: Record<string, string> = {
  info: "bg-sky-500",
  success: "bg-emerald-500",
  error: "bg-destructive",
  warn: "bg-amber-500",
}

export default async function DashboardPage() {
  const [stats, channels, videos, logs] = await Promise.all([
    getDashboardStats(),
    getChannels(),
    getVideos(5),
    getRecentLogs(8),
  ])

  return (
    <>
      <DashboardHeader
        title="Dashboard"
        description="Przegląd Twojego automatycznego studia YouTube"
        action={
          <Button render={<Link href="/videos" />}>
            <Film data-icon="inline-start" />
            Generuj film
          </Button>
        }
      />
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Kanały" value={stats.channels} icon={Tv} hint={`${channels.filter((c) => c.active).length} aktywnych`} />
          <StatCard label="Filmy" value={stats.videos} icon={Film} hint={`${stats.queued} w kolejce`} />
          <StatCard label="Opublikowane" value={stats.published} icon={CheckCircle2} hint={`${stats.rendering} w renderze`} />
          <StatCard label="Subskrybenci" value={formatCompact(stats.subscribers)} icon={Users} hint={`${formatCompact(stats.views)} wyświetleń`} />
        </section>

        <PipelineDiagram />

        <section className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex-row items-center justify-between">
              <div className="flex flex-col gap-1.5">
                <CardTitle>Ostatnie filmy</CardTitle>
                <CardDescription>Najnowsze produkcje w pipeline</CardDescription>
              </div>
              <Button variant="ghost" size="sm" render={<Link href="/videos" />}>
                Wszystkie
                <ArrowUpRight data-icon="inline-end" />
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {videos.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted-foreground">Brak filmów. Wygeneruj pierwszy film.</p>
              ) : (
                videos.map((v) => (
                  <div key={v.id} className="flex items-center gap-3 rounded-lg border p-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                      <Film className="size-4" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate text-sm font-medium">{v.title}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {v.channel_name ?? "Bez kanału"} · {relativeTime(v.created_at)}
                      </span>
                    </div>
                    <StatusBadge status={v.status} />
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Logi na żywo</CardTitle>
              <CardDescription>Aktywność pipeline</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {logs.map((l) => (
                <div key={l.id} className="flex items-start gap-2.5">
                  <span className={`mt-1.5 size-2 shrink-0 rounded-full ${LEVEL_DOT[l.level] ?? "bg-muted-foreground"}`} />
                  <div className="flex min-w-0 flex-col">
                    <span className="text-sm leading-snug">{l.message}</span>
                    <span className="text-xs text-muted-foreground">{relativeTime(l.created_at)}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold">Kanały</h2>
            <Button variant="ghost" size="sm" render={<Link href="/channels" />}>
              Zarządzaj
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {channels.map((c) => (
              <Card key={c.id}>
                <CardHeader className="flex-row items-start justify-between">
                  <div className="flex flex-col gap-1">
                    <CardTitle className="text-base">{c.name}</CardTitle>
                    <CardDescription className="line-clamp-1">{c.description}</CardDescription>
                  </div>
                  {c.active ? (
                    <Badge variant="secondary" className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      Aktywny
                    </Badge>
                  ) : (
                    <Badge variant="outline">
                      <Loader2 className="size-3" />
                      Wstrzymany
                    </Badge>
                  )}
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-2 text-center">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold tabular-nums">{c.videos_count}</span>
                    <span className="text-xs text-muted-foreground">Filmy</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold tabular-nums">{formatCompact(c.subscribers)}</span>
                    <span className="text-xs text-muted-foreground">Subskr.</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold tabular-nums">{formatCompact(c.views)}</span>
                    <span className="text-xs text-muted-foreground">Wyśw.</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

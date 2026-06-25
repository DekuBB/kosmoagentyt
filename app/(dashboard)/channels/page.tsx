import { DashboardHeader } from "@/components/dashboard-header"
import { ChannelDialog } from "@/components/channels/channel-dialog"
import { ChannelActions } from "@/components/channels/channel-actions"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { getChannels } from "@/lib/data"
import { formatCompact } from "@/lib/format"
import { Tv, Globe } from "lucide-react"

export const dynamic = "force-dynamic"

export default async function ChannelsPage() {
  const channels = await getChannels()

  return (
    <>
      <DashboardHeader
        title="Kanały"
        description="Zarządzaj kanałami YouTube i ich konfiguracją"
        action={<ChannelDialog />}
      />
      <div className="p-4 md:p-6">
        {channels.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Tv />
              </EmptyMedia>
              <EmptyTitle>Brak kanałów</EmptyTitle>
              <EmptyDescription>Dodaj pierwszy kanał, aby rozpocząć automatyczną publikację.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {channels.map((c) => (
              <Card key={c.id}>
                <CardHeader className="flex-row items-start justify-between gap-2">
                  <div className="flex min-w-0 flex-col gap-1">
                    <CardTitle className="truncate text-base">{c.name}</CardTitle>
                    <CardDescription className="line-clamp-2">{c.description || "Bez opisu"}</CardDescription>
                  </div>
                  <ChannelActions id={c.id} active={c.active} />
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {c.active ? (
                      <Badge variant="secondary" className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        Aktywny
                      </Badge>
                    ) : (
                      <Badge variant="outline">Wstrzymany</Badge>
                    )}
                    {c.niche ? <Badge variant="outline">{c.niche}</Badge> : null}
                    <Badge variant="outline" className="gap-1">
                      <Globe className="size-3" />
                      {c.language.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2 rounded-lg border bg-muted/30 p-3 text-center">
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
                  </div>
                  {c.youtube_channel_id ? (
                    <p className="truncate font-mono text-xs text-muted-foreground">{c.youtube_channel_id}</p>
                  ) : null}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

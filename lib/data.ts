import { query, queryOne } from "@/lib/db"
import type { ApiKey, Channel, LogEntry, PromptTemplate, Schedule, Setting, Video } from "@/lib/types"

export async function getChannels(): Promise<Channel[]> {
  return query<Channel>("SELECT * FROM channels ORDER BY created_at DESC")
}

export async function getChannel(id: number): Promise<Channel | null> {
  return queryOne<Channel>("SELECT * FROM channels WHERE id = $1", [id])
}

export async function getVideos(limit = 100): Promise<Video[]> {
  return query<Video>(
    `SELECT v.*, c.name AS channel_name
     FROM videos v LEFT JOIN channels c ON c.id = v.channel_id
     ORDER BY v.created_at DESC LIMIT $1`,
    [limit],
  )
}

export async function getVideo(id: number): Promise<Video | null> {
  return queryOne<Video>(
    `SELECT v.*, c.name AS channel_name
     FROM videos v LEFT JOIN channels c ON c.id = v.channel_id
     WHERE v.id = $1`,
    [id],
  )
}

export async function getSchedules(): Promise<Schedule[]> {
  return query<Schedule>(
    `SELECT s.*, c.name AS channel_name
     FROM schedules s LEFT JOIN channels c ON c.id = s.channel_id
     ORDER BY s.created_at DESC`,
  )
}

export async function getPromptTemplates(): Promise<PromptTemplate[]> {
  return query<PromptTemplate>("SELECT * FROM prompt_templates ORDER BY category, name")
}

export async function getApiKeys(): Promise<ApiKey[]> {
  return query<ApiKey>("SELECT * FROM api_keys ORDER BY provider")
}

export async function getLogs(limit = 200): Promise<LogEntry[]> {
  return query<LogEntry>("SELECT * FROM logs ORDER BY created_at DESC LIMIT $1", [limit])
}

export async function getSettings(): Promise<Setting[]> {
  return query<Setting>("SELECT * FROM settings ORDER BY key")
}

export async function getSettingsMap(): Promise<Record<string, string>> {
  const rows = await getSettings()
  return Object.fromEntries(rows.map((r) => [r.key, r.value ?? ""]))
}

export type DashboardStats = {
  channels: number
  videos: number
  published: number
  rendering: number
  queued: number
  failed: number
  subscribers: number
  views: number
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const row = await queryOne<any>(`
    SELECT
      (SELECT COUNT(*) FROM channels)::int AS channels,
      (SELECT COUNT(*) FROM videos)::int AS videos,
      (SELECT COUNT(*) FROM videos WHERE status = 'published')::int AS published,
      (SELECT COUNT(*) FROM videos WHERE status = 'rendering')::int AS rendering,
      (SELECT COUNT(*) FROM videos WHERE status = 'queued')::int AS queued,
      (SELECT COUNT(*) FROM videos WHERE status = 'failed')::int AS failed,
      (SELECT COALESCE(SUM(subscribers),0) FROM channels)::int AS subscribers,
      (SELECT COALESCE(SUM(views),0) FROM channels)::int AS views
  `)
  return (
    row ?? {
      channels: 0,
      videos: 0,
      published: 0,
      rendering: 0,
      queued: 0,
      failed: 0,
      subscribers: 0,
      views: 0,
    }
  )
}

export async function getRecentLogs(limit = 8): Promise<LogEntry[]> {
  return query<LogEntry>("SELECT * FROM logs ORDER BY created_at DESC LIMIT $1", [limit])
}

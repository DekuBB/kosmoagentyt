export type Channel = {
  id: number
  name: string
  description: string | null
  language: string
  niche: string | null
  youtube_channel_id: string | null
  default_status: string
  active: boolean
  videos_count: number
  subscribers: number
  views: number
  created_at: string
}

export type Video = {
  id: number
  channel_id: number | null
  title: string
  topic: string | null
  description: string | null
  tags: string | null
  language: string
  duration: number | null
  style: string | null
  script: string | null
  thumbnail_url: string | null
  video_url: string | null
  youtube_url: string | null
  status: string
  visibility: string
  progress: number
  scheduled_at: string | null
  published_at: string | null
  created_at: string
  channel_name?: string | null
}

export type Schedule = {
  id: number
  channel_id: number | null
  name: string
  cron: string
  timezone: string
  prompt_template_id: number | null
  topic: string | null
  visibility: string
  enabled: boolean
  last_run_at: string | null
  next_run_at: string | null
  created_at: string
  channel_name?: string | null
}

export type PromptTemplate = {
  id: number
  name: string
  category: string
  content: string
  variables: string | null
  created_at: string
}

export type ApiKey = {
  id: number
  provider: string
  label: string
  value_encrypted: string
  last_four: string | null
  updated_at: string
  created_at: string
}

export type LogEntry = {
  id: number
  video_id: number | null
  channel_id: number | null
  level: string
  stage: string | null
  message: string
  created_at: string
}

export type Setting = {
  id: number
  key: string
  value: string | null
  updated_at: string
}

export const VIDEO_STATUSES = [
  "draft",
  "queued",
  "script",
  "tts",
  "stock",
  "rendering",
  "thumbnail",
  "uploading",
  "published",
  "failed",
] as const

export const PROMPT_CATEGORIES = ["Historia", "Biznes", "AI", "Finanse", "Zdrowie", "Motywacja"] as const

export const VISIBILITIES = ["private", "unlisted", "public"] as const

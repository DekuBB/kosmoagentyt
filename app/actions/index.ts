"use server"

import { query, queryOne } from "@/lib/db"
import { encryptSecret } from "@/lib/crypto"
import { revalidatePath } from "next/cache"

async function log(message: string, opts: { level?: string; stage?: string; videoId?: number; channelId?: number } = {}) {
  await query(
    "INSERT INTO logs (message, level, stage, video_id, channel_id) VALUES ($1,$2,$3,$4,$5)",
    [message, opts.level ?? "info", opts.stage ?? null, opts.videoId ?? null, opts.channelId ?? null],
  )
}

/* ---------------- Channels ---------------- */

export async function createChannel(form: FormData) {
  const name = String(form.get("name") || "").trim()
  if (!name) return { error: "Nazwa jest wymagana" }
  await query(
    `INSERT INTO channels (name, description, language, niche, youtube_channel_id, default_status, active)
     VALUES ($1,$2,$3,$4,$5,$6,$7)`,
    [
      name,
      String(form.get("description") || ""),
      String(form.get("language") || "pl"),
      String(form.get("niche") || ""),
      String(form.get("youtube_channel_id") || ""),
      String(form.get("default_status") || "private"),
      form.get("active") === "on" || form.get("active") === "true",
    ],
  )
  await log(`Utworzono kanał: ${name}`, { stage: "channel" })
  revalidatePath("/channels")
  revalidatePath("/")
}

export async function toggleChannelActive(id: number, active: boolean) {
  await query("UPDATE channels SET active = $1 WHERE id = $2", [active, id])
  revalidatePath("/channels")
}

export async function deleteChannel(id: number) {
  await query("DELETE FROM channels WHERE id = $1", [id])
  revalidatePath("/channels")
  revalidatePath("/")
}

/* ---------------- Videos ---------------- */

export async function createVideo(form: FormData) {
  const title = String(form.get("title") || "").trim()
  const topic = String(form.get("topic") || "").trim()
  if (!title && !topic) return { error: "Podaj tytuł lub temat" }
  const row = await queryOne<{ id: number }>(
    `INSERT INTO videos (channel_id, title, topic, description, tags, language, duration, style, visibility, status, progress)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'queued',0) RETURNING id`,
    [
      form.get("channel_id") ? Number(form.get("channel_id")) : null,
      title || topic,
      topic,
      String(form.get("description") || ""),
      String(form.get("tags") || ""),
      String(form.get("language") || "pl"),
      form.get("duration") ? Number(form.get("duration")) : 600,
      String(form.get("style") || "dokumentalny"),
      String(form.get("visibility") || "private"),
    ],
  )
  await log(`Film dodany do kolejki: ${title || topic}`, { stage: "queue", videoId: row?.id })
  revalidatePath("/videos")
  revalidatePath("/")
}

export async function updateVideoStatus(id: number, status: string, progress?: number) {
  await query("UPDATE videos SET status = $1, progress = COALESCE($2, progress) WHERE id = $3", [
    status,
    progress ?? null,
    id,
  ])
  await log(`Zmieniono status filmu #${id} na: ${status}`, { stage: "status", videoId: id })
  revalidatePath("/videos")
  revalidatePath("/")
}

export async function deleteVideo(id: number) {
  await query("DELETE FROM videos WHERE id = $1", [id])
  revalidatePath("/videos")
  revalidatePath("/")
}

/* ---------------- Schedules ---------------- */

export async function createSchedule(form: FormData) {
  const name = String(form.get("name") || "").trim()
  if (!name) return { error: "Nazwa harmonogramu jest wymagana" }
  await query(
    `INSERT INTO schedules (channel_id, name, cron, timezone, prompt_template_id, topic, visibility, enabled)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
    [
      form.get("channel_id") ? Number(form.get("channel_id")) : null,
      name,
      String(form.get("cron") || "0 16 */2 * *"),
      String(form.get("timezone") || "Europe/Warsaw"),
      form.get("prompt_template_id") ? Number(form.get("prompt_template_id")) : null,
      String(form.get("topic") || ""),
      String(form.get("visibility") || "private"),
      form.get("enabled") !== "false",
    ],
  )
  await log(`Utworzono harmonogram: ${name}`, { stage: "schedule" })
  revalidatePath("/schedule")
}

export async function toggleSchedule(id: number, enabled: boolean) {
  await query("UPDATE schedules SET enabled = $1 WHERE id = $2", [enabled, id])
  revalidatePath("/schedule")
}

export async function deleteSchedule(id: number) {
  await query("DELETE FROM schedules WHERE id = $1", [id])
  revalidatePath("/schedule")
}

/* ---------------- Prompt Templates ---------------- */

export async function createPromptTemplate(form: FormData) {
  const name = String(form.get("name") || "").trim()
  const content = String(form.get("content") || "").trim()
  if (!name || !content) return { error: "Nazwa i treść są wymagane" }
  await query(
    "INSERT INTO prompt_templates (name, category, content, variables) VALUES ($1,$2,$3,$4)",
    [name, String(form.get("category") || "Historia"), content, "topic,language,duration,style"],
  )
  revalidatePath("/prompts")
}

export async function updatePromptTemplate(id: number, form: FormData) {
  await query("UPDATE prompt_templates SET name = $1, category = $2, content = $3 WHERE id = $4", [
    String(form.get("name") || ""),
    String(form.get("category") || "Historia"),
    String(form.get("content") || ""),
    id,
  ])
  revalidatePath("/prompts")
}

export async function deletePromptTemplate(id: number) {
  await query("DELETE FROM prompt_templates WHERE id = $1", [id])
  revalidatePath("/prompts")
}

/* ---------------- API Keys ---------------- */

export async function saveApiKey(form: FormData) {
  const provider = String(form.get("provider") || "").trim()
  const label = String(form.get("label") || "").trim()
  const value = String(form.get("value") || "").trim()
  if (!provider || !value) return { error: "Provider i wartość są wymagane" }
  const encrypted = encryptSecret(value)
  const lastFour = value.slice(-4)
  const existing = await queryOne<{ id: number }>("SELECT id FROM api_keys WHERE provider = $1 AND label = $2", [
    provider,
    label,
  ])
  if (existing) {
    await query("UPDATE api_keys SET value_encrypted = $1, last_four = $2, updated_at = now() WHERE id = $3", [
      encrypted,
      lastFour,
      existing.id,
    ])
  } else {
    await query("INSERT INTO api_keys (provider, label, value_encrypted, last_four) VALUES ($1,$2,$3,$4)", [
      provider,
      label || provider,
      encrypted,
      lastFour,
    ])
  }
  await log(`Zaktualizowano klucz API: ${provider}`, { stage: "settings" })
  revalidatePath("/api-keys")
}

export async function deleteApiKey(id: number) {
  await query("DELETE FROM api_keys WHERE id = $1", [id])
  revalidatePath("/api-keys")
}

/* ---------------- Settings ---------------- */

export async function saveSetting(key: string, value: string) {
  await query(
    `INSERT INTO settings (key, value, updated_at) VALUES ($1,$2,now())
     ON CONFLICT (key) DO UPDATE SET value = $2, updated_at = now()`,
    [key, value],
  )
  revalidatePath("/settings")
}

/* ---------------- Logs ---------------- */

export async function clearLogs() {
  await query("DELETE FROM logs")
  revalidatePath("/logs")
}

/* ---------------- Pipeline trigger (simulated) ---------------- */

export async function runPipeline(videoId: number) {
  const stages: Array<{ stage: string; message: string; progress: number }> = [
    { stage: "script", message: "Generowanie scenariusza (Gemini)", progress: 15 },
    { stage: "tts", message: "Synteza mowy (Edge TTS)", progress: 35 },
    { stage: "stock", message: "Pobieranie materiałów Pexels", progress: 55 },
    { stage: "render", message: "Renderowanie MoviePy + FFmpeg", progress: 80 },
    { stage: "thumbnail", message: "Generowanie miniaturki AI", progress: 90 },
    { stage: "upload", message: "Upload YouTube", progress: 100 },
  ]
  for (const s of stages) {
    await query("INSERT INTO logs (message, level, stage, video_id) VALUES ($1,'info',$2,$3)", [
      s.message,
      s.stage,
      videoId,
    ])
  }
  await query("UPDATE videos SET status = 'published', progress = 100, published_at = now() WHERE id = $1", [videoId])
  await query("INSERT INTO logs (message, level, stage, video_id) VALUES ($1,'success','publish',$2)", [
    "Sukces - film opublikowany",
    videoId,
  ])
  revalidatePath("/videos")
  revalidatePath("/logs")
  revalidatePath("/")
}

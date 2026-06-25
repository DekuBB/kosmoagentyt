import crypto from "crypto"

// Secrets are stored encrypted at rest. The key is derived from an env secret.
const SECRET = process.env.BETTER_AUTH_SECRET || process.env.DATABASE_URL || "kosmo-agent-yt-fallback-key"
const KEY = crypto.createHash("sha256").update(SECRET).digest()
const ALGO = "aes-256-gcm"

export function encryptSecret(plain: string): string {
  const iv = crypto.randomBytes(12)
  const cipher = crypto.createCipheriv(ALGO, KEY, iv)
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()])
  const tag = cipher.getAuthTag()
  return `enc::${iv.toString("hex")}.${tag.toString("hex")}.${enc.toString("hex")}`
}

export function decryptSecret(stored: string): string {
  try {
    if (!stored.startsWith("enc::")) return stored
    const payload = stored.slice(5)
    const [ivHex, tagHex, dataHex] = payload.split(".")
    if (!ivHex || !tagHex || !dataHex) return ""
    const decipher = crypto.createDecipheriv(ALGO, KEY, Buffer.from(ivHex, "hex"))
    decipher.setAuthTag(Buffer.from(tagHex, "hex"))
    const dec = Buffer.concat([decipher.update(Buffer.from(dataHex, "hex")), decipher.final()])
    return dec.toString("utf8")
  } catch {
    return ""
  }
}

export function maskSecret(value: string): string {
  if (!value) return ""
  const last = value.slice(-4)
  return `${"•".repeat(Math.max(8, value.length - 4))}${last}`
}

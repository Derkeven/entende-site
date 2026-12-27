const encoder = new TextEncoder()

function toBase64Url(bytes: Uint8Array): string {
  let binary = ""
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/=/g, "").replace(/\\+/g, "-").replace(/\\//g, "_")
}

function fromBase64Url(value: string): Uint8Array {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/")
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4)
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0))
}

async function importHmac(secret: string, usage: KeyUsage[]): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, usage)
}

export async function signSession(payload: Record<string, unknown>, secret: string): Promise<string> {
  const header = toBase64Url(encoder.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })))
  const body = toBase64Url(encoder.encode(JSON.stringify(payload)))
  const data = encoder.encode(header + "." + body)
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", await importHmac(secret, ["sign"]), data))
  return header + "." + body + "." + toBase64Url(signature)
}

export async function verifySession(token: string, secret: string): Promise<Record<string, unknown> | null> {
  try {
    const parts = token.split(".")
    if (parts.length !== 3) return null
    const header = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[0]))) as { alg?: string }
    if (header.alg !== "HS256") return null
    const valid = await crypto.subtle.verify("HMAC", await importHmac(secret, ["verify"]), fromBase64Url(parts[2]), encoder.encode(parts[0] + "." + parts[1]))
    if (!valid) return null
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[1]))) as Record<string, unknown>
    if (typeof payload.exp !== "number" || payload.exp <= Math.floor(Date.now() / 1000)) return null
    return payload
  } catch {
    return null
  }
}

export function readCookie(header: string | null, name: string): string | null {
  if (!header) return null
  const part = header.split(";").map((item) => item.trim()).find((item) => item.startsWith(name + "="))
  return part ? decodeURIComponent(part.slice(name.length + 1)) : null
}

export function cookieOptions(secure: boolean): string {
  return "Path=/; HttpOnly; SameSite=Lax; Max-Age=604800" + (secure ? "; Secure" : "")
}

import { defineHandler } from "nitro"

const FALA_URL = process.env.FALA_SSO_URL || "https://fala-me-facam.vercel.app"

export default defineHandler((event) => {
  const requestUrl = new URL(event.req.url)
  const state = crypto.randomUUID()
  const secure = requestUrl.protocol === "https:"
  const callback = new URL("/api/sso/authorize", FALA_URL)
  callback.searchParams.set("state", state)
  const cookie = "mfe_sso_state=" + state + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=300" + (secure ? "; Secure" : "")
  return new Response(null, { status: 302, headers: { Location: callback.toString(), "Set-Cookie": cookie, "Cache-Control": "no-store" } })
})

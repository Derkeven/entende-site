import { defineHandler } from "nitro"

export default defineHandler((event) => {
  const secure = new URL(event.req.url).protocol === "https:"
  const cookie = "mfe_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" + (secure ? "; Secure" : "")
  return new Response(null, { status: 204, headers: { "Set-Cookie": cookie, "Cache-Control": "no-store" } })
})

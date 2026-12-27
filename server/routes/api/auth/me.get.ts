import { defineHandler } from "nitro"
import { readCookie, verifySession } from "../../../../utils/shared-account"

const MAIN_URL = process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://me-faca-entender.vercel.app"

export default defineHandler(async (event) => {
  const secret = process.env.FALA_SSO_SECRET
  const token = readCookie(event.req.headers.get("cookie"), "mfe_session")
  if (!secret || !token) return Response.json({ user: null }, { headers: { "Cache-Control": "no-store" } })
  const claims = await verifySession(token, secret)
  if (!claims || claims.iss !== MAIN_URL || claims.aud !== MAIN_URL || typeof claims.sub !== "string") {
    return Response.json({ user: null }, { headers: { "Cache-Control": "no-store" } })
  }
  return Response.json({
    user: {
      id: claims.sub,
      email: claims.email ?? null,
      name: claims.name ?? null,
      username: claims.username ?? null,
      avatarUrl: claims.avatarUrl ?? null,
    },
  }, { headers: { "Cache-Control": "no-store" } })
})

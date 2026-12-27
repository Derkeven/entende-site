import { defineHandler } from "nitro"
import { cookieOptions, readCookie, signSession, verifySession } from "../../../utils/shared-account"

const MAIN_URL = process.env.NEXT_PUBLIC_MAIN_SITE_URL || "https://me-faca-entender.vercel.app"

export default defineHandler(async (event) => {
  const url = new URL(event.req.url)
  const ticket = url.searchParams.get("ticket")
  const stateCookie = readCookie(event.req.headers.get("cookie"), "mfe_sso_state")
  const secret = process.env.FALA_SSO_SECRET
  const fail = () => new Response(null, { status: 302, headers: { Location: MAIN_URL + "/?conta=erro", "Cache-Control": "no-store", "Referrer-Policy": "no-referrer", "Set-Cookie": "mfe_sso_state=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0; Secure" } })

  if (!ticket || !stateCookie || !secret) return fail()
  const claims = await verifySession(ticket, secret)
  if (!claims || claims.iss !== "https://fala-me-facam.vercel.app" || claims.aud !== "me-faca-entender" || claims.state !== stateCookie || typeof claims.sub !== "string") return fail()

  const now = Math.floor(Date.now() / 1000)
  const session = await signSession({
    iss: MAIN_URL,
    aud: MAIN_URL,
    sub: claims.sub,
    email: typeof claims.email === "string" ? claims.email : null,
    name: typeof claims.name === "string" ? claims.name : null,
    username: typeof claims.username === "string" ? claims.username : null,
    avatarUrl: typeof claims.avatarUrl === "string" ? claims.avatarUrl : null,
    iat: now,
    exp: now + 60 * 60 * 24 * 7,
  }, secret)

  const secure = url.protocol === "https:"
  const sessionCookie = "mfe_session=" + session + "; " + cookieOptions(secure)
  const clearState = "mfe_sso_state=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" + (secure ? "; Secure" : "")
  const responseHeaders = new Headers({
      Location: MAIN_URL + "/",
      "Set-Cookie": sessionCookie,
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
  })
  responseHeaders.append("Set-Cookie", clearState)
  return new Response(null, { status: 302, headers: responseHeaders })
})

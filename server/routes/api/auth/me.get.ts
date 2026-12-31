import { defineHandler } from "nitro";
import { getCookie, setCookie } from "h3";

const FALA_URL = "https://fala-me-facam.vercel.app";

export default defineHandler(async (event) => {
  const sessionToken = getCookie(event, "mfe_session");
  if (!sessionToken) return { authenticated: false, user: null };

  try {
    const verification = await fetch(`${FALA_URL}/api/sso/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionToken }),
      cache: "no-store",
    });
    const data = await verification.json() as { valid?: boolean; user?: { id: string; email: string | null; name: string | null; username: string | null; avatarUrl: string | null } };
    if (!verification.ok || !data.valid || !data.user) throw new Error("Invalid session");
    return { authenticated: true, user: data.user };
  } catch {
    setCookie(event, "mfe_session", "", { httpOnly: true, secure: true, sameSite: "lax", maxAge: 0, path: "/" });
    return { authenticated: false, user: null };
  }
});

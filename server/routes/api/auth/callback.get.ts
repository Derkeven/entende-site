import { defineHandler } from "nitro";
import { getCookie, getQuery, sendRedirect, setCookie } from "h3";

const FALA_URL = "https://fala-me-facam.vercel.app";

export default defineHandler(async (event) => {
  const query = getQuery(event);
  const ticket = typeof query.ticket === "string" ? query.ticket : "";
  const expectedState = getCookie(event, "mfe_sso_state") || "";

  if (!ticket || !expectedState) {
    setCookie(event, "mfe_sso_state", "", { httpOnly: true, secure: true, sameSite: "lax", maxAge: 0, path: "/" });
    return sendRedirect(event, "/?sso=invalid", 302);
  }

  try {
    const verification = await fetch(`${FALA_URL}/api/sso/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ticket, expectedState }),
      cache: "no-store",
    });
    const data = await verification.json() as { sessionToken?: string; valid?: boolean };
    if (!verification.ok || !data.valid || !data.sessionToken) throw new Error("Invalid SSO ticket");

    setCookie(event, "mfe_session", data.sessionToken, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    setCookie(event, "mfe_sso_state", "", { httpOnly: true, secure: true, sameSite: "lax", maxAge: 0, path: "/" });
    return sendRedirect(event, "/?sso=success", 302);
  } catch {
    setCookie(event, "mfe_sso_state", "", { httpOnly: true, secure: true, sameSite: "lax", maxAge: 0, path: "/" });
    return sendRedirect(event, "/?sso=error", 302);
  }
});

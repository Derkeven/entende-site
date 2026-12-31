import { defineHandler } from "nitro";
import { sendRedirect, setCookie } from "h3";
import { randomUUID } from "node:crypto";

const FALA_URL = "https://fala-me-facam.vercel.app";

export default defineHandler((event) => {
  const state = randomUUID();
  setCookie(event, "mfe_sso_state", state, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 300,
    path: "/",
  });
  return sendRedirect(event, `${FALA_URL}/api/sso/authorize?state=${encodeURIComponent(state)}`, 302);
});

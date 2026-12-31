import { defineHandler } from "nitro";
import { setCookie } from "h3";

export default defineHandler((event) => {
  setCookie(event, "mfe_session", "", { httpOnly: true, secure: true, sameSite: "lax", maxAge: 0, path: "/" });
  return { success: true };
});

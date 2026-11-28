// Cloudflare Worker entry for the Project Coordinator Dashboard.
// /api/* goes to the data handler (D1 database + R2 files). Everything else is the web page in cloudflare/public.
import { onRequest } from "./api.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      return onRequest({ request, env, waitUntil: p => ctx.waitUntil(p) });
    }
    return env.ASSETS.fetch(request);
  }
};

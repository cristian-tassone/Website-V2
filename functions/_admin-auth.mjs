const project = "https://hnptejriekmgbezvnlmn.supabase.co";
const key = "sb_publishable_KqFpGfCrkpS2nUp6qMzS2w_O9shK7-v";
const cookie = "__Host-ct-admin";
const privateHeaders = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };
const sessionCookie = (value, age) => `${cookie}=${value}; Path=/; Max-Age=${age}; Secure; HttpOnly; SameSite=Strict`;
const reply = (status, message, headers = {}) =>
  new Response(message, { status, headers: { ...privateHeaders, ...headers } });

export const isAdminPath = path => /^\/(?:admin(?:\.html)?|project-creator(?:\.html)?|asset-uploader(?:\.html)?|PROJECT-PAGE-TEMPLATE(?:\.html)?|PROJECTS\.json|js\/(?:admin|project-creator|asset-uploader)\.js|css\/(?:admin|project-workbench|asset-uploader)\.css)\/?$/i.test(path) ||
  /^\/api\/(?:admin-session|admin-password|assets(?:-progress)?)\/?$/i.test(path);

export async function guardAdmin(request, env, path, { local = false } = {}) {
  const url = new URL(request.url);
  const route = path.toLowerCase().replace(/\/$/, "");
  const sessionRoute = route === "/api/admin-session";
  const passwordRoute = route === "/api/admin-password";
  const email = env.ADMIN_EMAIL?.trim();
  const userId = env.ADMIN_USER_ID?.trim();
  const configured = email && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(userId || "");
  const isAdmin = user => configured && user?.id === userId &&
    user.email?.toLowerCase() === email.toLowerCase() && !!user.email_confirmed_at;
  const sameOrigin = request.headers.get("Origin") === url.origin;
  const auth = (endpoint, options = {}) => fetch(project + "/auth/v1/" + endpoint, {
    ...options, redirect: "error", signal: AbortSignal.timeout(8000),
    headers: { apikey: key, ...options.headers },
  });
  if (sessionRoute || passwordRoute) {
    if (request.method !== "POST" && !(sessionRoute && request.method === "DELETE")) return reply(405, "Method not allowed");
    if (!sameOrigin) return reply(403, "Forbidden");
    if (request.method === "DELETE") return reply(204, null, { "Set-Cookie": sessionCookie("", 0) });
    if (!configured) return reply(503, "Admin sign-in is not configured.");
    if (request.headers.get("Content-Type") !== "application/json") return reply(415, "Expected JSON.");
    try {
      const reader = request.body?.getReader();
      if (!reader) return reply(400, "Password required.");
      const decoder = new TextDecoder();
      let body = "", size = 0;
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > 4096) { void reader.cancel(); return reply(413, "Request too large."); }
        body += decoder.decode(value, { stream: true });
      }
      let password;
      try { ({ password } = JSON.parse(body + decoder.decode())); } catch { return reply(400, "Invalid request."); }
      if (typeof password !== "string" || !password || password.length > 1024) return reply(400, "Password required.");
      if (passwordRoute) {
        if (password.length < 12) return reply(400, "Use at least 12 characters.");
        const authorization = request.headers.get("Authorization");
        if (!/^Bearer [\w.-]+$/.test(authorization || "")) return reply(401, "Invalid or expired link.");
        const headers = { Authorization: authorization };
        const verified = await auth("user", { headers });
        if (!verified.ok || !isAdmin(await verified.json())) return reply(401, "Invalid or expired link.");
        const updated = await auth("user", { method: "PUT", headers: { ...headers, "Content-Type": "application/json" },
          body: JSON.stringify({ password }) });
        if (updated.ok) return reply(204, null);
        if (updated.status === 429) return reply(429, "Too many attempts. Try again later.");
        if (updated.status >= 500) return reply(503, "Password setup is temporarily unavailable.");
        return reply(400, "Supabase rejected the password or session. Try a stronger password or request a fresh link.");
      }
      const result = await auth("token?grant_type=password", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (result.status === 429) return reply(429, "Too many attempts. Try again later.");
      if (result.status >= 500) return reply(503, "Sign-in is temporarily unavailable.");
      if (!result.ok) return reply(401, "Could not sign in.");
      const data = await result.json();
      if (!isAdmin(data.user) || !/^[\w.-]+$/.test(data.access_token || "") ||
          !Number.isFinite(data.expires_in) || data.expires_in < 1) return reply(401, "Could not sign in.");
      return reply(204, null, { "Set-Cookie": sessionCookie(data.access_token, Math.min(3600, Math.floor(data.expires_in))) });
    } catch { return reply(503, "Sign-in is temporarily unavailable."); }
  }
  if (!["GET", "HEAD"].includes(request.method) && !sameOrigin) return reply(403, "Forbidden");
  const token = request.headers.get("Cookie")?.match(/(?:^|;\s*)__Host-ct-admin=([\w.-]+)(?:;|$)/)?.[1];
  if (!configured || !token) return reply(401, "Sign in from the portfolio homepage.");
  try {
    const result = await auth("user", { headers: { Authorization: `Bearer ${token}` } });
    if (result.status === 429 || result.status >= 500) return reply(503, "Admin access is temporarily unavailable.");
    if (!result.ok || !isAdmin(await result.json())) return reply(401, "Sign in from the portfolio homepage.");
  } catch { return reply(503, "Admin access is temporarily unavailable."); }
  if (!local && route.startsWith("/api/assets")) return reply(501, "Saving files requires the local Tinker asset server.");
  return null;
}

export { privateHeaders };

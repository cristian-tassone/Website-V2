import { guardAdmin, isAdminPath, privateHeaders } from "./_admin-auth.mjs";

export async function onRequest({ request, env, next }) {
  let path;
  try { path = decodeURIComponent(new URL(request.url).pathname); }
  catch { return new Response("Invalid path", { status: 400 }); }
  if (!isAdminPath(path)) return next();
  const denied = await guardAdmin(request, env, path);
  if (denied) return denied;
  const response = await next();
  const secured = new Response(response.body, response);
  for (const [name, value] of Object.entries(privateHeaders)) secured.headers.set(name, value);
  return secured;
}

// 공부 기록 저장 서버: 읽기는 공개, 저장은 비밀값(ADMIN_KEY)이 있어야 합니다.
const MAX_BYTES = 500_000;
const KEEP_VERSIONS = 50;

const isText = (value) => typeof value === "string";
const optionalText = (value) => value === undefined || isText(value);
const listOf = (value, check) =>
  Array.isArray(value) && value.length <= 200 && value.every((item) => item && typeof item === "object" && check(item));
const textFields = (item, keys) => item && typeof item === "object" && keys.every((key) => isText(item[key]));
const isRecord = (item) => ["name", "timing", "note"].every((key) => optionalText(item[key]));

function isValidContent(content) {
  return Boolean(content) && typeof content === "object" &&
    textFields(content.hero, ["eyebrow", "title", "intro"]) &&
    ["guidelines", "subjects", "timeline"].every((key) => textFields(content.headings?.[key], ["title", "description"])) &&
    listOf(content.guidelines, (item) => textFields(item, ["title", "note"])) &&
    listOf(content.subjects, (item) => isText(item.id) && /^[a-z0-9-]{1,40}$/.test(item.id) && isText(item.title) &&
      ["books", "academy", "lectures", "references", "tips"].every((key) => listOf(item[key], isRecord))) &&
    listOf(content.periods, (item) => textFields(item, ["months", "title", "goal", "routine", "review"]));
}

async function isAdmin(request, env) {
  const given = (request.headers.get("Authorization") || "").replace(/^Bearer /, "");
  if (!env.ADMIN_KEY || !given) return false;
  const hash = (text) => crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  const [a, b] = await Promise.all([hash(given), hash(env.ADMIN_KEY)]);
  return crypto.subtle.timingSafeEqual(a, b);
}

const latest = (env) => env.DB.prepare("SELECT id, content, saved_at FROM versions ORDER BY id DESC LIMIT 1").first();

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Vary": "Origin",
    };
    if (env.ALLOWED_ORIGIN.split(",").includes(origin)) headers["Access-Control-Allow-Origin"] = origin;
    const reply = (status, body) => new Response(JSON.stringify(body), { status, headers });
    const { pathname } = new URL(request.url);

    try {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            ...headers,
            "Access-Control-Allow-Methods": "GET, PUT",
            "Access-Control-Allow-Headers": "Authorization, Content-Type",
            "Access-Control-Max-Age": "86400",
          },
        });
      }

      if (pathname === "/content" && request.method === "GET") {
        const row = await latest(env);
        return reply(200, { version: row?.id ?? 0, savedAt: row?.saved_at ?? null, content: row ? JSON.parse(row.content) : null });
      }

      if (pathname === "/access" && request.method === "GET") {
        return (await isAdmin(request, env)) ? reply(200, { ok: true }) : reply(401, { error: "unauthorized" });
      }

      if (pathname === "/content" && request.method === "PUT") {
        if (!(await isAdmin(request, env))) return reply(401, { error: "unauthorized" });
        const text = await request.text();
        if (new TextEncoder().encode(text).length > MAX_BYTES) return reply(413, { error: "too_large" });
        let body;
        try { body = JSON.parse(text); } catch { return reply(400, { error: "invalid" }); }
        if (!Number.isInteger(body?.baseVersion) || !isValidContent(body.content)) return reply(400, { error: "invalid" });

        // 다른 창에서 먼저 저장한 내용이 있으면 덮어쓰지 않습니다.
        const saved = await env.DB.prepare(
          "INSERT INTO versions (content) SELECT ?1 WHERE (SELECT COALESCE(MAX(id), 0) FROM versions) = ?2 RETURNING id, saved_at",
        ).bind(JSON.stringify(body.content), body.baseVersion).first();
        if (!saved) return reply(409, { error: "conflict" });
        await env.DB.prepare("DELETE FROM versions WHERE id <= ?1").bind(saved.id - KEEP_VERSIONS).run();
        return reply(200, { version: saved.id, savedAt: saved.saved_at });
      }

      return reply(404, { error: "not_found" });
    } catch (error) {
      console.error(error);
      return reply(500, { error: "server_error" });
    }
  },
};

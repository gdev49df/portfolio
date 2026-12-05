// Cloudflare Worker для постов в комьюнити gDev.
// Нужна привязка базы D1 с именем DB. Таблицы создаются сами.
// Необязательно: переменная ADMIN_LOGIN (этот пользователь может удалять любые посты).
// Сначала зарегистрируйте этот логин на сайте, потом добавляйте переменную.
const ORIGINS = ["https://gdev.uk", "https://site.gdev.uk"];
const SESSION_MS = 30 * 24 * 3600 * 1000;
const ITER = 100000;

const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, login TEXT NOT NULL UNIQUE, salt TEXT NOT NULL, hash TEXT NOT NULL, created INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS posts (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, parent INTEGER, text TEXT NOT NULL, created INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS likes (post_id INTEGER NOT NULL, user_id INTEGER NOT NULL, PRIMARY KEY (post_id, user_id))",
  "CREATE TABLE IF NOT EXISTS hits (k TEXT NOT NULL, t INTEGER NOT NULL)",
  "CREATE INDEX IF NOT EXISTS posts_parent ON posts (parent, id)",
  "CREATE INDEX IF NOT EXISTS hits_k ON hits (k, t)",
];
let ready = false;

class Fail extends Error {
  constructor(status, code) { super(code); this.status = status; this.code = code; }
}

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const random = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async (s) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
async function derive(password, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: ITER }, key, 256));
}

async function limit(db, key, max, ms) {
  const now = Date.now();
  await db.prepare("DELETE FROM hits WHERE t < ?").bind(now - 3600000).run();
  const row = await db.prepare("SELECT COUNT(*) AS n FROM hits WHERE k = ? AND t > ?").bind(key, now - ms).first();
  if (row.n >= max) throw new Fail(429, "slow");
  await db.prepare("INSERT INTO hits (k, t) VALUES (?, ?)").bind(key, now).run();
}

async function session(db, userId) {
  const token = random(32);
  await db.prepare("DELETE FROM sessions WHERE expires < ?").bind(Date.now()).run();
  await db.prepare("INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)").bind(await sha(token), userId, Date.now() + SESSION_MS).run();
  return token;
}

async function body(request) {
  const raw = await request.text();
  if (raw.length > 4000) throw new Fail(413, "big");
  try { const d = JSON.parse(raw); if (d && typeof d === "object") return d; } catch {}
  throw new Fail(400, "bad");
}

const LIST = `SELECT p.id, p.user_id, p.text, p.created, u.login,
  (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes,
  (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id AND l.user_id = ?) AS liked,
  (SELECT COUNT(*) FROM posts r WHERE r.parent = p.id) AS replies
  FROM posts p JOIN users u ON u.id = p.user_id`;

async function route(request, env) {
  const db = env.DB;
  if (!ready) { await db.batch(SCHEMA.map((q) => db.prepare(q))); ready = true; }
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;
  const ip = await sha("ip:" + (request.headers.get("cf-connecting-ip") || ""));

  const token = (request.headers.get("authorization") || "").replace(/^Bearer /, "");
  const me = token
    ? await db.prepare("SELECT u.id, u.login FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ? AND s.expires > ?").bind(await sha(token), Date.now()).first()
    : null;
  const need = () => { if (!me) throw new Fail(401, "auth"); return me; };
  const admin = !!(me && env.ADMIN_LOGIN && me.login === env.ADMIN_LOGIN.toLowerCase());
  const view = (r) => ({ id: r.id, login: r.login, text: r.text, created: r.created, likes: r.likes, liked: !!r.liked, replies: r.replies, canDelete: !!me && (r.user_id === me.id || admin) });

  if (method === "POST" && (path === "/register" || path === "/login")) {
    const d = await body(request);
    const login = String(d.login || "").trim().toLowerCase();
    const password = String(d.password || "");
    if (!/^[a-z0-9_]{3,20}$/.test(login)) throw new Fail(400, "login_format");
    if (password.length < 8 || password.length > 72) throw new Fail(400, "password_format");
    let id;
    if (path === "/register") {
      await limit(db, "reg:" + ip, 3, 3600000);
      if (await db.prepare("SELECT id FROM users WHERE login = ?").bind(login).first()) throw new Fail(409, "taken");
      const salt = random(16);
      const res = await db.prepare("INSERT INTO users (login, salt, hash, created) VALUES (?, ?, ?, ?) ON CONFLICT (login) DO NOTHING")
        .bind(login, salt, await derive(password, salt), Date.now()).run();
      if (!res.meta.changes) throw new Fail(409, "taken");
      id = res.meta.last_row_id;
    } else {
      await limit(db, "login:" + ip, 10, 900000);
      await limit(db, "user:" + login, 20, 900000);
      const u = await db.prepare("SELECT id, salt, hash FROM users WHERE login = ?").bind(login).first();
      if (!u || (await derive(password, u.salt)) !== u.hash) throw new Fail(401, "wrong");
      id = u.id;
    }
    return { token: await session(db, id), user: { login } };
  }

  if (method === "POST" && path === "/logout") {
    if (token) await db.prepare("DELETE FROM sessions WHERE token = ?").bind(await sha(token)).run();
    return { ok: true };
  }

  if (method === "DELETE" && path === "/me") {
    const { id } = need();
    const own = "SELECT id FROM posts WHERE user_id = ?1 OR parent IN (SELECT id FROM posts WHERE user_id = ?1)";
    await db.batch([
      db.prepare(`DELETE FROM likes WHERE user_id = ?1 OR post_id IN (${own})`).bind(id),
      db.prepare(`DELETE FROM posts WHERE id IN (${own})`).bind(id),
      db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id),
      db.prepare("DELETE FROM users WHERE id = ?").bind(id),
    ]);
    return { ok: true };
  }

  if (method === "GET" && path === "/posts") {
    const before = Number(url.searchParams.get("before")) || Number.MAX_SAFE_INTEGER;
    const { results } = await db.prepare(`${LIST} WHERE p.parent IS NULL AND p.id < ? ORDER BY p.id DESC LIMIT 21`).bind(me ? me.id : 0, before).all();
    return { posts: results.slice(0, 20).map(view), more: results.length > 20 };
  }

  if (method === "POST" && path === "/posts") {
    const user = need();
    const d = await body(request);
    const text = String(d.text || "").trim().slice(0, 500);
    if (!text) throw new Fail(400, "empty");
    let parent = null;
    if (d.parent != null) {
      const p = await db.prepare("SELECT id FROM posts WHERE id = ? AND parent IS NULL").bind(Number(d.parent)).first();
      if (!p) throw new Fail(404, "missing");
      parent = p.id;
    }
    await limit(db, "post:" + user.id, 5, 60000);
    const created = Date.now();
    const res = await db.prepare("INSERT INTO posts (user_id, parent, text, created) VALUES (?, ?, ?, ?)").bind(user.id, parent, text, created).run();
    return { post: view({ id: res.meta.last_row_id, user_id: user.id, login: user.login, text, created, likes: 0, liked: 0, replies: 0 }) };
  }

  const m = path.match(/^\/posts\/(\d+)(\/replies|\/like)?$/);
  if (m) {
    const id = Number(m[1]);
    if (method === "GET" && m[2] === "/replies") {
      const { results } = await db.prepare(`${LIST} WHERE p.parent = ? ORDER BY p.id LIMIT 200`).bind(me ? me.id : 0, id).all();
      return { posts: results.map(view) };
    }
    const post = await db.prepare("SELECT id, user_id FROM posts WHERE id = ?").bind(id).first();
    if (!post) throw new Fail(404, "missing");
    if (method === "POST" && m[2] === "/like") {
      const user = need();
      await limit(db, "like:" + user.id, 60, 60000);
      const off = await db.prepare("DELETE FROM likes WHERE post_id = ? AND user_id = ?").bind(id, user.id).run();
      if (!off.meta.changes) await db.prepare("INSERT OR IGNORE INTO likes (post_id, user_id) VALUES (?, ?)").bind(id, user.id).run();
      const row = await db.prepare("SELECT COUNT(*) AS n FROM likes WHERE post_id = ?").bind(id).first();
      return { liked: !off.meta.changes, likes: row.n };
    }
    if (method === "DELETE" && !m[2]) {
      const user = need();
      if (post.user_id !== user.id && !admin) throw new Fail(403, "forbidden");
      await db.batch([
        db.prepare("DELETE FROM likes WHERE post_id IN (SELECT id FROM posts WHERE id = ?1 OR parent = ?1)").bind(id),
        db.prepare("DELETE FROM posts WHERE id = ?1 OR parent = ?1").bind(id),
      ]);
      return { ok: true };
    }
  }
  throw new Fail(404, "missing");
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("origin") || "";
    const headers = {
      "access-control-allow-origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
      "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
      "access-control-allow-headers": "content-type, authorization",
      "cache-control": "no-store",
      "vary": "origin",
    };
    const json = (data, status = 200) => Response.json(data, { status, headers });
    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (!ORIGINS.includes(origin)) return json({ error: "forbidden" }, 403);
    try {
      return json(await route(request, env));
    } catch (e) {
      if (e instanceof Fail) return json({ error: e.code }, e.status);
      console.error(e);
      return json({ error: "server" }, 500);
    }
  },
};

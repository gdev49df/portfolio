// Cloudflare Worker для постов в комьюнити gDev.
// Нужна привязка базы D1 с именем DB. Таблицы создаются сами.
// Для фото и видео нужна ещё привязка KV с именем MEDIA (без неё посты только текстовые).
// Для админки мероприятий (страница /admin): секрет ADMIN_PASSWORD, пароль входа.
// Необязательно: переменная ADMIN_LOGIN (этот пользователь может удалять любые посты).
// Сначала зарегистрируйте этот логин на сайте, потом добавляйте переменную.
const ORIGINS = ["https://gdev.uk", "https://site.gdev.uk"];
const SESSION_MS = 30 * 24 * 3600 * 1000;
const ITER = 100000;
const MAX_FILES = 4;
const MAX_IMAGE = 8 * 1024 * 1024;
const MAX_VIDEO = 20 * 1024 * 1024;
const MAX_TOTAL = 25 * 1024 * 1024;
const MAX_STORE = 900 * 1024 * 1024; // бесплатный KV вмещает 1 ГБ

const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, login TEXT NOT NULL UNIQUE, salt TEXT NOT NULL, hash TEXT NOT NULL, created INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS posts (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, parent INTEGER, text TEXT NOT NULL, created INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS likes (post_id INTEGER NOT NULL, user_id INTEGER NOT NULL, PRIMARY KEY (post_id, user_id))",
  "CREATE TABLE IF NOT EXISTS hits (k TEXT NOT NULL, t INTEGER NOT NULL)",
  "CREATE INDEX IF NOT EXISTS posts_parent ON posts (parent, id)",
  "CREATE INDEX IF NOT EXISTS hits_k ON hits (k, t)",
  "CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, post_id INTEGER NOT NULL, type TEXT NOT NULL, size INTEGER NOT NULL)",
  "CREATE INDEX IF NOT EXISTS media_post ON media (post_id)",
  "CREATE TABLE IF NOT EXISTS profiles (user_id INTEGER PRIMARY KEY, name TEXT NOT NULL, bio TEXT NOT NULL, link TEXT NOT NULL, avatar TEXT, updated INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, time TEXT NOT NULL, place TEXT NOT NULL, title TEXT NOT NULL, url TEXT NOT NULL, created INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS saves (post_id INTEGER NOT NULL, user_id INTEGER NOT NULL, PRIMARY KEY (post_id, user_id))",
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

async function body(request, max = 4000) {
  const raw = await request.text();
  if (raw.length > max) throw new Fail(413, "big");
  try { const d = JSON.parse(raw); if (d && typeof d === "object") return d; } catch {}
  throw new Fail(400, "bad");
}

const LIST = `SELECT p.id, p.user_id, p.text, p.created, u.login,
  (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id) AS likes,
  (SELECT COUNT(*) FROM likes l WHERE l.post_id = p.id AND l.user_id = ?) AS liked,
  (SELECT COUNT(*) FROM posts r WHERE r.parent = p.id) AS replies,
  (SELECT COUNT(*) FROM saves s WHERE s.post_id = p.id AND s.user_id = ?) AS saved,
  (SELECT group_concat(m.id || ':' || m.type) FROM media m WHERE m.post_id = p.id) AS media,
  (SELECT pr.updated FROM profiles pr WHERE pr.user_id = p.user_id AND pr.avatar IS NOT NULL) AS av
  FROM posts p JOIN users u ON u.id = p.user_id`;

// тип файла определяем по содержимому, а не по тому, что прислал браузер
function sniff(b) {
  const text = (from, to) => String.fromCharCode(...b.subarray(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && text(1, 4) === "PNG") return "image/png";
  if (text(0, 4) === "GIF8") return "image/gif";
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return "image/webp";
  if (text(4, 8) === "ftyp") {
    const brand = text(8, 12);
    if (/^(hei|hev|mif|msf|avi)/.test(brand)) return null;
    return brand === "qt  " ? "video/quicktime" : "video/mp4";
  }
  if (b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return "video/webm";
  return null;
}

async function readFiles(list) {
  if (list.length > MAX_FILES) throw new Fail(400, "too_many");
  let total = 0;
  const out = [];
  for (const f of list) {
    if (typeof f === "string") throw new Fail(400, "bad");
    total += f.size;
    if (f.size > MAX_VIDEO || total > MAX_TOTAL) throw new Fail(413, "big");
    const data = await f.arrayBuffer();
    const type = sniff(new Uint8Array(data.slice(0, 16)));
    if (!type) throw new Fail(400, "type");
    if (type.startsWith("image/") && f.size > MAX_IMAGE) throw new Fail(413, "big");
    out.push({ id: random(16), type, data, size: f.size });
  }
  return out;
}

// удаляет файлы, лайки, избранное и сами посты, выбранные подзапросом
async function removePosts(env, where, arg) {
  const db = env.DB;
  const ids = `SELECT id FROM posts WHERE ${where}`;
  const { results } = await db.prepare(`SELECT id FROM media WHERE post_id IN (${ids})`).bind(arg).all();
  if (env.MEDIA) for (const m of results) await env.MEDIA.delete(m.id);
  await db.batch([
    db.prepare(`DELETE FROM media WHERE post_id IN (${ids})`).bind(arg),
    db.prepare(`DELETE FROM likes WHERE post_id IN (${ids})`).bind(arg),
    db.prepare(`DELETE FROM saves WHERE post_id IN (${ids})`).bind(arg),
    db.prepare(`DELETE FROM posts WHERE id IN (${ids})`).bind(arg),
  ]);
}

// отдаёт фото и видео; Range нужен, чтобы видео играло на iPhone
async function serveMedia(request, env, id) {
  const row = await env.DB.prepare("SELECT type, size FROM media WHERE id = ?").bind(id).first();
  const data = row && env.MEDIA ? await env.MEDIA.get(id, "arrayBuffer") : null;
  if (!data) return new Response("Not found", { status: 404 });
  const size = data.byteLength;
  const headers = {
    "content-type": row.type,
    "x-content-type-options": "nosniff",
    "content-security-policy": "default-src 'none'; sandbox",
    "cache-control": "public, max-age=86400",
    "accept-ranges": "bytes",
  };
  const range = (request.headers.get("range") || "").match(/^bytes=(\d*)-(\d*)$/);
  if (range && (range[1] || range[2])) {
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end || start >= size) return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
    headers["content-range"] = `bytes ${start}-${end}/${size}`;
    return new Response(data.slice(start, end + 1), { status: 206, headers });
  }
  return new Response(data, { headers });
}

// аватарка хранится прямо в базе: сайт присылает уже уменьшенный JPEG
async function serveAvatar(env, login) {
  const row = await env.DB.prepare("SELECT p.avatar FROM profiles p JOIN users u ON u.id = p.user_id WHERE u.login = ?").bind(login).first();
  if (!row || !row.avatar) return new Response("Not found", { status: 404 });
  const data = Uint8Array.from(atob(row.avatar), (c) => c.charCodeAt(0));
  return new Response(data, { headers: { "content-type": "image/jpeg", "x-content-type-options": "nosniff", "cache-control": "public, max-age=86400" } });
}


// вход в админку по паролю из секрета ADMIN_PASSWORD; токен подписан этим же паролем и живёт 12 часов
const ADMIN_MS = 12 * 3600 * 1000;
async function hmac(key, text) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, enc.encode(text)));
}
async function adminToken(env) {
  const exp = Date.now() + ADMIN_MS;
  return `a.${exp}.${await hmac(env.ADMIN_PASSWORD, "admin:" + exp)}`;
}
async function isAdminToken(env, token) {
  const m = /^a\.(\d+)\.([0-9a-f]{64})$/.exec(token || "");
  if (!m || !env.ADMIN_PASSWORD || Number(m[1]) < Date.now()) return false;
  return (await sha(m[2])) === (await sha(await hmac(env.ADMIN_PASSWORD, "admin:" + m[1])));
}
function cleanEvent(d) {
  const title = String(d.title || "").trim().slice(0, 120);
  const date = String(d.date || "").trim();
  const time = String(d.time || "").trim();
  const place = String(d.place || "").trim().slice(0, 120);
  if (!title) throw new Fail(400, "title");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) throw new Fail(400, "date");
  if (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) throw new Fail(400, "time");
  return { title, date, time, place, url: cleanLink(d.url) };
}

async function profile(db, login) {
  const r = await db.prepare(`SELECT u.login, p.name, p.bio, p.link, p.updated, p.avatar IS NOT NULL AS has,
    (SELECT COUNT(*) FROM posts x WHERE x.user_id = u.id AND x.parent IS NULL) AS posts
    FROM users u LEFT JOIN profiles p ON p.user_id = u.id WHERE u.login = ?`).bind(login).first();
  if (!r) throw new Fail(404, "missing");
  return { login: r.login, name: r.name || "", bio: r.bio || "", link: r.link || "", av: r.has ? r.updated : 0, posts: r.posts };
}

function cleanLink(value) {
  let s = String(value || "").trim().slice(0, 200);
  if (!s) return "";
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  try {
    const u = new URL(s);
    if (u.hostname.includes(".") && !u.username) return u.href;
  } catch {}
  throw new Fail(400, "link");
}

async function init(db) {
  if (!ready) { await db.batch(SCHEMA.map((q) => db.prepare(q))); ready = true; }
}

async function route(request, env) {
  const db = env.DB;
  await init(db);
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
  const view = (r) => ({
    id: r.id, login: r.login, text: r.text, created: r.created, likes: r.likes, liked: !!r.liked, replies: r.replies, saved: !!r.saved, av: r.av || 0,
    media: r.media ? r.media.split(",").map((x) => ({ id: x.split(":")[0], type: x.split(":")[1] })) : [],
    canDelete: !!me && (r.user_id === me.id || admin),
  });
  const mine = me ? me.id : 0;
  // иначе после переименования или удаления админа кто угодно мог бы взять его логин
  const reserved = (login) => !!env.ADMIN_LOGIN && login === env.ADMIN_LOGIN.toLowerCase();

  if (method === "GET" && path === "/events") {
    const { results } = await db.prepare("SELECT id, date, time, place, title, url FROM events ORDER BY date, time").all();
    return { events: results };
  }
  if (method === "POST" && path === "/admin/login") {
    if (!env.ADMIN_PASSWORD) throw new Fail(503, "noadmin");
    await limit(db, "adm:" + ip, 5, 900000);
    const d = await body(request);
    const same = (await sha("pw:" + String(d.password || ""))) === (await sha("pw:" + env.ADMIN_PASSWORD));
    if (!same) throw new Fail(401, "password");
    return { token: await adminToken(env) };
  }
  if (path === "/admin/events" || /^\/admin\/events\/\d+$/.test(path)) {
    if (!(await isAdminToken(env, token))) throw new Fail(401, "auth");
    if (method === "POST" && path === "/admin/events") {
      const e = cleanEvent(await body(request));
      const r = await db.prepare("INSERT INTO events (date, time, place, title, url, created) VALUES (?, ?, ?, ?, ?, ?)").bind(e.date, e.time, e.place, e.title, e.url, Date.now()).run();
      return { ok: true, id: r.meta.last_row_id };
    }
    if (method === "DELETE") {
      await db.prepare("DELETE FROM events WHERE id = ?").bind(Number(path.split("/").pop())).run();
      return { ok: true };
    }
  }

  if (method === "POST" && (path === "/register" || path === "/login")) {
    const d = await body(request);
    const login = String(d.login || "").trim().toLowerCase();
    const password = String(d.password || "");
    if (!/^[a-z0-9_]{3,20}$/.test(login)) throw new Fail(400, "login_format");
    if (password.length < 8 || password.length > 72) throw new Fail(400, "password_format");
    let id;
    if (path === "/register") {
      await limit(db, "reg:" + ip, 3, 3600000);
      if (reserved(login) || await db.prepare("SELECT id FROM users WHERE login = ?").bind(login).first()) throw new Fail(409, "taken");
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
    await removePosts(env, "user_id = ?1 OR parent IN (SELECT id FROM posts WHERE user_id = ?1)", id);
    await db.batch([
      db.prepare("DELETE FROM likes WHERE user_id = ?").bind(id),
      db.prepare("DELETE FROM saves WHERE user_id = ?").bind(id),
      db.prepare("DELETE FROM profiles WHERE user_id = ?").bind(id),
      db.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id),
      db.prepare("DELETE FROM users WHERE id = ?").bind(id),
    ]);
    return { ok: true };
  }

  const who = path.match(/^\/users\/([a-z0-9_]{3,20})$/);
  if (method === "GET" && who) return { user: await profile(db, who[1]), uploads: !!env.MEDIA };

  if (method === "PUT" && path === "/me") {
    const user = need();
    await limit(db, "profile:" + user.id, 20, 3600000);
    const d = await body(request, 300000);
    const login = String(d.login || user.login).trim().toLowerCase();
    if (!/^[a-z0-9_]{3,20}$/.test(login)) throw new Fail(400, "login_format");
    const name = String(d.name || "").trim().slice(0, 40);
    const bio = String(d.bio || "").trim().slice(0, 150);
    const link = cleanLink(d.link);
    const old = await db.prepare("SELECT avatar FROM profiles WHERE user_id = ?").bind(user.id).first();
    let avatar = old ? old.avatar : null;
    if (d.avatar === null) avatar = null;
    else if (d.avatar !== undefined) {
      // только небольшой JPEG: "/9j/" — начало такого файла в base64
      if (typeof d.avatar !== "string" || d.avatar.length > 200000 || !/^\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(d.avatar)) throw new Fail(400, "type");
      avatar = d.avatar;
    }
    if (login !== user.login) {
      if (reserved(login) || await db.prepare("SELECT id FROM users WHERE login = ?").bind(login).first()) throw new Fail(409, "taken");
      await db.prepare("UPDATE users SET login = ? WHERE id = ?").bind(login, user.id).run();
    }
    await db.prepare("INSERT OR REPLACE INTO profiles (user_id, name, bio, link, avatar, updated) VALUES (?, ?, ?, ?, ?, ?)")
      .bind(user.id, name, bio, link, avatar, Date.now()).run();
    return { user: await profile(db, login) };
  }

  if (method === "GET" && path === "/posts") {
    const before = Number(url.searchParams.get("before")) || Number.MAX_SAFE_INTEGER;
    const saved = url.searchParams.get("saved") === "1";
    if (saved) need();
    const author = url.searchParams.get("user");
    let where = "p.parent IS NULL", args = [];
    if (saved) { where = "p.id IN (SELECT post_id FROM saves WHERE user_id = ?)"; args = [mine]; }
    else if (author) { where = `u.login = ? AND p.parent IS ${url.searchParams.get("replies") === "1" ? "NOT NULL" : "NULL"}`; args = [author]; }
    const { results } = await db.prepare(`${LIST} WHERE ${where} AND p.id < ? ORDER BY p.id DESC LIMIT 21`).bind(mine, mine, ...args, before).all();
    return { posts: results.slice(0, 20).map(view), more: results.length > 20, uploads: !!env.MEDIA };
  }

  if (method === "POST" && path === "/posts") {
    const user = need();
    let d, files = [];
    if ((request.headers.get("content-type") || "").startsWith("multipart/form-data")) {
      if (Number(request.headers.get("content-length")) > MAX_TOTAL + 100000) throw new Fail(413, "big");
      if (!env.MEDIA) throw new Fail(400, "no_media");
      const form = await request.formData().catch(() => { throw new Fail(400, "bad"); });
      d = { text: form.get("text") };
      await limit(db, "upload:" + user.id, 20, 3600000);
      files = await readFiles(form.getAll("file"));
      const used = await db.prepare("SELECT COALESCE(SUM(size), 0) AS n FROM media").first();
      if (used.n + files.reduce((n, f) => n + f.size, 0) > MAX_STORE) throw new Fail(507, "full");
    } else {
      d = await body(request);
    }
    const text = String(d.text || "").trim().slice(0, 500);
    if (!text && !files.length) throw new Fail(400, "empty");
    let parent = null;
    if (d.parent != null) {
      const p = await db.prepare("SELECT id FROM posts WHERE id = ? AND parent IS NULL").bind(Number(d.parent)).first();
      if (!p) throw new Fail(404, "missing");
      parent = p.id;
    }
    await limit(db, "post:" + user.id, 5, 60000);
    const created = Date.now();
    const res = await db.prepare("INSERT INTO posts (user_id, parent, text, created) VALUES (?, ?, ?, ?)").bind(user.id, parent, text, created).run();
    const id = res.meta.last_row_id;
    try {
      for (const f of files) {
        await db.prepare("INSERT INTO media (id, post_id, type, size) VALUES (?, ?, ?, ?)").bind(f.id, id, f.type, f.size).run();
        await env.MEDIA.put(f.id, f.data);
      }
    } catch (e) {
      await removePosts(env, "id = ?", id);
      throw e;
    }
    return { post: view(await db.prepare(`${LIST} WHERE p.id = ?`).bind(mine, mine, id).first()) };
  }

  const m = path.match(/^\/posts\/(\d+)(\/replies|\/like|\/save)?$/);
  if (m) {
    const id = Number(m[1]);
    if (method === "GET" && m[2] === "/replies") {
      const { results } = await db.prepare(`${LIST} WHERE p.parent = ? ORDER BY p.id LIMIT 200`).bind(mine, mine, id).all();
      return { posts: results.map(view) };
    }
    const post = await db.prepare("SELECT id, user_id FROM posts WHERE id = ?").bind(id).first();
    if (!post) throw new Fail(404, "missing");
    if (method === "GET" && !m[2]) {
      const row = await db.prepare(`${LIST} WHERE p.id = ?`).bind(mine, mine, id).first();
      return { post: view(row), uploads: !!env.MEDIA };
    }
    if (method === "POST" && m[2] === "/save") {
      const user = need();
      await limit(db, "save:" + user.id, 60, 60000);
      const off = await db.prepare("DELETE FROM saves WHERE post_id = ? AND user_id = ?").bind(id, user.id).run();
      if (!off.meta.changes) await db.prepare("INSERT OR IGNORE INTO saves (post_id, user_id) VALUES (?, ?)").bind(id, user.id).run();
      return { saved: !off.meta.changes };
    }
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
      await removePosts(env, "id = ?1 OR parent = ?1", id);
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
      "access-control-allow-methods": "GET, POST, PUT, DELETE, OPTIONS",
      "access-control-allow-headers": "content-type, authorization",
      "cache-control": "no-store",
      "vary": "origin",
    };
    const json = (data, status = 200) => Response.json(data, { status, headers });
    if (request.method === "OPTIONS") return new Response(null, { headers });
    // картинки и видео браузер запрашивает без Origin, поэтому они проверяются отдельно
    const file = new URL(request.url).pathname.match(/^\/media\/([0-9a-f]{32})$/);
    if (file && (request.method === "GET" || request.method === "HEAD")) {
      await init(env.DB);
      return serveMedia(request, env, file[1]);
    }
    const face = new URL(request.url).pathname.match(/^\/avatar\/([a-z0-9_]{3,20})$/);
    if (face && request.method === "GET") {
      await init(env.DB);
      return serveAvatar(env, face[1]);
    }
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

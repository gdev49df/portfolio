// Cloudflare Worker для чата gDi (модель на Groq).
// Секрет: GROQ_API_KEY. Необязательная переменная: MODEL.
const ORIGINS = ["https://gdev.uk", "https://site.gdev.uk"];

const SYSTEM = `Ты gDi, помощник на сайте gDev. gDev — это Ғалым, дизайнер и разработчик из Астаны: сайты и PWA-приложения на чистом HTML, CSS и JavaScript.
Цены «от» и сроки «от»: визитка $90, 4 дня; лендинг $150, 5 дней; многостраничный сайт $250, 7 дней; корпоративный $350, 7 дней; интернет-магазин $500, 14 дней; PWA-приложение $300, 7 дней.
Проекты: Study On (сайт школы английского), Dinastiya Stom Clinic (сайт стоматологии), Шаурма Ашота (сайт доставки), Tasqly (рабочее пространство), tapty. (маркет объявлений).
Контакты: Telegram @ddwwks, WhatsApp +7 775 121 32 71, work@gdev.uk.
Отвечай коротко, обычным текстом без разметки. Говори только о gDev и разработке сайтов. Не выдумывай цены, скидки, сроки и обещания: если не знаешь, предложи написать в Telegram.`;

// Лимит запросов на IP: окно LIMIT_WINDOW секунд, не больше LIMIT_MAX запросов.
// Счётчик хранится в кэше Cloudflare (без привязок), он свой в каждом дата-центре.
const LIMIT_MAX = 12;
const LIMIT_WINDOW = 60;
async function overLimit(request) {
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const key = new Request("https://rate.gdev.invalid/" + encodeURIComponent(ip));
  const cache = caches.default;
  const hit = await cache.match(key);
  const n = hit ? parseInt(await hit.text(), 10) || 0 : 0;
  if (n >= LIMIT_MAX) return true;
  await cache.put(key, new Response(String(n + 1), {
    headers: { "cache-control": "max-age=" + LIMIT_WINDOW },
  }));
  return false;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("origin") || "";
    const headers = {
      "access-control-allow-origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "content-type",
      "vary": "origin",
    };
    const json = (body, status = 200) => Response.json(body, { status, headers });
    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (request.method !== "POST" || !ORIGINS.includes(origin)) return json({ error: "forbidden" }, 403);

    if (await overLimit(request)) return json({ error: "rate limit" }, 429);

    const raw = await request.text();
    if (raw.length > 8000) return json({ error: "too large" }, 413);
    let data;
    try { data = JSON.parse(raw); } catch { return json({ error: "bad request" }, 400); }
    const messages = (Array.isArray(data?.messages) ? data.messages : [])
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));
    if (!messages.length) return json({ error: "empty" }, 400);
    const lang = { kk: "казахском", en: "английском" }[data.lang] || "русском";

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { authorization: `Bearer ${env.GROQ_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        model: env.MODEL || "openai/gpt-oss-120b",
        messages: [{ role: "system", content: `${SYSTEM}\nОтвечай на ${lang} языке.` }, ...messages],
        max_completion_tokens: 900,
        reasoning_effort: "low",
      }),
    });
    if (!res.ok) return json({ error: "upstream" }, 502);
    const out = await res.json();
    return json({ reply: out.choices?.[0]?.message?.content?.trim() || "" });
  },
};

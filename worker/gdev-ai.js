// Cloudflare Worker для чата gDev AI (модель на Groq).
// Секрет: GROQ_API_KEY. Необязательная переменная: MODEL.
const ORIGINS = ["https://gdev.uk", "https://site.gdev.uk"];

const SYSTEM = `Ты gDev AI, помощник на сайте gDev. gDev — это Ғалым, дизайнер и разработчик из Астаны: сайты и PWA-приложения на чистом HTML, CSS и JavaScript.
Цены «от» и сроки «от»: визитка $70, 4 дня; лендинг $80, 5 дней; многостраничный сайт $190, 7 дней; корпоративный $190, 7 дней; интернет-магазин $310, 14 дней; PWA-приложение $130, 7 дней.
Проекты: Study On (сайт школы английского), Dinastiya Stom Clinic (сайт стоматологии), Шаурма Ашота (сайт доставки), Tasqly (рабочее пространство), tapty. (маркет объявлений).
Контакты: Telegram @ddwwks, WhatsApp +7 775 121 32 71, work@gdev.uk.
Отвечай коротко, обычным текстом без разметки. Говори только о gDev и разработке сайтов. Не выдумывай цены, скидки, сроки и обещания: если не знаешь, предложи написать в Telegram.`;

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

    let data;
    try { data = await request.json(); } catch { return json({ error: "bad request" }, 400); }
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

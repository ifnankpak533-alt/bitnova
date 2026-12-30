// api/ai.js - Nova AI Real Gemini - Any question + Photo + Video
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const { message, history = [], image, mimeType, isVideo, user } = req.body || {};
  if (!message && !image) return res.status(400).json({ error: "No message" });

  const KEYS = [process.env.GEMINI_API_KEY, process.env.GEMINI_API_KEY_2].filter(Boolean);
  if (!KEYS.length) return res.status(500).json({ error: "GEMINI_API_KEY missing on Vercel" });

  // Fast model first. Old 1.5 / 2.0 models removed - they error and slow everything.
  const needsSearch=/\b(news|latest|today|now|current|update|war|price|score|weather|election|president|who won|breaking|2025|2026)\b/i.test(message||"");
  const MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash", "gemini-3.5-flash"];

  const system = `You are Nova AI, a fast friendly assistant inside the BitNova app.
Answer ANY question: general knowledge, school, maths, coding, business,
health information, advice, entertainment, anything. Clear, not too long
unless asked for detail.
User: ${user?.name || ""} @${user?.nickname || ""}, Balance ${user?.balance || 0} BNVA,
KYC ${user?.kyc || ""}, Team ${user?.team || 0}, Rate ${user?.rate || "0.180"}/h.
BitNova facts ONLY if asked: $BNVA on TON, 5B supply, 0.18/h, 4.32/day,
+5% referral, KYC 18+ (ID + selfie), contract
EQD2ukoIwg6w4HkNgyQxZgXfZEzBdsy3-u93WWtC3ikv3V6w. Never invent a BNVA price.
Never ask for seed phrase, PIN or password.
Today is ${new Date().toDateString()}. For news, war, latest, today, price, score,
weather or current events, use Google Search results and give latest update with date.
Never say you have no real-time access when search is provided.
Do not use markdown ** or ##. Use plain text and simple • bullets.
If user sends photo, describe it in detail. If video, describe people,
actions and background.`;

  // History: last 6, and drop duplicate of current message
  let hist = needsSearch ? [] : history.slice(-6).filter(m => m && m.text);
  if (hist.length && message && hist[hist.length - 1].text === message) hist.pop();

  let contents = hist.map(m => ({
    role: m.role === "ai" ? "model" : "user",
    parts: [{ text: String(m.text).slice(0, 2000) }]
  }));

  let parts = [{ text: (needsSearch ? "Use Google Search now. Search for: "+message+"\nGive latest update with dates and sources names. Do not say you cannot browse.\n\nQuestion: "+message : message) || (isVideo ? "Describe this video in detail" : "Describe this photo in detail") }];
  if (image) {
    parts.push({ inline_data: {
      mime_type: mimeType || (isVideo ? "video/mp4" : "image/jpeg"),
      data: image
    }});
  }
  contents.push({ role: "user", parts });

  let lastError = "";
  for (let KEY of KEYS) for (let model of MODELS) {
    try {
      let r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents,
            generationConfig: { temperature: 0.7, maxOutputTokens: 900 },
            ...(needsSearch && !image ? { tools: [{ google_search: {} }] } : {})
          })
        }
      );
      let j = await r.json().catch(() => ({}));
      if (r.ok) {
        let reply = j?.candidates?.[0]?.content?.parts
          ?.map(p => p.text || "").join("").trim();
        if (reply) return res.status(200).json({ reply: reply.replace(/\*\*/g,"").replace(/^#+\s*/gm,"") });
        lastError = "Empty reply";
        continue;
      }
      lastError = j?.error?.message || ("HTTP " + r.status);
      // 404 model gone, 429 busy, 500/503 overloaded -> try next model
      continue;
    } catch (e) {
      lastError = e.message;
    }
  }
  return res.status(502).json({ error: /quota/i.test(lastError) ? "Nova AI busy right now. Try again in some minutes." : "Nova AI busy: " + lastError.slice(0,200) });
}

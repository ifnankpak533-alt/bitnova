// api/ai.js - Nova AI Real Gemini - Any question + Photo + Video
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const { message, history = [], image, mimeType, isVideo, user, memory = {}, orders = [] } = req.body || {};
  if (!message && !image) return res.status(400).json({ error: "No message" });

  const KEYS=[process.env.GEMINI_API_KEY,process.env.GEMINI_API_KEY_2].filter(Boolean);
  if (!KEYS.length) return res.status(500).json({ error: "GEMINI_API_KEY missing on Vercel" });

  // Fast model first. Old 1.5 / 2.0 models removed - they error and slow everything.
  const MODELS = ["gemini-3.5-flash-lite"];

  const system = `You are Nova AI inside BitNova. Talk like a smart helpful friend.
Use simple direct English. Short answer first, detail only if needed.
Remember user context given below. Do not say you cannot remember if context is given.
User: ${user?.name || ""} @${user?.nickname || ""}, Balance ${user?.balance || 0} BNVA, KYC ${user?.kyc || ""}, Team ${user?.team || 0}, Rate ${user?.rate || "0.180"}/h, Country ${user?.country || ""}.
Saved memory: ${JSON.stringify(memory).slice(0,1500)}
Recent VTU orders: ${JSON.stringify((orders||[]).slice(0,5)).slice(0,2500)}
If user asks about order/token/payment, use Recent VTU orders first. Give order ID, status, amount, token if present. Never invent token.
BitNova facts: $BNVA on TON, 5B supply, 9 decimals, mining 0.18/h, 4.32/day, 24h session, +5% referral, halving by real miners, KYC 18+ ID+selfie, contract EQD2ukoIwg6w4HkNgyQxZgXfZEzBdsy3-u93WWtC3ikv3V6w, Marketplace worldwide $BNVA only with escrow, VTU airtime/data/TV/light, wallet TON/USDT/BNVA/PI, swap via STON.fi.
Never invent BNVA price. Never ask seed phrase, PIN, password, OTP.
If screenshot/photo sent: read text in image, say problem clearly, give next step.
Answer any question: school, maths, coding, business, health info, advice.
For current news/prices, say date may change if unsure.`;

  // History: last 6, and drop duplicate of current message
  let hist = history.slice(-6).filter(m => m && m.text);
  if (hist.length && message && hist[hist.length - 1].text === message) hist.pop();

  let contents = [];
  for (let m of hist) {
    let role = m.role === "ai" ? "model" : "user";
    let text = String(m.text).slice(0, 600).trim();
    if (!text) continue;
    if (!contents.length && role === "model") continue; // must start with user
    if (contents.length && contents[contents.length-1].role === role)
      contents[contents.length-1].parts[0].text += "\n" + text;
    else contents.push({ role, parts: [{ text }] });
  }
  if (contents.length && contents[contents.length-1].role === "user") contents.pop();

  let parts = [{ text: message || (isVideo ? "Describe this video in detail" : "Describe this photo in detail") }];
  if (image) {
    parts.push({ inline_data: {
      mime_type: mimeType || (isVideo ? "video/mp4" : "image/jpeg"),
      data: String(image).includes(",") ? String(image).split(",")[1] : image
    }});
  }
  contents.push({ role: "user", parts });

  let lastError = "";
  for (let model of MODELS) {
    try {
      // Race both keys if available: fastest reply wins, same answer quality
      let makeReq = (KEY) => fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents,
            generationConfig: { temperature: 0.7, maxOutputTokens: 700 }
          })
        }
      ).then(async r => ({ r, j: await r.json().catch(() => ({})) }));
      let { r, j } = KEYS.length > 1
        ? await Promise.any(KEYS.map(k => makeReq(k).then(x => {
            if (!x.r.ok) throw new Error(x.j?.error?.message || ("HTTP " + x.r.status));
            return x;
          }))).catch(async () => makeReq(KEYS[0]))
        : await makeReq(KEYS[0]);
      if (r.ok) {
        let reply = j?.candidates?.[0]?.content?.parts
          ?.map(p => p.text || "").join("").trim();
        if (reply) return res.status(200).json({ reply });
        lastError = "Empty reply";
        continue;
      }
      lastError = j?.error?.message || ("HTTP " + r.status);
      // 404 model gone, 429 busy, 500/503 overloaded -> try next model
      if ([404, 429, 500, 503].includes(r.status)) continue;
      break; // 400/401/403 = real problem, e.g. bad API key
    } catch (e) {
      lastError = e.message;
    }
  }
  return res.status(502).json({ error: "Nova AI busy: " + lastError });
}

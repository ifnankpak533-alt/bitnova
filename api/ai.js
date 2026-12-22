// api/ai.js - Nova AI Real Gemini - Photo + Video
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const { message, history = [], image, mimeType, isVideo, user } = req.body || {};
  if (!message && !image) return res.status(400).json({ error: "No message" });

  const KEY = process.env.GEMINI_API_KEY;
  if (!KEY) return res.status(500).json({ error: "GEMINI_API_KEY missing on Vercel" });

  const MODELS = ["gemini-2.0-flash","gemini-1.5-flash","gemini-2.0-flash-lite","gemini-2.5-flash"];
  const system = `You are Nova AI, official assistant for BitNova (BNVA on TON). Be helpful, short, friendly. User: ${user?.name||""} @${user?.nickname||""}, Balance ${user?.balance||0} BNVA, KYC ${user?.kyc||""}, Team ${user?.team||0}. BitNova: 5B supply, 0.18/h, 4.32/day, +5% referral, KYC 18+, Withdraw locked till Mainnet. Never ask for seed/PIN/password. If user sends photo, describe what you see in detail. If user sends video, describe what is happening in video, people, actions, background.`;

  let contents = [{ role: "user", parts: [{ text: system }] }];
  for (let m of history.slice(-8)) contents.push({ role: m.role === "ai" ? "model" : "user", parts: [{ text: String(m.text||"").slice(0,2000) }] });

  let parts = [{ text: message || (isVideo ? "Describe this video in detail" : "Describe this photo in detail") }];
  if (image) {
    // Gemini accepts image/jpeg, image/png, video/mp4, video/mov, video/webm as inline_data
    parts.push({ inline_data: { mime_type: mimeType || (isVideo ? "video/mp4" : "image/jpeg"), data: image } });
  }
  contents.push({ role: "user", parts });

  let lastError = "";
  for (let model of MODELS) {
    try {
      let r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${KEY}`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents, generationConfig: { temperature: 0.7, maxOutputTokens: 1000 } })
      });
      let j = await r.json().catch(()=>({}));
      if (r.ok) {
        let reply = j?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("") || "No reply";
        return res.status(200).json({ reply });
      }
      lastError = j?.error?.message || ("HTTP "+r.status);
      if (r.status===503 || r.status===429 || r.status===500) continue; // try next model
      break;
    } catch(e){ lastError = e.message; }
  }
  return res.status(200).json({ reply: "Nova AI is busy right now (Google overloaded). Your photo/video was received. Try again in 30 seconds. Error: "+lastError });
}

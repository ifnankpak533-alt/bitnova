// api/ai.js - Nova AI with fallback models
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const { message, history = [], image, mimeType, user } = req.body || {};
  if (!message && !image) return res.status(400).json({ error: "No message" });

  const KEY = process.env.GEMINI_API_KEY;
  if (!KEY) return res.status(500).json({ error: "GEMINI_API_KEY missing on Vercel. Add it in Settings > Environment Variables, then Redeploy." });

  // Try models in order - if one is overloaded, try next
  const MODELS = [
    "gemini-2.0-flash",
    "gemini-1.5-flash",
    "gemini-2.0-flash-lite",
    "gemini-2.5-flash",
    "gemini-1.5-flash-8b"
  ];

  const system = `You are Nova AI, the official assistant for BitNova (BNVA token on TON). Be helpful, short, friendly. User: Name ${user?.name||""}, @${user?.nickname||""}, Balance ${user?.balance||0} BNVA, KYC ${user?.kyc||""}, Team ${user?.team||0}, Rate ${user?.rate||0}/h. BitNova facts: 5B supply, 0.18 BNVA/h, 4.32/day, +5% per referral, KYC 18+, Mining is 24H, Withdraw locked till Mainnet. Never ask for seed phrase, PIN or password. If user asks about photo/video, describe what you see.`;

  let contents = [{ role: "user", parts: [{ text: system }] }];
  for (let m of history.slice(-8)) {
    contents.push({ role: m.role === "ai" ? "model" : "user", parts: [{ text: String(m.text||"").slice(0,2000) }] });
  }
  let parts = [{ text: message || "Describe this photo/video" }];
  if (image) parts.push({ inline_data: { mime_type: mimeType || "image/jpeg", data: image } });
  contents.push({ role: "user", parts });

  let lastError = "";
  for (let model of MODELS) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        let r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${KEY}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents, generationConfig: { temperature: 0.7, maxOutputTokens: 800 } })
        });
        let j = await r.json().catch(()=>({}));
        if (r.ok) {
          let reply = j?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("") || "No reply";
          return res.status(200).json({ reply });
        }
        lastError = j?.error?.message || ("HTTP "+r.status);
        // 503 overload or 429 quota -> try next model immediately
        if (r.status === 503 || r.status === 429 || r.status === 500) break;
        // 400 bad request -> don't retry same model
        break;
      } catch (e) { lastError = e.message; }
      await new Promise(x=>setTimeout(x, 800));
    }
  }
  // All models busy - give useful offline answer instead of scary error
  let q = (message||"").toLowerCase();
  let fallback = "";
  if (q.includes("mine")) fallback = "⚡ To mine BNVA: Go Home > Tap START MINING - 24H. You earn 0.18 BNVA/h = 4.32/day. Keep app open, mining continues even if you close. Invite friends for +5% boost each.";
  else if (q.includes("kyc")) fallback = "🪪 KYC: Go Profile > KYC. Fill Full Name, DOB (18+), Country, ID Number, upload Front ID + Selfie with ID, Submit. Core Team reviews in 24-48h.";
  else if (q.includes("tokenomic") || q.includes("token")) fallback = "🪙 BitNova Tokenomics: BNVA on TON, 5B total supply, 3B (60%) for community mining, 0.18/h, 4.32/day, +5% referral boost, 9 decimals. Withdraw locked till Mainnet.";
  else if (q.includes("refer") || q.includes("invite") || q.includes("team")) fallback = "👥 Invite: Go Team page, copy your referral code/link, share. You get +5% mining boost per team member.";
  else fallback = "Nova AI is busy right now (Google is overloaded). Please try again in 30 seconds. In the meantime, ask me about mining, KYC, tokenomics or referral.";
  return res.status(200).json({ reply: fallback + "\n\n(Note: AI servers busy, this is offline answer)" });
}

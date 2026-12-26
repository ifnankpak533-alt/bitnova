const SYSTEM = `You are Nova AI, a fast, friendly assistant inside the BitNova app.
Answer ANY question: general knowledge, school, maths, coding, business, life advice, entertainment, anything.
Keep answers clear and not too long unless asked for detail.
If asked about BitNova, use ONLY these facts:
- Token $BNVA on TON, total supply 5,000,000,000, 9 decimals
- Mining rate 0.18 BNVA/hour = 4.32/day, tap every 24h
- Referral boost +5% per team member
- KYC: Profile > KYC, ID + selfie, must be approved to withdraw
- Contract: EQA0umWOSJjflpu-mRmPIut0VVuxba0p_Zy6UNEtJ2iMfu0c
Never invent a BNVA price. Never ask for seed phrase, PIN or password.`;

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY not set on Vercel" });

  let body = req.body || {};
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const message = body.message || body.text || body.prompt || "";
  const history = Array.isArray(body.history) ? body.history : [];
  const user = body.user || {};
  if (!String(message).trim() && !body.image)
    return res.status(400).json({ error: "Empty message" });

  const parts = [{ text: String(message).slice(0, 4000) || "Describe this." }];
  if (body.image) {
    const m = String(body.image).match(/^data:([^;]+);base64,(.+)$/);
    if (m) parts.push({ inlineData: { mimeType: m[1], data: m[2] } });
  }
  const contents = history.slice(-6).map(function (m) {
    return { role: m.role === "user" ? "user" : "model",
             parts: [{ text: String(m.text || "").slice(0, 2000) }] };
  }).concat([{ role: "user", parts: parts }]);

  const models = ["gemini-3.5-flash-lite", "gemini-flash-lite-latest", "gemini-flash-latest"];
  let lastErr = "";
  for (let i = 0; i < models.length; i++) {
    try {
      const r = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" +
        models[i] + ":generateContent?key=" + key,
        { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM +
              "\nUser: @" + (user.nickname || "") + ", balance " + (user.balance || 0) +
              " BNVA, KYC " + (user.kyc || "") + ", team " + (user.team || 0) + "." }] },
            contents: contents,
            generationConfig: { temperature: 0.7, maxOutputTokens: 700 }
          }) });
      const j = await r.json().catch(function () { return {}; });
      if (!r.ok) { lastErr = (j.error && j.error.message) || ("Gemini error " + r.status); continue; }
      const cand = j.candidates && j.candidates[0];
      const reply = cand && cand.content && cand.content.parts
        ? cand.content.parts.map(function (p) { return p.text || ""; }).join("").trim() : "";
      if (reply) return res.status(200).json({ reply: reply });
      lastErr = "Empty AI reply";
    } catch (e) { lastErr = e.message; }
  }
  return res.status(502).json({ error: lastErr || "AI failed" });
};

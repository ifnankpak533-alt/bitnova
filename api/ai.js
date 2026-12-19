// api/ai.js - Nova AI - FIXED for Dec 2026 - gemini-3.8-flash
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  try {
    const { message, history = [], user = {} } = req.body || {};
    if (!message) return res.status(400).json({ error: "No message" });

    const today = new Date().toISOString().slice(0, 10);

    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: `You are Nova AI, inside BitNova app. Today is ${today}.
              RULES:
              1. For ANY current facts - service chiefs, governors, ministers, presidents, prices, elections, sports - you MUST use Google Search tool first. Never answer from memory alone.
              2. Office holders change. Example: In Nigeria, as of Oct 24 2025, CDS is Olufemi Oluyede, NOT Christopher Musa (he is now Minister of Defence). COAS is Waidi Shaibu, CNS is Idi Abbas, CAS is Sunday Aneke.
              3. If search shows a new holder, say the NEW one and the date they took office. Never give former holders as current.
              4. If you are not sure, say "I could not verify live" - do not guess.
              5. For BitNova questions, use this context: User ${user.name || ""} @${user.nickname || ""}, Balance ${user.balance || 0} BNVA, KYC ${user.kyc || ""}, Team ${user.team || 0}, Rate ${user.rate || 0}/h.
              6. BitNova tokenomics: 5B total supply, 3B community pool (60%), 1B Core (20%), 10% Marketing, 10% Liquidity. Mining 0.18/h, 4.32/day, +5% per referral. Withdraw locked until Mainnet, KYC required.
              7. Keep answers short, clear, simple English.`
            }]
          },
          contents: [
            ...history.slice(-10).map(m => ({
              role: m.role === "user" ? "user" : "model",
              parts: [{ text: m.text }]
            })),
            { role: "user", parts: [{ text: message }] }
          ],
          tools: [{ google_search: {} }],
          generationConfig: { temperature: 0.2, maxOutputTokens: 1000 }
        })
      }
    );

    const j = await r.json();
    if (!r.ok) return res.status(500).json({ error: j.error?.message || "Gemini error" });
    const reply = j.candidates?.[0]?.content?.parts?.map(p => p.text).join("") || "No reply";
    return res.status(200).json({ reply });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}

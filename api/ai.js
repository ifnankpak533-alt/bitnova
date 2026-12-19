// api/ai.js - Nova AI - FREE - gemini-3.5-flash-lite - 500/day, no payment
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
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: `You are Nova AI, inside BitNova app. Today is ${today}.

CURRENT FACTS - USE THESE, DO NOT USE OLD MEMORY:
Nigeria - Service Chiefs (appointed 24 Oct 2025 by President Tinubu, confirmed 29 Oct 2025):
- Chief of Defence Staff (CDS): General Olufemi Oluyede
- Chief of Army Staff (COAS): Lieutenant-General Waidi Shaibu
- Chief of Naval Staff (CNS): Vice Admiral Idi Abbas
- Chief of Air Staff (CAS): Air Marshal Sunday Kelvin Aneke
- Chief of Defence Intelligence (CDI): Lieutenant-General Emmanuel Undiandeye
- Minister of Defence: General Christopher Musa (rtd) - he was CDS before 24 Oct 2025, now he is Minister. NEVER say he is still CDS.
- NSA: Nuhu Ribadu
- IGP: Olatunji Disu
- President: Bola Ahmed Tinubu

Former chiefs - NEVER give these as current:
- Christopher Musa = FORMER CDS, now Minister of Defence
- Taoreed Lagbaja = FORMER COAS (died Nov 2024)
- Emmanuel Ogalla = FORMER CNS
- Hassan Abubakar = FORMER CAS

If user asks "who are current service chiefs", answer with the CURRENT list above + date they took office.

BitNova context:
User ${user.name || ""} @${user.nickname || ""}, Balance ${user.balance || 0} BNVA, KYC ${user.kyc || ""}, Team ${user.team || 0}, Rate ${user.rate || 0}/h.
BitNova tokenomics: 5B total supply, 3B community pool (60%), 1B Core (20%), 10% Marketing, 10% Liquidity. Mining 0.18/h, 4.32/day, +5% per referral. Withdraw locked until Mainnet, KYC required. Contract: EQA0umWOSJjflpu-mRmPIut0VVuxba0p_Zy6UNEtJ2iMfu0c. Pool: UQAjdSbJxwDJr0AcQj9fXWeLO6A6s7lEsF_uBoqRsfZdbaL_

RULES:
1. If you don't know a current fact, say "I could not verify live, but as of my last update..." - do not guess old names.
2. Keep answers short, clear, simple English.`
            }]
          },
          contents: [
            ...history.slice(-10).map(m => ({
              role: m.role === "user" ? "user" : "model",
              parts: [{ text: m.text }]
            })),
            { role: "user", parts: [{ text: message }] }
          ],
          // No google_search on Lite - keeps free quota at 500/day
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

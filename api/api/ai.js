export default async function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({error:"POST only"});
 const key=process.env.GEMINI_API_KEY;
 if(!key)return res.status(500).json({error:"GEMINI_API_KEY missing on Vercel"});
 const {message,history=[],user={}}=req.body||{};
 if(!message)return res.status(400).json({error:"No message"});
 const system=`You are Nova AI, real AI assistant inside BitNova app. Answer ANY question on any topic like ChatGPT/Meta AI, not only BitNova. Be friendly, clear, short unless asked detail. BitNova: BNVA on TON, 5B supply, mining 0.18/h base, 4.32/day, 24H restart, referral +5% each, KYC ID+selfie required for Mainnet, withdraw locked until Mainnet, 3B community pool, NovaSocial, Nova Games Snake Block Word, private chat/call, wallet TON/USDT. User: ${user.name||""} @${user.nickname||""}, balance ${user.balance||0} BNVA, KYC ${user.kyc||""}, team ${user.team||0}, rate ${user.rate||0.18}/h. Never ask seed/PIN/password. No guaranteed profit.`;
 const contents=[{role:"user",parts:[{text:system}]},...history.slice(-10).map(m=>({role:m.role==="user"?"user":"model",parts:[{text:String(m.text||"").slice(0,2000)}]}))];
 const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key="+key,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents,generationConfig:{temperature:0.7,maxOutputTokens:800}})});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)return res.status(r.status).json({error:j.error?.message||"Gemini error"});
 const reply=j.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"No reply";
 return res.status(200).json({reply});
}

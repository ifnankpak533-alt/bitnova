// api/track-email.js - BitNova order tracking email
// Vercel Environment Variables: RESEND_API_KEY, TRACK_FROM (optional)
export default async function handler(req,res){
 if(req.method!=="POST")return res.status(405).json({error:"POST only"});
 const key=process.env.RESEND_API_KEY;
 if(!key)return res.status(500).json({error:"RESEND_API_KEY not set on Vercel"});
 const {to,title,code,label,loc,time,buyer}=req.body||{};
 if(!to||!label)return res.status(400).json({error:"Missing email or status"});
 const when=new Date(time||Date.now()).toLocaleString("en-NG",{timeZone:"Africa/Lagos"});
 const from=process.env.TRACK_FROM||"BitNova <onboarding@resend.dev>";
 const html=`<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto">
 <h2 style="color:#14532d">🚚 BitNova Order Update</h2>
 <p>Hello ${buyer||""},</p>
 <p>Your order <b>${title||"Item"}</b> (${code||""}) is now:</p>
 <div style="background:#f97316;color:#fff;padding:14px;border-radius:12px;font-size:18px"><b>${label}</b>${loc?`<br>📍 ${loc}`:""}<br><small>${when}</small></div>
 <p>Open BitNova Marketplace and tap <b>Track My Order</b> to see the full journey.</p>
 <p>Confirm delivery only after you receive your item.</p>
 <p style="color:#666">BitNova Marketplace · bitnovaofficial533@gmail.com · +2349055572247</p></div>`;
 try{
  const r=await fetch("https://api.resend.com/emails",{method:"POST",
   headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},
   body:JSON.stringify({from,to:[to],subject:`🚚 ${label} - BitNova order ${code||""}`,html})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)return res.status(r.status).json({error:j.message||"Email failed"});
  return res.status(200).json({ok:true,id:j.id});
 }catch(e){return res.status(500).json({error:e.message});}
}

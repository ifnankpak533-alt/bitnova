export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({ok:false,error:'POST only'});
 const key=process.env.BREVO_API_KEY,from=process.env.BREVO_SENDER_EMAIL;
 if(!key||!from)return res.status(500).json({ok:false,error:'Brevo keys not saved in Vercel'});
 const {to,subject,text}=req.body||{};
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to||'')||!subject||!text)return res.status(400).json({ok:false,error:'Bad email alert'});
 try{
  const r=await fetch('https://api.brevo.com/v3/smtp/email',{method:'POST',headers:{'api-key':key,'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({sender:{name:'BitNova Alerts',email:from},to:[{email:to}],subject:String(subject).slice(0,150),textContent:String(text).slice(0,3000)})});
  const j=await r.json().catch(()=>({}));
  if(r.ok)return res.json({ok:true,id:j.messageId||''});
  return res.status(502).json({ok:false,error:j.message||'Brevo failed'});
 }catch(e){return res.status(502).json({ok:false,error:e.message});}
}

export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'POST only'});
 const key=process.env.PI_API_KEY;
 if(!key)return res.status(500).json({error:'PI_API_KEY missing in Vercel'});
 const {action,paymentId,txid}=req.body||{};
 if(!paymentId||!['approve','complete'].includes(action))return res.status(400).json({error:'Bad payment request'});
 const url='https://api.minepi.com/v2/payments/'+encodeURIComponent(paymentId)+'/'+action;
 const r=await fetch(url,{method:'POST',headers:{'Authorization':'Key '+key,'Content-Type':'application/json'},body:JSON.stringify(action==='complete'?{txid}:{})});
 const data=await r.json().catch(()=>({}));
 return res.status(r.status).json(data);
}

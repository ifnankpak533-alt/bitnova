export default async function handler(req,res){
 const secret=process.env.PAYSTACK_SECRET_KEY;
 if(req.method!=='POST')return res.status(405).json({ok:false,error:'POST only'});
 if(!secret)return res.status(500).json({ok:false,error:'Paystack not connected yet. Use manual transfer.'});
 const {action,amount,email,reference,orderKey}=req.body||{};
 try{
  if(action==='initialize'){
   const r=await fetch('https://api.paystack.co/transaction/initialize',{method:'POST',headers:{Authorization:'Bearer '+secret,'Content-Type':'application/json'},body:JSON.stringify({amount:Math.round(+amount)*100,email,reference,currency:'NGN',callback_url:'https://bitnovatoken-ten.vercel.app/?paystack_ref='+encodeURIComponent(reference),metadata:{orderKey,orderCode:reference}})});
   const j=await r.json();
   if(j.status&&j.data&&j.data.authorization_url)return res.json({ok:true,url:j.data.authorization_url});
   return res.status(502).json({ok:false,error:j.message||'Paystack start failed'});
  }
  if(action==='verify'){
   const r=await fetch('https://api.paystack.co/transaction/verify/'+encodeURIComponent(reference),{headers:{Authorization:'Bearer '+secret}});
   const j=await r.json();const d=j.data||{};
   return res.json({ok:!!(j.status&&d.status==='success'),amount:(d.amount||0)/100,reference:d.reference||reference,metadata:d.metadata||{}});
  }
  return res.status(400).json({ok:false,error:'Bad action'});
 }catch(e){return res.status(502).json({ok:false,error:e.message});}
}

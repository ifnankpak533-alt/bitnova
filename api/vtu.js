const DISCO={EKEDC:'01',IKEDC:'02',AEDC:'03',KEDC:'04',PHEDC:'05',JEDC:'06',IBEDC:'07',KAEDC:'08',EEDC:'09',BEDC:'10',YEDC:'11',APLE:'12'};
const NET={MTN:'01',Glo:'02','9mobile':'03',Airtel:'04',t2mobile:'03'};
function findPlan(obj,network,out=[]){
 if(!obj||typeof obj!=='object')return out;
 if(!Array.isArray(obj)){
  const txt=JSON.stringify(obj).toLowerCase();
  const code=obj.PRODUCT_CODE||obj.ProductCode||obj.product_code||obj.DataPlan||obj.code||obj.id||obj.ID;
  if(code && /1\s?gb|1000\s?mb|1024\s?mb/.test(txt) && txt.includes(network.toLowerCase())) out.push({code:String(code),txt});
 }
 for(const v of Object.values(obj)) findPlan(v,network,out);
 return out;
}
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({ok:false,error:'POST only'});
 const uid=process.env.CLUBKONNECT_USER_ID,key=process.env.CLUBKONNECT_API_KEY;
 if(!uid||!key)return res.status(500).json({ok:false,error:'ClubKonnect keys not saved in Vercel'});
 const {service,network,phone,amount,code,action,disco,meter,meterType}=req.body||{};
 if(action==='query_status'){
  if(!code)return res.status(400).json({ok:false,error:'No order code'});
  try{
   const r=await fetch(`https://www.nellobytesystems.com/APIQueryV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&RequestID=${encodeURIComponent(code)}`);
   const t=await r.text(); let j; try{j=JSON.parse(t)}catch{j={raw:t}}
   const st=String(j.orderstatus||j.status||j.orderremark||t).slice(0,300);
   const token=String(j.metertoken||j.token||j.pin||'');
   return res.json({ok:true,providerStatus:st,token,provider:j});
  }catch(e){return res.status(502).json({ok:false,error:e.message});}
 }
 if(action==='verify_electricity'){
  const dc=DISCO[String(disco||'').toUpperCase()]; if(!dc)return res.status(400).json({ok:false,error:'Choose correct DisCo'});
  if(!meter)return res.status(400).json({ok:false,error:'Enter meter number'});
  const mt=meterType==='postpaid'?'02':'01';
  try{
   const r=await fetch(`https://www.nellobytesystems.com/APIVerifyElectricityV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&ElectricCompany=${dc}&MeterNo=${encodeURIComponent(meter)}&MeterType=${mt}`);
   const t=await r.text(); let j; try{j=JSON.parse(t)}catch{j={}}
   const name=String(j.customer_name||j.CustomerName||j.name||'').trim();
   if(name&&!/INVALID|ERROR|NOT_FOUND/i.test(name))return res.json({ok:true,name});
   return res.status(502).json({ok:false,error:'Name not found. Check DisCo, Prepaid/Postpaid and meter number.'});
  }catch(e){return res.status(502).json({ok:false,error:e.message});}
 }
 if(!/^0\d{10}$/.test(phone||''))return res.status(400).json({ok:false,error:'Bad phone number'});
 const net=NET[network]; if(!net)return res.status(400).json({ok:false,error:'Unknown network '+network});
 const ref=String(code||('BN'+Date.now())).replace(/[^A-Za-z0-9]/g,'');
 const cb='https://bitnovatoken-ten.vercel.app/';
 let url;
 try{
  if(service==='airtime'){
   if(!(amount>=100))return res.status(400).json({ok:false,error:'Bad amount'});
   url=`https://www.nellobytesystems.com/APIAirtimeV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&MobileNetwork=${net}&Amount=${amount}&MobileNumber=${phone}&RequestID=${ref}&CallBackURL=${encodeURIComponent(cb)}`;
  }else if(service==='data'){
   const pr=await fetch(`https://www.nellobytesystems.com/APIDatabundlePlansV3.asp?UserID=${encodeURIComponent(uid)}`);
   const pj=await pr.json().catch(()=>null);
   const plans=findPlan(pj,network);
   if(!plans.length)return res.status(502).json({ok:false,error:'1GB plan code not found for '+network+'. Deliver manually.'});
   const plan=plans[0].code;
   url=`https://www.nellobytesystems.com/APIDatabundleV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&MobileNetwork=${net}&DataPlan=${encodeURIComponent(plan)}&MobileNumber=${phone}&RequestID=${ref}&CallBackURL=${encodeURIComponent(cb)}`;
  }else return res.status(400).json({ok:false,error:'Auto delivery only Airtime/Data'});
  const r=await fetch(url); const t=await r.text();
  let j; try{j=JSON.parse(t)}catch{j={raw:t}}
  const st=String(j.status||j.Status||j.orderstatus||t).toUpperCase();
  if(/RECEIVED|COMPLETED|SUCCESS|ORDER_COMPLETED/.test(st)&&!/FAIL|ERROR|INVALID|INSUFFICIENT/.test(st))
   return res.json({ok:true,ref,provider:j});
  return res.status(502).json({ok:false,error:String(j.remark||j.message||j.status||t).slice(0,300),provider:j});
 }catch(e){return res.status(502).json({ok:false,error:e.message});}
}

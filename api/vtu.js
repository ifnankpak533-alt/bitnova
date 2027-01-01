function findToken(o){let f='';(function w(x){if(f||!x||typeof x!=='object')return;for(const[k,v]of Object.entries(x)){if(/token|pin/i.test(k)&&typeof v!=='object'&&String(v).trim()){f=String(v).trim();return;}w(v);}})(o);return f;}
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
 const {service,network,phone,amount,code,action,disco,meter,meterType,planCode,provider,smartcard,packageCode}=req.body||{};
 if(action==='tv_packages'||action==='verify_tv'){
  const prov=String(req.body.provider||'dstv').toLowerCase();
  try{
   if(action==='verify_tv'){
    const r=await fetch(`https://www.nellobytesystems.com/APIVerifyCableTVV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&CableTV=${prov}&SmartCardNo=${encodeURIComponent(req.body.smartcard||'')}`);
    const j=await r.json().catch(()=>({}));const name=String(j.customer_name||'').trim();
    if(name&&!/INVALID|ERROR/i.test(name))return res.json({ok:true,name});
    return res.status(502).json({ok:false,error:'Name not found. Check provider and smartcard/IUC number.'});
   }
   const r=await fetch(`https://www.nellobytesystems.com/APICableTVPackagesV2.asp?UserID=${encodeURIComponent(uid)}`);
   const j=await r.json().catch(()=>null);const packs=[];
   (function walk(o,path){if(!o||typeof o!=='object')return;
    if(!Array.isArray(o)){
     const code=o.PACKAGE_ID||o.PackageCode||o.package_code||o.PRODUCT_CODE||o.code||o.id;
     const name=o.PACKAGE_NAME||o.PackageName||o.package_name||o.PRODUCT_NAME||o.name;
     const amt=+(o.PACKAGE_AMOUNT||o.PackageAmount||o.package_amount||o.PRODUCT_AMOUNT||o.amount||o.price||0);
     const txt=(path+' '+JSON.stringify(o)).toLowerCase();
     let provider=txt.includes('dstv')?'dstv':txt.includes('gotv')?'gotv':txt.includes('startimes')?'startimes':txt.includes('showmax')?'showmax':'';
     if(code&&name&&amt>0&&provider)packs.push({code:String(code),name:String(name),amount:amt,provider});
    }
    for(const [k,val] of Object.entries(o))walk(val,path+' '+k);
   })(j,'');
   const seen=new Set(),uniq=packs.filter(p=>{const k=p.provider+p.code;if(seen.has(k))return false;seen.add(k);return true;});
   return res.json({ok:true,packages:uniq});
  }catch(e){return res.status(502).json({ok:false,error:e.message});}
 }
 if(action==='data_plans'){
  try{
   const r=await fetch(`https://www.nellobytesystems.com/APIDatabundlePlansV3.asp?UserID=${encodeURIComponent(uid)}`);
   const j=await r.json().catch(()=>null);
   const plans=[];
   (function walk(o,path){
    if(!o||typeof o!=='object')return;
    if(!Array.isArray(o)){
     const code=o.PRODUCT_CODE||o.ProductCode||o.product_code||o.DataPlan;
     const name=o.PRODUCT_NAME||o.ProductName||o.product_name||o.name||o.Name;
     const amt=+(o.PRODUCT_AMOUNT||o.ProductAmount||o.amount||o.Amount||o.price||o.Price||0);
     if(code&&name&&amt>0){
      const txt=(path+' '+JSON.stringify(o)).toLowerCase();
      let network=txt.includes('mtn')?'MTN':txt.includes('glo')?'Glo':txt.includes('airtel')?'Airtel':(txt.includes('9mobile')||txt.includes('etisalat')||txt.includes('t2'))?'t2mobile':'';
      if(network)plans.push({code:String(code),name:String(name),amount:amt,network});
     }
    }
    for(const [k,val] of Object.entries(o))walk(val,path+' '+k);
   })(j,'');
   try{
    const sr=await fetch(`https://www.nellobytesystems.com/APISmilePackagesV2.asp?UserID=${encodeURIComponent(uid)}`);
    const sj=await sr.json().catch(()=>null);
    (function walk2(o){if(!o||typeof o!=='object')return;
     if(!Array.isArray(o)){const code=o.PACKAGE_ID||o.PRODUCT_CODE;const name=o.PACKAGE_NAME||o.PRODUCT_NAME;const amt=+(o.PACKAGE_AMOUNT||o.PRODUCT_AMOUNT||0);
      if(code&&name&&amt>0&&String(code)!=='airtime')plans.push({code:String(code),name:String(name),amount:amt,network:'Smile'});}
     for(const val of Object.values(o))walk2(val);})(sj);
   }catch(e){}
   const seen=new Set(),uniq=plans.filter(p=>{const k=p.network+p.code;if(seen.has(k))return false;seen.add(k);return true;});
   return res.json({ok:true,plans:uniq});
  }catch(e){return res.status(502).json({ok:false,error:e.message});}
 }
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
 if(service==='light'&&!action){
  if(!/^0\d{10}$/.test(phone||''))return res.status(400).json({ok:false,error:'Enter correct 11-digit phone number'});
  const MAP={EKEDC:'01',IKEDC:'02',AEDC:'03',KEDC:'04',PHEDC:'05',JEDC:'06',IBEDC:'07',KAEDC:'08',EEDC:'09',BEDC:'10',YEDC:'11',APLE:'12'};
  const dc=MAP[String(disco||'').toUpperCase()];if(!dc||!meter)return res.status(400).json({ok:false,error:'Missing DisCo/meter'});
  const mt=String(meterType||'prepaid').toLowerCase().includes('post')?'02':'01';
  const ref2=String(code||('BN'+Date.now())).replace(/[^A-Za-z0-9]/g,'');
  try{
   const r=await fetch(`https://www.nellobytesystems.com/APIElectricityV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&ElectricCompany=${dc}&MeterType=${mt}&MeterNo=${encodeURIComponent(meter)}&Amount=${Math.round(+amount)}&PhoneNo=${encodeURIComponent(phone)}&RequestID=${ref2}&CallBackURL=${encodeURIComponent('https://bitnovatoken-ten.vercel.app/')}`);
   const t=await r.text();let j;try{j=JSON.parse(t)}catch{j={raw:t}}
   const st=String(j.status||j.remark||t).toUpperCase();let token=findToken(j);
   if(st.includes('TXN_HISTORY')||token){
    try{const qr=await fetch(`https://www.nellobytesystems.com/APIQueryV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&RequestID=${encodeURIComponent(ref2)}`);const qt=await qr.text();let qj;try{qj=JSON.parse(qt)}catch{qj={}}
    const qs=String(qj.orderstatus||qj.status||qt).toUpperCase();token=findToken(qj)||token;
    if(qs.includes('ORDER_COMPLETED')||token)return res.json({ok:true,ref:ref2,token,provider:qj});}catch(e){}
    if(token)return res.json({ok:true,ref:ref2,token,provider:j});
   }
   if(/RECEIVED|COMPLETED|SUCCESS/.test(st)&&!/FAIL|ERROR|INVALID|INSUFFICIENT/.test(st)){
    for(let i=0;i<5&&!token;i++){await new Promise(r=>setTimeout(r,3000));try{const qr=await fetch(`https://www.nellobytesystems.com/APIQueryV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&RequestID=${encodeURIComponent(ref2)}`);const qt=await qr.text();let qj;try{qj=JSON.parse(qt)}catch{qj={}}token=findToken(qj)||token;}catch(e){}}
    return res.json({ok:true,ref:ref2,token,provider:j});}
   return res.status(502).json({ok:false,error:String(j.remark||j.message||j.status||t).slice(0,300)});
  }catch(e){return res.status(502).json({ok:false,error:e.message});}
 }
 if(service==='tv'&&!action){
  if(!/^0\d{10}$/.test(phone||''))return res.status(400).json({ok:false,error:'Enter correct 11-digit phone number'});
  if(!provider||!packageCode||!smartcard)return res.status(400).json({ok:false,error:'Missing TV package/smartcard'});
  const ref2=String(code||('BN'+Date.now())).replace(/[^A-Za-z0-9]/g,'');
  try{
   const r=await fetch(`https://www.nellobytesystems.com/APICableTVV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&CableTV=${encodeURIComponent(String(provider).toLowerCase())}&Package=${encodeURIComponent(packageCode)}&SmartCardNo=${encodeURIComponent(smartcard)}&PhoneNo=${encodeURIComponent(phone)}&RequestID=${ref2}&CallBackURL=${encodeURIComponent('https://bitnovatoken-ten.vercel.app/')}`);
   const t=await r.text();let j;try{j=JSON.parse(t)}catch{j={raw:t}}
   const st=String(j.status||t).toUpperCase();
   if(/RECEIVED|COMPLETED|SUCCESS/.test(st)&&!/FAIL|ERROR|INVALID|INSUFFICIENT/.test(st))return res.json({ok:true,ref:ref2,provider:j});
   return res.status(502).json({ok:false,error:String(j.remark||j.message||j.status||t).slice(0,300)});
  }catch(e){return res.status(502).json({ok:false,error:e.message});}
 }
 if(network!=='Smile'&&!/^0\d{10}$/.test(phone||''))return res.status(400).json({ok:false,error:'Bad phone number'});
 const net=network==='Smile'?'smile-direct':NET[network]; if(!net)return res.status(400).json({ok:false,error:'Unknown network '+network});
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
   const plans=planCode?[{code:planCode}]:findPlan(pj,network);
   if(!plans.length)return res.status(502).json({ok:false,error:'1GB plan code not found for '+network+'. Deliver manually.'});
   const plan=planCode||plans[0].code;
   url=network==='Smile'?`https://www.nellobytesystems.com/APISmileV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&MobileNetwork=smile-direct&DataPlan=${encodeURIComponent(plan)}&MobileNumber=${phone}&RequestID=${ref}&CallBackURL=${encodeURIComponent(cb)}`:`https://www.nellobytesystems.com/APIDatabundleV1.asp?UserID=${encodeURIComponent(uid)}&APIKey=${encodeURIComponent(key)}&MobileNetwork=${net}&DataPlan=${encodeURIComponent(plan)}&MobileNumber=${phone}&RequestID=${ref}&CallBackURL=${encodeURIComponent(cb)}`;
  }else return res.status(400).json({ok:false,error:'Auto delivery only Airtime/Data'});
  const r=await fetch(url); const t=await r.text();
  let j; try{j=JSON.parse(t)}catch{j={raw:t}}
  const st=String(j.status||j.Status||j.orderstatus||t).toUpperCase();
  if(/RECEIVED|COMPLETED|SUCCESS|ORDER_COMPLETED/.test(st)&&!/FAIL|ERROR|INVALID|INSUFFICIENT/.test(st))
   return res.json({ok:true,ref,provider:j});
  return res.status(502).json({ok:false,error:String(j.remark||j.message||j.status||t).slice(0,300),provider:j});
 }catch(e){return res.status(502).json({ok:false,error:e.message});}
}

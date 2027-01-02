// api/ai.js - Nova AI Real Gemini - Any question + Photo + Video
export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const { message, history = [], image, mimeType, isVideo, user } = req.body || {};
  if (!message && !image) return res.status(400).json({ error: "No message" });

  const KEYS=[process.env.GEMINI_API_KEY_2,process.env.GEMINI_API_KEY].filter(Boolean);
  if(!KEYS.length) return res.status(500).json({error:"GEMINI key missing"});

  // Fast model first. Old 1.5 / 2.0 models removed - they error and slow everything.
  const MODELS=["gemini-3.5-flash-lite","gemini-3.5-flash-lite","gemini-flash-latest"];

  const system = `You are Nova AI, a fast friendly assistant inside the BitNova app.
Answer ANY question: general knowledge, school, maths, coding, business,
health information, advice, entertainment, anything. Clear, not too long
unless asked for detail.
User: ${user?.name || ""} @${user?.nickname || ""}, Balance ${user?.balance || 0} BNVA,
KYC ${user?.kyc || ""}, Team ${user?.team || 0}, Rate ${user?.rate || "0.180"}/h.
BitNova facts ONLY if asked: $BNVA on TON, 5B supply, 0.18/h, 4.32/day,
+5% referral, KYC 18+ (ID + selfie), contract
EQD2ukoIwg6w4HkNgyQxZgXfZEzBdsy3-u93WWtC3ikv3V6w. Never invent a BNVA price.
Never ask for seed phrase, PIN or password.
SWAP facts, explain when asked: Users can buy/swap other currency to $BNVA.
Wallet > Swap: TON -> $BNVA, USDT -> $BNVA, also $BNVA -> TON, $BNVA -> USDT,
TON -> USDT, USDT -> TON. Wallet > Buy also has Buy $BNVA with TON/USDT.
User must connect TON wallet first, keep small TON for gas fee. It opens
STON.fi with $BNVA contract EQD2ukoIwg6w4HkNgyQxZgXfZEzBdsy3-u93WWtC3ikv3V6w
already selected, enter amount, confirm in wallet. If STON.fi shows no
liquidity, pool is not live yet. Warn never send money to anybody claiming
to swap for them, never share seed phrase.
MARKETPLACE facts, explain clearly when asked: BitNova Marketplace is buy and
sell worldwide with USDT and Naira for now, $BNVA payment coming soon at Mainnet not only Nigeria. Seller: Marketplace > Sell,
photo, name, price in $BNVA, description, choose Country, type State/City
(e.g. FCT Abuja, Accra, London), choose delivery duration (Same day, 1 day,
2-3 days, 4-7 days, 1-2 weeks), List Item. Only seller can Edit Item or
Delete Listing. Buyer: check price, country, state/city, duration, tap Buy.
Escrow safety: buyer $BNVA held, Core Team confirms order, seller delivers,
buyer taps Confirm Delivery, Core Team releases payment to seller minus 5%
Core fee (100 $BNVA item = seller 95, Core 5). Warn never confirm delivery
before receiving item. Buyer can Cancel Order in My Orders before confirming
delivery, full refund, item back for sale. If seller did not deliver, do not
confirm, contact Core Team in Chat Core Team. Never invent item prices or
promise delivery.
VTU and PAYSTACK facts, explain when asked about airtime, data, TV, light,
electricity, WAEC, JAMB, payment or Paystack: BitNova VTU is Home > Buy
Airtime, Data, TV, Light. Services include MTN, Glo, Airtel, t2mobile airtime
and data, Smile Broadband, DStv, GOtv, StarTimes, Showmax, electricity prepaid
and WAEC/JAMB where available. Payment is Naira for now.
For faster transactions, use Paystack. After placing VTU order, tap Pay with
Paystack (Automatic), pay on Paystack page, return to BitNova, payment verifies
automatically and service delivers automatic, no waiting for Core Team.
Manual Moniepoint transfer is backup: transfer to account shown in app, use
order code as narration, tap I Have Paid, Core Team confirms before delivery.
Tell user check phone, smartcard or meter number well before paying, wrong
number may not be refundable after delivery. Never pay outside BitNova VTU page.
If Paystack payment successful but delivery processing, do not pay again, check
My Transactions and message Core Team with order code.
If user sends photo, describe it in detail. If video, describe people,
actions and background.`;

  // History: last 6, and drop duplicate of current message
  let hist = history.slice(-6).filter(m => m && m.text);
  if (hist.length && message && hist[hist.length - 1].text === message) hist.pop();

  let contents=[];
  for(let m of hist){let role=m.role==="ai"?"model":"user";let text=String(m.text).slice(0,2000).trim();if(!text)continue;
   if(!contents.length&&role==="model")continue;
   if(contents.length&&contents[contents.length-1].role===role)contents[contents.length-1].parts[0].text+="\n"+text;
   else contents.push({role,parts:[{text}]});}
  if(contents.length&&contents[contents.length-1].role==="user")contents.pop();

  let parts = [{ text: message || (isVideo ? "Describe this video in detail" : "Describe this photo in detail") }];
  if (image) {
    let mt=(mimeType||(isVideo?"video/mp4":"image/jpeg")).toLowerCase();
    let ok=["image/jpeg","image/png","image/webp","image/heic","image/heif","video/mp4","video/mpeg","video/mov","video/avi","video/webm","application/pdf","text/plain"];
    if(!ok.includes(mt)) return res.status(200).json({reply:"I received your file, but I cannot read this file type yet. Please send it as PDF, photo, video, or screenshot the pages and send as photo."});
    let data=String(image); if(data.includes(","))data=data.split(",").pop();
    if(data.length>14000000) return res.status(200).json({reply:"This file is too big for me to read here. Please send a smaller PDF, or screenshot the important pages and send as photo."});
    parts.push({ inline_data:{ mime_type:mt, data }});
    if(mt==="application/pdf")parts[0].text=(message||"Read this PDF and explain it clearly. Summarize main points.");
  }
  contents.push({ role: "user", parts });

  let lastError="";
  const needNews=/news|trending|war|latest|today|update|price|score|weather|election|happening/i.test(message||"");
  let newsText="";
  if(needNews){
   const feeds=["https://feeds.bbci.co.uk/news/world/rss.xml","https://www.aljazeera.com/xml/rss/all.xml","https://punchng.com/feed/","https://www.vanguardngr.com/feed/"];
   for(let f of feeds){try{let rr=await fetch(f,{signal:AbortSignal.timeout(6000)});let tt=await rr.text();
    let items=[...tt.matchAll(/<item>[\s\S]*?<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>[\s\S]*?(?:<pubDate>([\s\S]*?)<\/pubDate>)?[\s\S]*?<\/item>/g)].slice(0,15);
    newsText+=items.map(m=>"- "+m[1].replace(/<[^>]+>/g,"").trim()+" ("+(m[2]||"").trim()+")").join("\n")+"\n";
   }catch(e){}}
  }
  const attempts=[];
  if(KEYS[0])attempts.push([KEYS[0],"gemini-3.5-flash-lite",needNews&&!newsText.trim()]);
  if(KEYS[1])attempts.push([KEYS[1],"gemini-3.5-flash-lite",false]);
  if(KEYS[0])attempts.push([KEYS[0],"gemini-3.5-flash-lite",false]);
  for(let [KEY,model,useSearch] of attempts){
     try{
      let body={systemInstruction:{parts:[{text:system+"\nToday is "+new Date().toDateString()+". For latest/news use ONLY these headlines, give date, do not say you have no internet or cannot provide real-time news. If headlines are listed, answer from them with dates. Headlines: "+newsText+" Plain text only, no ** markdown."}]},contents,generationConfig:{temperature:0.7,maxOutputTokens:700}};
      if(useSearch)body.tools=[{google_search:{}}];
      let r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${KEY}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
      let j=await r.json().catch(()=>({}));
      if(r.ok){
        let reply=j?.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("").trim();
        if(reply)return res.status(200).json({reply:reply.replace(/\*\*/g,"")});
      }
      lastError=(j?.error?.message||("HTTP "+r.status))+" ["+model+"]";
     }catch(e){lastError=e.message;}
  }
  return res.status(502).json({ error: "Nova AI busy: " + lastError });
}

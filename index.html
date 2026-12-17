<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>BitNova</title>
<link rel="manifest" href="/manifest.json"><link rel="icon" href="/icon-192.png"><meta name="theme-color" content="#050807">
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://unpkg.com/@tonconnect/ui@latest/dist/tonconnect-ui.min.js"></script>
<script src="https://unpkg.com/tonweb@0.0.66/dist/tonweb.js"></script>
<style>
html,body{overflow-x:hidden}body{background:#050807;color:white;font-family:sans-serif;padding-bottom:180px;min-height:100vh}
.card{background:#0e1a17;border:1px solid #1e2e28;border-radius:20px}.whitepaper{background:white;color:black;border-radius:20px}
.orange{background:linear-gradient(to right,#ff7a00,#ff9500)}.dark-btn{background:#1e2e28}
.circle{width:130px;height:130px;border-radius:50%;border:6px solid #1e2e28;border-top-color:#00e676;border-right-color:#00e676;display:flex;align-items:center;justify-content:center;font-size:36px}
.bottom{position:fixed;bottom:0;left:0;right:0;background:#0a120f;border-top:1px solid #1e2e28;display:flex;justify-content:space-around;padding:10px 0 14px;z-index:50}
.nav-btn{font-size:11px;text-align:center;color:#9ca3af}.mine-center{width:58px;height:58px;background:#ff7a00;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;margin-top:-28px;border:4px solid #050807}
input,select,textarea{background:#0a120f!important;color:white!important;border:1px solid #1e2e28;color-scheme:dark}
.kyc-badge{padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700}.kyc-pending{background:#3b2f00;color:#facc15}.kyc-approved{background:#052e16;color:#4ade80}
.tab-btn{flex:1;padding:8px;border-radius:12px;font-size:13px;font-weight:700;background:#1e2e28}.tab-btn.active{background:#ff7a00;color:black}
.progress{height:10px;background:#1e2e28;border-radius:999px;overflow:hidden}.progress-fill{height:100%;background:linear-gradient(to right,#00e676,#ff7a00)}
.locked{background:#374151!important;color:#9ca3af!important}label.small{font-size:11px;color:#9ca3af}
.chat-box{height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:10px;background:#0a120f;border-radius:16px}
.msg-me{align-self:flex-end;background:#ff7a00;color:black;padding:8px 12px;border-radius:16px;max-width:80%;font-size:14px}
.msg-them{align-self:flex-start;background:#1e2e28;padding:8px 12px;border-radius:16px;max-width:80%;font-size:14px}
.no-scrollbar::-webkit-scrollbar{display:none}
#kycSubmitWrap{position:sticky;bottom:92px;z-index:40;background:#0e1a17;padding:10px 0 4px}
#sponsorModal,#googleModal{position:fixed;inset:0;background:rgba(0,0,0,.94);z-index:100;display:none;align-items:center;justify-content:center;padding:16px;overflow-y:auto}
#sponsorModal.show,#googleModal.show{display:flex}
.captcha-box{background:#111827;border:1px dashed #f59e0b;border-radius:14px;padding:12px;text-align:center}
</style>
<script>window.tapSubmitKYC=function(e){e?.preventDefault();var b=document.getElementById('kycSubmitBtn');if(b)b.textContent='⏳ Checking...';window.submitKYC?.().catch(err=>alert(err.message));};</script>
</head>
<body class="max-w-md mx-auto p-4">

<div id="sponsorModal"><div class="card p-4 w-full max-w-md" style="background:#0a120f">
<div class="flex justify-between"><p class="text-xs text-gray-400">📣 SPONSOR AD</p><p id="sponsorTimer" class="text-xs font-bold bg-[#1e2e28] px-3 py-1 rounded-full">15s</p></div>
<p id="sponsorTitle" class="font-bold text-lg mt-2"></p><div id="sponsorMedia" class="mt-3 rounded-xl overflow-hidden bg-black"></div>
<button id="sponsorVisitBtn" onclick="visitSponsor()" class="w-full py-3 bg-blue-600 rounded-xl font-bold mt-3 hidden">🔗 Visit Sponsor</button>
<button id="sponsorCloseBtn" onclick="closeSponsorAd()" class="locked w-full py-4 rounded-xl font-bold mt-3" disabled>⏳ Please watch...</button>
</div></div>

<!-- GOOGLE NEW USER POPUP -->
<div id="googleModal"><div class="card p-5 w-full max-w-md my-6" style="background:#0a120f;border:1px solid #f59e0b">
<p class="font-bold text-lg">👋 Complete Sign Up</p>
<p class="text-xs text-yellow-300">No referral code, no BitNova account.</p>
<label class="small">1. FULL NAME</label><input id="gFullName" placeholder="e.g. John Peter Musa" class="w-full p-3 rounded-xl mt-1 mb-2">
<label class="small">2. NICKNAME (unique, no space)</label><input id="gNickname" placeholder="e.g. johnnova" class="w-full p-3 rounded-xl mt-1 mb-2">
<label class="small">3. REFERRAL CODE *</label><input id="gRefCode" placeholder="BN-XXXXXX or BITNOVA" class="w-full p-3 rounded-xl mt-1 mb-2 uppercase">
<label class="small">4. COUNTRY</label><select id="gCountry" class="w-full p-3 rounded-xl mt-1 mb-3"><option value="">Select Country</option></select>
<div class="captcha-box"><p class="text-xs text-gray-400">🤖 5. BOT CHECK - Solve:</p><p id="gCaptchaQ" class="font-bold text-xl text-yellow-300"></p>
<div class="flex gap-2 mt-2"><input id="gCaptchaA" type="number" placeholder="Answer" class="flex-1 p-3 rounded-xl text-center"><button onclick="newCaptcha('g')" class="px-4 bg-[#1e2e28] rounded-xl">🔄</button></div></div>
<button onclick="completeGoogleSignup()" id="gCompleteBtn" class="orange w-full py-4 rounded-xl font-bold mt-4">✅ CREATE MY ACCOUNT</button>
<button onclick="cancelGoogleSignup()" class="w-full py-3 bg-red-600 rounded-xl font-bold mt-2">Cancel</button>
<p id="gMsg" class="text-xs text-yellow-300 text-center mt-2"></p>
</div></div>

<div class="flex justify-between items-center mb-3">
<div class="flex items-center gap-2"><img src="/icon-192.png" class="w-10 h-10 rounded-xl" onerror="this.style.display='none'"><div><p class="font-bold leading-none">BitNova</p><p class="text-[10px] text-gray-400">V1.9.0 • LIVE</p></div></div>
<div class="flex gap-2"><button onclick="openNotifications()" class="w-10 h-10 rounded-xl bg-[#0e1a17] relative">🔔<span id="notifDot" class="hidden absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span></button><button onclick="toggleMenu()" class="w-10 h-10 rounded-xl bg-[#0e1a17]">☰</button></div></div>
<div class="bg-orange-500 text-black text-center text-xs font-bold py-1.5 rounded-xl mb-3">⚡ 0.18/h • 💎 REAL TON/USDT • 🔒 BNVA MAINNET</div>
<div id="installBanner" class="hidden card p-4 mb-3"><button onclick="installApp()" class="orange w-full py-3 rounded-xl font-bold">📲 INSTALL</button></div>
<div id="menu" class="card p-4 mb-4 hidden">
<button onclick="showPage('home')" class="w-full text-left py-2">🏠 Home</button><button onclick="showPage('wallet')" class="w-full text-left py-2">💼 Wallet</button>
<button onclick="showPage('kyc')" class="w-full text-left py-2">🪪 KYC</button><button onclick="showPage('team')" class="w-full text-left py-2">👥 Team</button>
<button onclick="showPage('chat')" class="w-full text-left py-2">💬 Chat Core Team</button><button onclick="showPage('whitepaper')" class="w-full text-left py-2">📄 Whitepaper</button>
<button onclick="enableMineNotifications()" class="w-full text-left py-2">🔔 Mining Reminder</button><button onclick="installApp()" class="w-full text-left py-2">📲 Install</button>
<button onclick="forceUpdate()" class="w-full text-left py-2">🔄 Check Update</button>
<button id="menuFounder" onclick="showPage('founder')" class="w-full text-left py-2 text-yellow-400 font-bold hidden">🛡️ Core Team</button>
<button onclick="logout()" class="w-full text-left py-2 text-red-400">🚪 Sign out</button></div>
<div id="notifPanel" class="card p-4 mb-4 hidden"><div class="flex justify-between"><p class="font-bold">🔔 Notifications</p><button onclick="closeNotifications()">✕</button></div><div id="notifList" class="text-sm mt-2">None</div></div>
<div id="bannedBox" class="hidden card p-6 text-center" style="border:1px solid red"><p class="font-bold text-red-400 text-xl">🚫 BANNED</p><button onclick="showPage('chat')" class="orange w-full py-3 rounded-xl font-bold mt-4">💬 Appeal</button></div>

<!-- AUTH -->
<div id="authBox" class="card p-4">
<h2 class="font-bold text-lg">Login / Create Account</h2>
<p class="text-xs text-yellow-300 mb-3">New user: fill all 5. No referral code, no sign up.</p>
<label class="small">1. FULL NAME (new user)</label><input id="regFullName" placeholder="e.g. John Peter Musa" class="w-full p-3 rounded-xl mt-1 mb-2">
<label class="small">2. NICKNAME (new, unique, no space)</label><input id="regNickname" placeholder="e.g. johnnova" class="w-full p-3 rounded-xl mt-1 mb-2">
<label class="small">EMAIL</label><input id="email" type="email" placeholder="Email" class="w-full p-3 rounded-xl mt-1 mb-2">
<label class="small">PASSWORD</label><input id="password" type="password" placeholder="Password" class="w-full p-3 rounded-xl mt-1 mb-1">
<button onclick="forgotPassword()" class="text-xs text-blue-400 font-bold mb-3">🔑 Forgot Password? Reset by Email</button>
<label class="small block">3. REFERRAL CODE * (new user)</label><input id="regRefCode" placeholder="BN-XXXXXX" class="w-full p-3 rounded-xl mt-1 mb-2 uppercase">
<label class="small">4. COUNTRY</label><select id="regCountry" class="w-full p-3 rounded-xl mt-1 mb-3"><option value="">Select Country</option></select>
<div class="captcha-box mb-3"><p class="text-xs text-gray-400">🤖 5. BOT CHECK / CAPTCHA - Solve:</p><p id="captchaQ" class="font-bold text-xl text-yellow-300"></p>
<div class="flex gap-2 mt-2"><input id="captchaA" type="number" placeholder="Answer" class="flex-1 p-3 rounded-xl text-center"><button onclick="newCaptcha('main')" class="px-4 bg-[#1e2e28] rounded-xl">🔄 New</button></div></div>
<button id="signupBtn" class="orange w-full py-3 rounded-xl font-bold mb-2">Sign Up</button>
<button id="loginBtn" class="dark-btn w-full py-3 rounded-xl font-bold mb-2">Login (old user)</button>
<button id="googleBtn" class="w-full py-3 rounded-xl bg-[#1e2e28] font-bold">Login / Sign Up with Google</button>
<button onclick="installApp()" class="w-full py-3 rounded-xl bg-green-600 font-bold mt-2">📲 INSTALL</button>
<p id="authMsg" class="text-sm text-yellow-300 mt-2"></p>
</div>

<div id="homePage"><div id="appBox" class="hidden">
<div class="card p-5"><p class="text-[11px] text-gray-400">YOUR BALANCE</p>
<p id="helloUser" class="text-sm font-bold text-green-400"></p>
<h1 class="text-4xl font-bold"><span id="balance">0.0000</span> <span class="text-base text-orange-400">BNVA</span></h1>
<p class="text-xs mt-1">Mined: <span id="minedBalance" class="text-green-400 font-bold">0</span> • <span id="userCountryText"></span></p>
<p class="text-xs mt-2"><span class="bg-green-900 text-green-300 px-2 py-1 rounded-full">⚡ <span id="rateText">0.18</span>/h</span> • <span id="timer">24:00:00</span></p>
<p class="text-xs text-green-400 mt-2">Base 0.18 + <span id="boostText">0%</span> (<span id="teamCountText">0</span> team)</p>
<p class="text-xs mt-2">KYC: <span id="kycBadgeHome" class="kyc-badge kyc-pending">NOT SUBMITTED</span> <span id="founderBadge" class="hidden bg-yellow-500 text-black px-2 py-1 rounded-full text-xs font-bold">🛡️ CORE TEAM</span></p>
<div class="flex items-center gap-4 mt-5"><div class="circle">⚡</div><div><p class="text-xl font-bold"><span id="rateText2">0.18</span>/h</p><p class="text-green-400 font-bold">24H SESSION</p><p class="text-xs"><span id="dailyText">4.32</span>/day</p></div></div>
<button id="mineBtn" class="orange w-full py-4 rounded-xl font-bold mt-5">⚡ START MINING - 24H</button>
<button onclick="enableMineNotifications()" class="w-full py-2.5 bg-green-600 rounded-xl font-bold mt-2 text-sm">🔔 Enable Mining Reminder</button>
<div class="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mt-4"><p class="text-xs font-bold text-red-300">🔒 BNVA LOCKED UNTIL MAINNET</p><button onclick="showPage('kyc')" class="w-full py-2.5 bg-yellow-500 text-black rounded-xl font-bold mt-2 text-sm">🪪 KYC</button></div></div>
<div class="grid grid-cols-2 gap-3 mt-3"><div class="card p-4">👥 TEAM<p class="font-bold text-lg"><span id="teamCount">0</span></p></div><div class="card p-4">BOOST<p class="font-bold text-lg text-green-400">+<span id="boost2">0</span>%</p></div></div>
<div class="card p-5 mt-3"><p class="font-bold">🌍 Global Supply LIVE</p>
<div class="flex justify-between text-sm mt-2"><span class="text-green-400 font-bold">Mined: <span id="globalMined">0</span></span><span class="text-orange-400 font-bold">Remaining: <span id="globalRemaining">5,000,000,000</span></span></div>
<div class="progress mt-2"><div id="supplyBar" class="progress-fill"></div></div>
<p class="text-[11px] mt-2">Users: <span id="globalUsers">0</span> • KYC Approved: <span id="globalKycApproved">0</span> • Pending: <span id="globalKycPending">0</span> • Auto-Rejected: <span id="globalKycAuto">0</span></p>
<button onclick="window.open('https://tonviewer.com/UQAjdSbJxwDJr0AcQj9fXWeLO6A6s7lEsF_uBoqRsfZdbaL_','_blank')" class="w-full py-2.5 bg-green-600 rounded-xl font-bold mt-3 text-sm">🔍 Verify 3B Mining Pool</button></div>
<button onclick="showPage('chat')" class="w-full py-4 bg-green-600 rounded-xl font-bold mt-3">💬 CHAT CORE TEAM</button>
<div class="card p-5 mt-3"><button onclick="installApp()" class="orange w-full py-3 rounded-xl font-bold">📲 INSTALL</button><button onclick="forceUpdate()" class="w-full py-3 bg-[#1e2e28] rounded-xl font-bold mt-2">🔄 Check Update</button></div>
<div class="grid grid-cols-3 gap-3 mt-3">
<button onclick="showPage('wallet')" class="card p-4 text-center">💼<p class="text-xs">Wallet</p></button>
<button onclick="showPage('kyc')" class="card p-4 text-center">🪪<p class="text-xs">KYC</p></button>
<button onclick="showPage('team')" class="card p-4 text-center">👥<p class="text-xs">Team</p></button>
<button onclick="showPage('whitepaper')" class="card p-4 text-center">📄<p class="text-xs">Paper</p></button>
<button onclick="showPage('chat')" class="card p-4 text-center">💬<p class="text-xs">Chat</p></button>
<button onclick="showPage('founder')" class="card p-4 text-center" id="quickFounder" style="display:none">🛡️<p class="text-xs">Core Team</p></button></div>
<div id="versionCard" class="card p-4 mt-5 hidden"><p class="font-bold">V1.9.0 - Referral Signup (Core Only)</p></div>
</div></div>

<div id="chatPage" class="hidden"><div class="card p-5"><p class="font-bold text-lg">💬 Chat Core Team</p><div id="chatBox" class="chat-box mt-3"></div><div class="flex gap-2 mt-3"><input id="chatInput" placeholder="Message" class="flex-1 p-3 rounded-xl"><button onclick="sendChat()" class="orange px-5 rounded-xl font-bold">Send</button></div><button onclick="showPage('home')" class="w-full py-3 bg-black rounded-xl font-bold mt-3">Back</button></div></div>

<div id="walletPage" class="hidden">
<div class="flex justify-between items-center mb-3"><button class="w-10 h-10 rounded-full bg-[#121c18]">⛶</button><button class="px-5 py-2.5 rounded-full bg-[#16211d] font-bold">👛 Wallet ⌄</button><div class="flex gap-2"><button onclick="openNotifications()" class="w-10 h-10 rounded-full bg-[#121c18]">🕐</button><button onclick="toggleMenu()" class="w-10 h-10 rounded-full bg-[#121c18]">⚙️</button></div></div>
<p id="userEmail" class="text-center text-xs text-gray-400 mb-3"></p>
<div class="card p-5" style="border:1px solid #22c55e"><p class="font-bold">💎 Real TON &amp; USDT Wallet</p><p class="text-xs text-gray-400">Connect Tonkeeper, receive/send real TON &amp; USDT (TON network).</p>
<p id="tonAddrText" class="text-xs break-all mt-3 bg-black/40 p-3 rounded-xl">Not connected</p><div id="ton-connect" class="mt-3 flex justify-center"></div>
<div class="grid grid-cols-2 gap-3 mt-3 text-center"><div class="card p-3" style="background:#0a120f"><p class="text-xs">TON</p><p class="font-bold" id="realTonBal">0</p></div><div class="card p-3" style="background:#0a120f"><p class="text-xs">USDT</p><p class="font-bold" id="realUsdtBal">0</p></div></div>
<button onclick="refreshRealBalances()" class="w-full py-2.5 bg-[#1e2e28] rounded-xl font-bold mt-3 text-sm">🔄 Refresh</button>
<div class="flex gap-2 mt-4"><button onclick="showSendReceive('receive')" id="receiveTabBtn" class="tab-btn active">⬇️ Receive</button><button onclick="showSendReceive('send')" id="sendTabBtn" class="tab-btn">⬆️ Send</button></div>
<div id="receiveBox" class="mt-3 text-center"><img id="receiveQr" class="w-44 h-44 mx-auto rounded-xl bg-white p-2 hidden"><p id="receiveAddr" class="text-[11px] break-all bg-black/40 p-3 rounded-xl mt-3">Connect first</p><button onclick="copyTonAddress()" class="orange w-full py-3 rounded-xl font-bold mt-3">📋 Copy Address</button></div>
<div id="sendBox" class="mt-3 hidden"><select id="sendCoin" class="w-full p-3 rounded-xl mb-2"><option value="TON">TON</option><option value="USDT">USDT (TON)</option></select>
<input id="sendTo" placeholder="Receiver UQ.../EQ..." class="w-full p-3 rounded-xl mb-2"><input id="sendAmount" type="number" step="0.000001" placeholder="Amount" class="w-full p-3 rounded-xl mb-2">
<button onclick="sendRealCrypto()" class="w-full py-4 bg-green-600 rounded-xl font-bold">⬆️ SEND REAL</button><p id="sendMsg" class="text-xs text-center mt-2"></p></div></div>
<p class="font-bold text-lg mt-5">Crypto ›</p><div class="rounded-[24px] bg-[#121c18] mt-2 overflow-hidden">
<div class="flex gap-3 p-4 border-b border-white/5"><img src="https://assets.coingecko.com/coins/images/17980/large/ton_symbol.png" class="w-12 h-12 rounded-full"><div class="flex-1"><p class="font-bold">TON ✔</p><p class="text-sm text-gray-400"><span id="priceTON">$--</span> <span id="changeTON"></span></p></div><b id="listTonBal">0</b></div>
<div class="flex gap-3 p-4 border-b border-white/5"><img src="/icon-192.png" class="w-12 h-12 rounded-full"><div class="flex-1"><p class="font-bold">BNVA TON</p><p class="text-sm text-orange-400">Unverified</p></div><div class="text-right"><b id="balance2">0</b><p class="text-xs">🔒 Mainnet</p></div></div>
<div class="flex gap-3 p-4 border-b border-white/5"><img src="https://assets.coingecko.com/coins/images/325/large/Tether.png" class="w-12 h-12 rounded-full"><div class="flex-1"><p class="font-bold">USDT TON</p><p class="text-sm text-gray-400"><span id="priceUSDT">$1</span> <span id="changeUSDT"></span></p></div><b id="listUsdtBal">0</b></div>
<div class="flex gap-3 p-4"><img src="https://assets.coingecko.com/coins/images/279/large/ethereum.png" class="w-12 h-12 rounded-full"><div class="flex-1"><p class="font-bold">ETH</p><p class="text-sm text-gray-400"><span id="priceETH">$--</span> <span id="changeETH"></span></p></div><b>0</b></div></div>
<p class="font-bold mt-5">Perpetuals ›</p><div class="flex gap-3 overflow-x-auto mt-2 no-scrollbar">
<button onclick="alert('🔒')" class="min-w-[118px] bg-[#121c18] rounded-[22px] p-4 text-left"><p class="font-bold">BTC 50X</p><p id="perpBTC">+0%</p></button>
<button onclick="alert('🔒')" class="min-w-[118px] bg-[#121c18] rounded-[22px] p-4 text-left"><p class="font-bold">ETH 50X</p><p id="perpETH">+0%</p></button>
<button onclick="alert('🔒')" class="min-w-[118px] bg-[#121c18] rounded-[22px] p-4 text-left"><p class="font-bold">TON 20X</p><p id="perpTON">+0%</p></button></div>
<div class="card p-5 mt-4"><p class="font-bold">🔐 BNVA Internal Wallet</p><p class="text-xs text-gray-400">Seed hidden.</p>
<div id="internalNoWallet" class="mt-3"><button onclick="createInternalWallet()" class="orange w-full py-3 rounded-xl font-bold">CREATE WALLET</button>
<textarea id="importSeedInput" placeholder="12/24 word seed" class="w-full p-3 rounded-xl mt-3" rows="3"></textarea>
<button onclick="importInternalWallet()" class="w-full py-3 bg-blue-600 rounded-xl font-bold mt-2">📥 IMPORT</button></div>
<div id="internalHasWallet" class="hidden mt-3"><p id="internalAddr" class="text-[11px] break-all bg-black/40 p-3 rounded-xl"></p>
<p id="internalSeed" class="text-sm bg-black/40 p-3 rounded-xl text-gray-400 mt-3">•••• ••••</p>
<button id="seedToggleBtn" onclick="toggleSeed()" class="w-full py-3 bg-yellow-500 text-black rounded-xl font-bold mt-3">👁️ Show Seed</button>
<button onclick="removeInternalWallet()" class="w-full py-2 bg-red-600 rounded-xl font-bold mt-2 text-sm">Remove</button></div>
<button class="locked w-full py-3 rounded-xl font-bold mt-4" onclick="alert('BNVA locked until Mainnet')">🔒 BNVA LOCKED</button></div>
</div>

<div id="kycPage" class="hidden"><div class="card p-5">
<div class="flex justify-between"><p class="font-bold text-lg">🪪 KYC</p><span id="kycBadge" class="kyc-badge kyc-pending">NOT SUBMITTED</span></div>
<label class="small">FULL NAME</label><input id="kycName" class="w-full p-3 rounded-xl mt-1 mb-2">
<label class="small">🎂 DOB</label><input id="kycDob" type="date" class="w-full p-3 rounded-xl mt-1 mb-2">
<label class="small">🌍 COUNTRY</label><select id="kycCountry" class="w-full p-3 rounded-xl mt-1 mb-2"><option value="">Select</option></select>
<label class="small">ID NUMBER</label><input id="kycIdNumber" class="w-full p-3 rounded-xl mt-1 mb-2">
<select id="kycIdType" class="w-full p-3 rounded-xl mb-3"><option>National ID</option><option>Passport</option><option>Driver License</option><option>Voter Card</option><option>NIN Slip</option></select>
<label class="block w-full py-3 bg-[#1e2e28] rounded-xl font-bold text-center">📸 FRONT ID<input type="file" id="kycIdFile" accept="image/*" class="hidden"></label>
<p id="kycIdStatus" class="text-xs mt-1">❌ No front ID</p><img id="kycIdPreview" class="w-full rounded-xl mt-2 hidden" style="max-height:200px;object-fit:cover">
<label class="block w-full py-4 bg-yellow-500 text-black rounded-xl font-bold text-center mt-3">📸 SELFIE WITH ID<input type="file" id="kycSelfieFile" accept="image/*" class="hidden"></label>
<p id="kycSelfieStatus" class="text-xs mt-1">❌ No selfie</p><img id="kycSelfiePreview" class="w-full rounded-xl mt-2 hidden" style="max-height:240px;object-fit:cover">
<div id="kycSubmitWrap"><button id="kycSubmitBtn" onclick="tapSubmitKYC(event)" class="orange w-full py-4 rounded-xl font-bold">🤖 SUBMIT KYC</button><p id="kycMsg" class="text-xs text-center mt-2"></p></div>
<div style="height:80px"></div></div></div>

<div id="teamPage" class="hidden"><div class="card p-5"><p class="font-bold">👥 Team +5% each</p>
<div class="grid grid-cols-3 gap-2 mt-3 text-center"><div class="card p-3">TEAM<b class="block" id="refTotal">0</b></div><div class="card p-3">BOOST<b class="block text-green-400">+<span id="refBoost">0</span>%</b></div><div class="card p-3">RATE<b class="block"><span id="refRate">0.18</span>/h</b></div></div>
<p class="text-xs text-gray-400 mt-4">YOUR REFERRAL CODE</p>
<p id="myRefCode" class="text-2xl font-bold text-center bg-black/40 p-4 rounded-xl text-yellow-300 tracking-widest">Loading...</p>
<button onclick="copyMyCode()" class="w-full py-3 bg-yellow-500 text-black rounded-xl font-bold mt-2">📋 Copy Referral Code</button>
<p class="text-xs text-gray-400 mt-4">YOUR REFERRAL LINK</p><p class="text-xs bg-black/40 p-3 rounded-xl break-all" id="refLink"></p>
<button onclick="copyRef()" class="orange w-full py-3 rounded-xl font-bold mt-3">Copy Link</button>
<button onclick="shareRef()" class="w-full py-3 bg-green-600 rounded-xl font-bold mt-2">📤 Share Invite</button>
<div id="teamList" class="mt-3"></div></div></div>

<div id="whitepaperPage" class="hidden"><div class="whitepaper p-5">
<h1 class="text-2xl font-bold text-center">📄 BitNova Whitepaper</h1><p class="text-center text-xs text-gray-500">V1.9.0 • Dec 2026 • TON • Complete</p>
<h2 class="font-bold mt-4">1. Abstract</h2><p class="text-sm">BitNova BNVA mobile mining on TON, standalone PWA not Telegram Mini App. 24h mining, referral, KYC, Mainnet withdrawal, auto reminder.</p>
<h2 class="font-bold mt-4">2. Registration</h2><p class="text-sm">Full Name, unique Nickname, compulsory Referral Code, Country, Captcha bot check. No referral code, no sign up, including Google popup. Forgot password by email reset. DOB only in KYC.</p>
<h2 class="font-bold mt-4">3. Token</h2><p class="text-sm">BNVA, TON, 5,000,000,000 supply, 9 decimals, 0.18/h, 4.32/day, +5% referral, 24h session, locked until Mainnet.<br>Contract: <span class="break-all">EQA0umWOSJjflpu-mRmPIut0VVuxba0p_Zy6UNEtJ2iMfu0c</span></p>
<h2 class="font-bold mt-4">4. Distribution &amp; Pool</h2><p class="text-sm">60% Community 3B, 20% Core 1B, 10% Marketing 500M, 10% Liquidity 500M.<br>Mining Pool: <span class="break-all font-bold">UQAjdSbJxwDJr0AcQj9fXWeLO6A6s7lEsF_uBoqRsfZdbaL_</span></p>
<button onclick="window.open('https://tonviewer.com/UQAjdSbJxwDJr0AcQj9fXWeLO6A6s7lEsF_uBoqRsfZdbaL_','_blank')" class="w-full py-3 bg-green-600 text-white rounded-xl font-bold mt-3">🔍 Verify 3B Pool</button>
<h2 class="font-bold mt-4">5. KYC</h2><p class="text-sm">18+, ID + selfie, auto bot rejects duplicate/fake/under18, Core review, approved protected, live count.</p>
<h2 class="font-bold mt-4">6. Wallet</h2><p class="text-sm">Real TON/USDT via Tonkeeper send/receive, BNVA seed hidden, live prices.</p>
<h2 class="font-bold mt-4">7. Sponsor Ads</h2><p class="text-sm">Short direct sponsor ad may show before mining, views/clicks counted, supports servers.</p>
<h2 class="font-bold mt-4">8. Roadmap &amp; Disclaimer</h2><p class="text-sm">Mainnet, liquidity/exchange, staking/games/NFT. No guaranteed profit, never share seed, DYOR.</p>
<button onclick="showPage('home')" class="w-full py-3 bg-black text-white rounded-xl font-bold mt-4">Back</button><div style="height:60px"></div></div></div>

<div id="founderPage" class="hidden"><div class="card p-5"><p class="font-bold text-yellow-400 text-lg">🛡️ Core Team</p>
<div id="founderPinBox" class="mt-3"><input id="founderPinInput" type="password" inputmode="numeric" placeholder="PIN" class="w-full p-3 rounded-xl"><button onclick="checkFounderPin()" class="orange w-full py-3 rounded-xl font-bold mt-2">Unlock</button><p id="unlockMsg" class="text-xs text-center mt-2"></p></div>
<div id="founderContent" class="hidden">
<div class="grid grid-cols-2 gap-3 mt-4"><div class="card p-3">USERS<p class="font-bold" id="fTotalUsers">0</p></div><div class="card p-3">MINED<p class="font-bold" id="fTotalMined">0</p></div><div class="card p-3">KYC APPROVED<p class="font-bold text-green-400" id="fKycApproved">0</p></div><div class="card p-3">PENDING<p class="font-bold" id="fKycPending">0</p></div><div class="card p-3">AUTO-REJ<p class="font-bold text-red-400" id="fKycAuto">0</p></div><div class="card p-3">BANNED<p class="font-bold" id="fBanned">0</p></div></div>
<div class="card p-4 mt-4" style="background:#0a120f;border:1px solid #f59e0b"><p class="font-bold text-yellow-300">📣 Direct Sponsor Ad</p>
<p class="text-xs mt-2">Status: <b id="sponsorStatusText"></b><br>Views <b id="sponsorViewsText">0</b> Clicks <b id="sponsorClicksText">0</b></p>
<input id="sponsorTitleInput" placeholder="Title" class="w-full p-3 rounded-xl mt-2"><select id="sponsorTypeInput" class="w-full p-3 rounded-xl mt-2"><option value="video">Video</option><option value="image">Image</option></select>
<input id="sponsorMediaInput" placeholder="https media URL" class="w-full p-3 rounded-xl mt-2"><input id="sponsorLinkInput" placeholder="https link" class="w-full p-3 rounded-xl mt-2">
<div class="grid grid-cols-2 gap-2 mt-2"><input id="sponsorDurationInput" type="number" value="15" class="p-3 rounded-xl"><input id="sponsorDaysInput" type="number" value="7" class="p-3 rounded-xl"></div>
<button onclick="saveSponsorAd()" class="w-full py-3 bg-yellow-500 text-black rounded-xl font-bold mt-3">▶️ ACTIVATE</button>
<button onclick="testSponsorAd()" class="w-full py-3 bg-blue-600 rounded-xl font-bold mt-2">👁️ Test</button>
<button onclick="stopSponsorAd()" class="w-full py-3 bg-red-600 rounded-xl font-bold mt-2">⏹️ STOP</button></div>
<div class="card p-4 mt-4" style="background:#0a120f"><p class="font-bold">💰 Restore</p><input id="restoreEmail" class="w-full p-3 rounded-xl mt-2"><input id="restoreAmount" type="number" class="w-full p-3 rounded-xl mt-2"><div class="flex gap-2 mt-2"><button onclick="restoreBalance('add')" class="flex-1 py-3 bg-green-600 rounded-xl font-bold">ADD</button><button onclick="restoreBalance('set')" class="flex-1 py-3 bg-yellow-500 text-black rounded-xl font-bold">SET</button></div></div>
<div class="card p-4 mt-4" style="background:#0a120f"><p class="font-bold">💬 Chats</p><div id="coreChatList"></div><div id="coreChatReplyBox" class="hidden"><p id="coreChatWith" class="text-xs"></p><div id="coreChatBox" class="chat-box" style="height:240px"></div><div class="flex gap-2 mt-2"><input id="coreChatInput" class="flex-1 p-3 rounded-xl"><button onclick="sendCoreChat()" class="bg-green-600 px-4 rounded-xl font-bold">Send</button></div></div></div>
<div class="card p-4 mt-4" style="background:#0a120f"><p class="font-bold">👥 Users</p><input id="userSearch" class="w-full p-3 rounded-xl mt-2" oninput="renderUsers()"><div id="founderUserList"></div></div>
<div class="card p-4 mt-4" style="background:#0a120f"><p class="font-bold">📣 Push All</p><input id="founderMsgTitle" class="w-full p-3 rounded-xl mt-2"><textarea id="founderMsgText" class="w-full p-3 rounded-xl mt-2"></textarea><button onclick="sendToAll()" class="orange w-full py-3 rounded-xl font-bold mt-2">SEND</button></div>
<p class="font-bold mt-4">KYC Review</p><div id="founderKycList"></div></div>
<button onclick="showPage('home')" class="w-full py-3 bg-black rounded-xl font-bold mt-4">Back</button></div></div>

<div style="height:140px"></div>
<div class="bottom max-w-md mx-auto"><button onclick="showPage('home')" class="nav-btn">🏠<br>Home</button><button onclick="showPage('wallet')" class="nav-btn">💼<br>Wallet</button><div class="mine-center" onclick="document.getElementById('mineBtn')?.click()">⚡</div><button onclick="showPage('chat')" class="nav-btn">💬<br>Chat</button><button onclick="showPage('team')" class="nav-btn">👥<br>Team</button></div>

<script>
const COUNTRIES=["Nigeria","Ghana","Kenya","South Africa","Cameroon","Uganda","Tanzania","Ethiopia","Egypt","Morocco","Senegal","Ivory Coast","Mali","Niger","Angola","Zambia","Zimbabwe","Rwanda","Liberia","Sierra Leone","Guinea","Benin","Togo","Congo","DR Congo","United States","United Kingdom","Canada","India","Pakistan","Bangladesh","Indonesia","Philippines","Vietnam","Thailand","Malaysia","China","Japan","Australia","Germany","France","Spain","Italy","Netherlands","Ukraine","Russia","Turkey","Saudi Arabia","UAE","Brazil","Mexico","Other"];
['regCountry','kycCountry','gCountry'].forEach(id=>{const s=document.getElementById(id);COUNTRIES.forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;s.appendChild(o);});});
document.getElementById('regCountry').value='Nigeria';document.getElementById('gCountry').value='Nigeria';
(function(){const r=new URLSearchParams(location.search).get('ref');if(r){localStorage.setItem('bitnova_ref',r);const v=r.toUpperCase();document.getElementById('regRefCode').value=v;document.getElementById('gRefCode').value=v;}})();
window.isCoreTeam=false;window.kycData={};window.isBanned=false;let deferredPrompt=null;
window.captcha={main:0,g:0};
window.newCaptcha=function(which){const a=2+Math.floor(Math.random()*8),b=2+Math.floor(Math.random()*8),plus=Math.random()>.4;window.captcha[which]=plus?a+b:a*b;const q=plus?a+" + "+b+" = ?":a+" × "+b+" = ?";document.getElementById(which==='g'?'gCaptchaQ':'captchaQ').textContent=q;document.getElementById(which==='g'?'gCaptchaA':'captchaA').value='';};
newCaptcha('main');newCaptcha('g');
window.checkCaptcha=function(which){const v=parseInt(document.getElementById(which==='g'?'gCaptchaA':'captchaA').value);return v===window.captcha[which];};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;document.getElementById('installBanner')?.classList.remove('hidden');});
if('serviceWorker' in navigator){navigator.serviceWorker.register('/sw.js').then(r=>r.update()).catch(()=>{});let r=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!r){r=true;location.reload();}});}
window.forceUpdate=async()=>{try{for(const r of await navigator.serviceWorker.getRegistrations())await r.update();for(const k of await caches.keys())await caches.delete(k);}catch(e){}location.href=location.pathname+'?v='+Date.now();};
window.installApp=async()=>{if(deferredPrompt){deferredPrompt.prompt();}else alert('Chrome ⋮ → Install');};
window.showPage=p=>{if(p==="founder"&&!window.isCoreTeam)return alert("Core only");['homePage','walletPage','kycPage','teamPage','whitepaperPage','founderPage','chatPage'].forEach(id=>document.getElementById(id).classList.add('hidden'));document.getElementById(p+'Page').classList.remove('hidden');document.getElementById('menu').classList.add('hidden');scrollTo(0,0);if(p==='wallet'){refreshPrices();refreshRealBalances();}};
window.toggleMenu=()=>document.getElementById('menu').classList.toggle('hidden');
window.openNotifications=()=>document.getElementById('notifPanel').classList.remove('hidden');
window.closeNotifications=()=>document.getElementById('notifPanel').classList.add('hidden');
window.showSendReceive=t=>{document.getElementById('receiveBox').classList.toggle('hidden',t!=='receive');document.getElementById('sendBox').classList.toggle('hidden',t!=='send');};
window.copyRef=()=>{navigator.clipboard.writeText(document.getElementById('refLink').textContent);alert("Link copied");};
window.copyMyCode=()=>{navigator.clipboard.writeText(document.getElementById('myRefCode').textContent.trim());alert("Code copied");};
window.shareRef=async()=>{const text="Join BitNova mining. My referral code: "+document.getElementById('myRefCode').textContent.trim()+"\n"+document.getElementById('refLink').textContent;if(navigator.share)await navigator.share({title:"BitNova",text});else{navigator.clipboard.writeText(text);alert("Invite copied");}};
window.copyTonAddress=()=>{const a=localStorage.getItem("bitnova_ton_addr");a?navigator.clipboard.writeText(a)&&alert("Copied"):alert("Connect first");};
window.calcAge=d=>{if(!d)return 0;const x=new Date(d),n=new Date();let a=n.getFullYear()-x.getFullYear();if(n<new Date(n.getFullYear(),x.getMonth(),x.getDate()))a--;return a;};
</script>

<script type="module">
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut, sendPasswordResetEmail, deleteUser } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase, ref, set, get, update, push, onValue, remove, runTransaction } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
const app=initializeApp({apiKey:"AIzaSyD3YEMrI40tSuwiDCCpAGa8JekuP6nAixk",authDomain:"bitnova-b7a29.firebaseapp.com",databaseURL:"https://bitnova-b7a29-default-rtdb.firebaseio.com",projectId:"bitnova-b7a29",storageBucket:"bitnova-b7a29.firebasestorage.app",messagingSenderId:"871537343779",appId:"1:871537343779:web:2aec83d659feef9e8a6096"});
const auth=getAuth(app),db=getDatabase(app),provider=new GoogleAuthProvider();
const CORE="ifnankpak533@gmail.com",TOTAL=5e9,BASE=.18,USDT="EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs";
let balance=0,loaded=false,mining=false,timerInt,uid=null,start=0,last=0,kycStatus="NOT SUBMITTED",refs=0,country="",allUsers={},allKyc={},chatUid=null,reminder,seedVis=false,seedT,sponsor=null,sponInt,sponAfter,sponTest,pendingGoogle=null,myCode="",myNick="";
const $=id=>document.getElementById(id),rate=()=>BASE*(1+refs*.05),fmt=n=>Math.floor(n).toLocaleString(),esc=s=>String(s||"").replace(/</g,"&lt;");
function updRate(){const r=rate();$("rateText").textContent=r.toFixed(3);$("rateText2").textContent=r.toFixed(3);$("dailyText").textContent=(r*24).toFixed(2);$("boostText").textContent=refs*5+"%";$("boost2").textContent=refs*5;$("teamCount").textContent=refs;$("teamCountText").textContent=refs;$("refTotal").textContent=refs;$("refBoost").textContent=refs*5;$("refRate").textContent=r.toFixed(3);}
function upd(){$("balance").textContent=balance.toFixed(4);$("balance2").textContent=balance.toFixed(4);$("minedBalance").textContent=balance.toFixed(4);}
function setKyc(st){kycStatus=String(st||"NOT SUBMITTED").toUpperCase();$("kycBadge").textContent=kycStatus;$("kycBadgeHome").textContent=kycStatus;const c=kycStatus==="APPROVED"?"kyc-badge kyc-approved":"kyc-badge kyc-pending";$("kycBadge").className=c;$("kycBadgeHome").className=c;if(kycStatus==="APPROVED")$("kycSubmitBtn").textContent="✅ KYC APPROVED";}
function kycCounts(){const a=new Set(),p=new Set(),au=new Set();Object.entries(allKyc).forEach(([u,v])=>{const s=String(v.status||"").toUpperCase();if(s==="APPROVED")a.add(u);else if(s==="PENDING")p.add(u);if(v.autoRejected&&s!=="APPROVED")au.add(u);});Object.entries(allUsers).forEach(([u,v])=>{if(String(v.kycStatus||"").toUpperCase()==="APPROVED"){a.add(u);p.delete(u);au.delete(u);}});$("globalKycApproved").textContent=a.size;$("globalKycPending").textContent=p.size;$("globalKycAuto").textContent=au.size;$("fKycApproved").textContent=a.size;$("fKycPending").textContent=p.size;$("fKycAuto").textContent=au.size;if(uid&&a.has(uid))setKyc("APPROVED");}
async function save(){if(!uid||!loaded)return;try{const s=await get(ref(db,"users/"+uid));if(s.exists()&&Number(s.val().balance||0)>balance)balance=Number(s.val().balance);localStorage.setItem("bitnova_balance_"+uid,balance);await update(ref(db,"users/"+uid),{balance:+balance.toFixed(4),miningStart:start,kycStatus,country});upd();}catch(e){}}
async function notify(t,b){try{const r=await navigator.serviceWorker.ready;await r.showNotification(t,{body:b,icon:"/icon-192.png",tag:"mine",renotify:true});}catch(e){}}
async function remind(){const k="rem_"+uid+"_"+start;if(!uid||!start||localStorage.getItem(k))return;localStorage.setItem(k,1);await push(ref(db,"notifications/"+uid),{title:"⚡ Time to tap mine again!",text:"Tap START MINING",createdAt:Date.now(),read:false});notify("⚡ Time to tap mine again!","24h finished");}
function schedule(){clearTimeout(reminder);if(!start)return;const w=start+864e5-Date.now();w<=0?remind():reminder=setTimeout(remind,Math.min(w,2147483647));}
window.enableMineNotifications=async()=>{alert(await Notification.requestPermission()==="granted"?"✅ Reminder ON":"❌ Blocked");schedule();};
function runTimer(){clearInterval(timerInt);timerInt=setInterval(()=>{const el=Math.floor((Date.now()-start)/1000);if(el>=86400){mining=false;clearInterval(timerInt);$("mineBtn").textContent="⚡ START MINING - 24H";save();remind();return;}$("timer").textContent=new Date((86400-el)*1000).toISOString().substr(11,8);const s=Math.floor((Date.now()-last)/1000);if(s>0){balance+=s*rate()/3600;last=Date.now();upd();}if(el%10===0)save();},1000);}

/* REFERRAL SYSTEM */
function cleanCode(c){return String(c||"").trim().toUpperCase().replace(/\s+/g,"");}
function makeCode(){const ch="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let s="";for(let i=0;i<6;i++)s+=ch[Math.floor(Math.random()*ch.length)];return "BN-"+s;}
async function uniqueCode(){for(let i=0;i<20;i++){const c=makeCode();const s=await get(ref(db,"referralCodes/"+c));if(!s.exists())return c;}return makeCode();}
async function resolveReferrer(code,selfUid){
 code=cleanCode(code);if(!code)throw new Error("Referral code required. No code, no sign up.");
 if(code==="BITNOVA")return "CORE_BITNOVA";
 const s=await get(ref(db,"referralCodes/"+code));
 if(s.exists()){const owner=typeof s.val()==="string"?s.val():s.val().uid;if(owner===selfUid)throw new Error("You cannot use your own code");return owner;}
 // old link uid support
 const u=await get(ref(db,"users/"+code));if(u.exists()&&code!==selfUid)return code;
 const users=await get(ref(db,"users"));let found=null;
 if(users.exists())users.forEach(c=>{if(cleanCode(c.val().referralCode)===code)found=c.key;});
 if(found&&found!==selfUid)return found;
 throw new Error("Invalid referral code. Check code from inviter.");
}
async function validateProfile(full,nick){
 full=full.trim();nick=nick.trim().toLowerCase().replace(/^@/,"");
 if(full.length<5||!full.includes(" "))throw new Error("Enter Full Name (first + last)");
 if(!/^[a-z0-9_]{3,20}$/.test(nick))throw new Error("Nickname 3-20 letters/numbers/_ no space");
 const s=await get(ref(db,"nicknames/"+nick));if(s.exists())throw new Error("Nickname taken, choose another");
 return{full,nick};
}
async function createRecord(user,data){
 const code=await uniqueCode();
 await set(ref(db,"users/"+user.uid),{email:user.email,fullName:data.full,nickname:data.nick,referralCode:code,referredBy:data.referrer,usedReferralCode:data.usedCode,balance:0,createdAt:Date.now(),miningStart:0,kycStatus:"NOT SUBMITTED",country:data.country,banned:false});
 await set(ref(db,"referralCodes/"+code),user.uid);
 await set(ref(db,"nicknames/"+data.nick),user.uid);
 return code;
}
async function ensureMyCode(v){
 if(v.referralCode){myCode=v.referralCode;await set(ref(db,"referralCodes/"+myCode),uid).catch(()=>{});}
 else{myCode=await uniqueCode();await update(ref(db,"users/"+uid),{referralCode:myCode});await set(ref(db,"referralCodes/"+myCode),uid);}
 if(v.nickname){myNick=v.nickname;await set(ref(db,"nicknames/"+myNick),uid).catch(()=>{});}
 $("myRefCode").textContent=myCode;$("refLink").textContent="https://bitnovatoken-ten.vercel.app/?ref="+myCode;
 $("helloUser").textContent="👋 "+(v.fullName||v.nickname||"")+(v.nickname?" (@"+v.nickname+")":"");
}
window.forgotPassword=async()=>{const email=$("email").value.trim();if(!email)return alert("Type your email first, then tap Forgot Password");try{await sendPasswordResetEmail(auth,email);$("authMsg").textContent="✅ Reset link sent to "+email+". Check inbox/spam.";alert("✅ Password reset email sent");}catch(e){$("authMsg").textContent="❌ "+e.message;}};
$("signupBtn").onclick=async()=>{
 try{
  if(!checkCaptcha('main')){newCaptcha('main');throw new Error("Captcha wrong, solve bot check again");}
  const{full,nick}=await validateProfile($("regFullName").value,$("regNickname").value);
  const usedCode=cleanCode($("regRefCode").value),countryVal=$("regCountry").value;
  if(!countryVal)throw new Error("Select country");
  const referrer=await resolveReferrer(usedCode,null);
  $("authMsg").textContent="Creating account...";
  const cred=await createUserWithEmailAndPassword(auth,$("email").value.trim(),$("password").value);
  await createRecord(cred.user,{full,nick,country:countryVal,referrer,usedCode});
 }catch(e){$("authMsg").textContent="❌ "+e.message;}
};
$("loginBtn").onclick=async()=>{try{await signInWithEmailAndPassword(auth,$("email").value.trim(),$("password").value);}catch(e){$("authMsg").textContent="❌ "+e.message+" Use Forgot Password if needed.";}};
$("googleBtn").onclick=async()=>{
 try{
  const r=await signInWithPopup(auth,provider);
  const s=await get(ref(db,"users/"+r.user.uid));
  if(s.exists())return; // old user login
  pendingGoogle=r.user;
  $("gFullName").value=r.user.displayName||"";
  $("gNickname").value=(r.user.email.split("@")[0]||"").replace(/[^a-z0-9_]/gi,"").toLowerCase().slice(0,15);
  if($("regRefCode").value)$("gRefCode").value=$("regRefCode").value;
  newCaptcha('g');$("googleModal").classList.add("show");
 }catch(e){$("authMsg").textContent="❌ "+e.message;}
};
window.completeGoogleSignup=async()=>{
 try{
  if(!pendingGoogle)throw new Error("Google session expired, try again");
  if(!checkCaptcha('g')){newCaptcha('g');throw new Error("Captcha wrong");}
  const{full,nick}=await validateProfile($("gFullName").value,$("gNickname").value);
  const usedCode=cleanCode($("gRefCode").value),countryVal=$("gCountry").value;
  if(!countryVal)throw new Error("Select country");
  const referrer=await resolveReferrer(usedCode,pendingGoogle.uid);
  $("gCompleteBtn").textContent="⏳ Creating...";
  await createRecord(pendingGoogle,{full,nick,country:countryVal,referrer,usedCode});
  pendingGoogle=null;$("googleModal").classList.remove("show");location.reload();
 }catch(e){$("gMsg").textContent="❌ "+e.message;$("gCompleteBtn").textContent="✅ CREATE MY ACCOUNT";}
};
window.cancelGoogleSignup=async()=>{try{if(pendingGoogle)await deleteUser(pendingGoogle);}catch(e){await signOut(auth);}pendingGoogle=null;$("googleModal").classList.remove("show");alert("Sign up cancelled. Referral code required.");};

/* SPONSOR */
const sponActive=()=>sponsor&&sponsor.enabled&&sponsor.mediaUrl&&+sponsor.expiresAt>Date.now();
function listenSponsor(){onValue(ref(db,"settings/sponsorAd"),s=>{sponsor=s.exists()?s.val():null;$("sponsorStatusText").textContent=sponActive()?"ACTIVE":"None";$("sponsorViewsText").textContent=sponsor?.views||0;$("sponsorClicksText").textContent=sponsor?.clicks||0;});}
window.saveSponsorAd=async()=>{const title=$("sponsorTitleInput").value.trim(),mediaUrl=$("sponsorMediaInput").value.trim();if(!title||!mediaUrl.startsWith("https://"))return alert("Title + https URL");await set(ref(db,"settings/sponsorAd"),{enabled:true,title,mediaType:$("sponsorTypeInput").value,mediaUrl,linkUrl:$("sponsorLinkInput").value.trim(),duration:+$("sponsorDurationInput").value||15,expiresAt:Date.now()+(+$("sponsorDaysInput").value||7)*864e5,views:0,clicks:0});alert("✅ Active");};
window.stopSponsorAd=async()=>update(ref(db,"settings/sponsorAd"),{enabled:false});
window.testSponsorAd=()=>sponActive()?showSponsor(true,null):alert("No sponsor");
function showSponsor(test,after){sponTest=test;sponAfter=after;$("sponsorTitle").textContent=sponsor.title;$("sponsorVisitBtn").classList.toggle("hidden",!sponsor.linkUrl);$("sponsorMedia").innerHTML=sponsor.mediaType==="image"?`<img src="${esc(sponsor.mediaUrl)}" class="w-full" style="max-height:55vh;object-fit:contain">`:`<video src="${esc(sponsor.mediaUrl)}" class="w-full" autoplay playsinline controls style="max-height:55vh"></video>`;$("sponsorModal").classList.add("show");let left=+sponsor.duration||15;const b=$("sponsorCloseBtn");b.disabled=true;b.className="locked w-full py-4 rounded-xl font-bold mt-3";$("sponsorTimer").textContent=left+"s";clearInterval(sponInt);sponInt=setInterval(()=>{left--;$("sponsorTimer").textContent=Math.max(0,left)+"s";if(left<=0){clearInterval(sponInt);b.disabled=false;b.className="orange w-full py-4 rounded-xl font-bold mt-3";b.textContent=test?"✅ Close":"⚡ START MINING NOW";if(!test)runTransaction(ref(db,"settings/sponsorAd/views"),v=>(+v||0)+1);}},1000);}
window.visitSponsor=()=>{if(!sponTest)runTransaction(ref(db,"settings/sponsorAd/clicks"),v=>(+v||0)+1);open(sponsor.linkUrl,"_blank");};
window.closeSponsorAd=async()=>{$("sponsorModal").classList.remove("show");$("sponsorMedia").innerHTML="";const a=sponAfter;sponAfter=null;if(a)await a();};

/* CORE / CHAT / LIVE */
window.checkFounderPin=async()=>{let pin=localStorage.getItem("bitnova_core_pin")||"1234";try{const s=await get(ref(db,"settings/coreTeamPin"));if(s.exists())pin=String(s.val());}catch(e){}if($("founderPinInput").value.trim()===pin){$("founderPinBox").classList.add("hidden");$("founderContent").classList.remove("hidden");}else $("unlockMsg").textContent="❌ Wrong PIN";};
window.restoreBalance=async(mode)=>{const email=$("restoreEmail").value.trim().toLowerCase(),amt=parseFloat($("restoreAmount").value);let f;Object.entries(allUsers).forEach(([u,v])=>{if((v.email||"").toLowerCase()===email)f=[u,v];});if(!f)return alert("Not found");const nb=mode==="add"?+f[1].balance+amt:amt;await update(ref(db,"users/"+f[0]),{balance:+nb.toFixed(4)});alert("✅ "+nb);};
window.quickRestore=e=>$("restoreEmail").value=e;
window.removeUser=async(u,e)=>{if(confirm("Remove "+e)){await remove(ref(db,"users/"+u));await remove(ref(db,"kyc/"+u));}};
window.renderUsers=()=>{const q=($("userSearch")?.value||"").toLowerCase();let h="";Object.entries(allUsers).forEach(([u,v])=>{if(q&&!JSON.stringify(v).toLowerCase().includes(q))return;h+=`<div class="card p-3 mb-2" style="background:#0a120f"><p class="text-xs font-bold break-all">${esc(v.fullName||"")} @${esc(v.nickname||"")}</p><p class="text-[11px] break-all">${esc(v.email)} • ${esc(v.referralCode||"")} • ${(+v.balance||0).toFixed(4)}</p><div class="flex gap-2 mt-2"><button onclick="quickRestore('${esc(v.email)}')" class="flex-1 py-2 bg-green-600 rounded-xl text-xs font-bold">Restore</button><button onclick="openCoreChat('${u}','${esc(v.email)}')" class="flex-1 py-2 bg-blue-600 rounded-xl text-xs font-bold">Chat</button><button onclick="removeUser('${u}','${esc(v.email)}')" class="flex-1 py-2 bg-red-600 rounded-xl text-xs font-bold">Remove</button></div></div>`;});$("founderUserList").innerHTML=h;};
window.sendChat=async()=>{const t=$("chatInput").value.trim();if(!t)return;$("chatInput").value="";await push(ref(db,"chats/"+uid+"/messages"),{from:"user",text:t,createdAt:Date.now()});await update(ref(db,"chats/"+uid),{email:auth.currentUser.email,lastText:t});};
window.openCoreChat=(u,e)=>{chatUid=u;$("coreChatReplyBox").classList.remove("hidden");$("coreChatWith").textContent=e;onValue(ref(db,"chats/"+u+"/messages"),s=>{let h="";s.forEach(c=>h+=`<div class="${c.val().from==="core"?"msg-me":"msg-them"}">${esc(c.val().text)}</div>`);$("coreChatBox").innerHTML=h;});};
window.sendCoreChat=async()=>{const t=$("coreChatInput").value.trim();if(t){$("coreChatInput").value="";await push(ref(db,"chats/"+chatUid+"/messages"),{from:"core",text:t,createdAt:Date.now()});}};
function startLive(){
 onValue(ref(db,"users"),s=>{let total=0,count=0,my=0,team="",banned=0;allUsers={};s.forEach(c=>{const v=c.val();allUsers[c.key]=v;count++;total+=+v.balance||0;if(v.banned)banned++;if(v.referredBy===uid&&!v.banned){my++;team+=`<div class="border-b py-2 text-xs">${esc(v.fullName||v.email)} @${esc(v.nickname||"")} +5%</div>`;}});refs=my;updRate();$("teamList").innerHTML=team;$("globalMined").textContent=fmt(total);$("globalRemaining").textContent=fmt(TOTAL-total);$("globalUsers").textContent=count;$("supplyBar").style.width=Math.max(.1,total/TOTAL*100)+"%";$("fTotalUsers").textContent=count;$("fTotalMined").textContent=fmt(total);$("fBanned").textContent=banned;renderUsers();kycCounts();});
 onValue(ref(db,"kyc"),s=>{allKyc={};let h="";s.forEach(c=>{const v=c.val();allKyc[c.key]=v;h+=`<div class="card p-3 mb-2" style="background:#0a120f"><p class="font-bold text-sm">${esc(v.name)} (${esc(v.email)})</p><p class="text-xs">${esc(v.status)}</p><div class="grid grid-cols-2 gap-2 mt-2"><img src="${v.idPhoto}" class="w-full rounded-xl" style="height:110px;object-fit:cover"><img src="${v.selfie}" class="w-full rounded-xl" style="height:110px;object-fit:cover"></div><div class="flex gap-2 mt-2"><button onclick="reviewKYC('${c.key}','APPROVED')" class="flex-1 py-2 bg-green-600 rounded-xl font-bold">Approve</button><button onclick="reviewKYC('${c.key}','REJECTED')" class="flex-1 py-2 bg-red-600 rounded-xl font-bold">Reject</button></div></div>`;});$("founderKycList").innerHTML=h;kycCounts();});
 if(window.isCoreTeam)onValue(ref(db,"chats"),s=>{let h="";s.forEach(c=>h+=`<button onclick="openCoreChat('${c.key}','${esc(c.val().email||"")}')" class="w-full text-left card p-3 mb-2" style="background:#0a120f"><p class="text-xs font-bold truncate">${esc(c.val().email||"")}</p><p class="text-xs truncate">${esc(c.val().lastText||"")}</p></button>`);$("coreChatList").innerHTML=h;});
 listenSponsor();
}
window.refreshPrices=async()=>{try{const d=await(await fetch("https://api.coingecko.com/api/v3/simple/price?ids=tether,the-open-network,bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true")).json();const s=(i,c,v)=>{if(v){$(i).textContent="$"+(+v.usd).toLocaleString();const ch=v.usd_24h_change||0;$(c).textContent=(ch>=0?"+":"")+ch.toFixed(2)+"%";$(c).style.color=ch>=0?"#4ade80":"#f87171";}};s("priceTON","changeTON",d["the-open-network"]);s("priceUSDT","changeUSDT",d.tether);s("priceETH","changeETH",d.ethereum);}catch(e){}};
window.logout=async()=>{await save();await signOut(auth);location.reload();};
const WORDS="apple river ocean mountain silver golden nova bitcoin wallet crypto future freedom secure private digital token chain block energy solar lunar star planet rocket tiger eagle lion falcon bridge castle forest desert island valley harbor crystal diamond emerald ruby sapphire thunder lightning rainbow sunset sunrise winter summer spring autumn".split(" ");
const addrFromSeed=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return "UQ"+btoa(s+h).replace(/[^A-Za-z0-9_-]/g,"").slice(0,46);};
window.createInternalWallet=()=>{const seed=Array.from({length:12},()=>WORDS[Math.floor(Math.random()*WORDS.length)]).join(" ");localStorage.setItem("bitnova_internal_"+uid,JSON.stringify({seed,addr:addrFromSeed(seed)}));showWallet();};
window.importInternalWallet=()=>{const seed=$("importSeedInput").value.trim().toLowerCase();if(![12,24].includes(seed.split(/\s+/).length))return alert("12/24 words");localStorage.setItem("bitnova_internal_"+uid,JSON.stringify({seed,addr:addrFromSeed(seed)}));showWallet();};
window.removeInternalWallet=()=>{if(confirm("Remove?")){localStorage.removeItem("bitnova_internal_"+uid);location.reload();}};
function hideSeed(){seedVis=false;$("internalSeed").textContent="•••• ••••";$("seedToggleBtn").textContent="👁️ Show Seed";}
window.toggleSeed=()=>{if(seedVis)return hideSeed();if(!confirm("Show seed?"))return;seedVis=true;$("internalSeed").textContent=JSON.parse(localStorage.getItem("bitnova_internal_"+uid)).seed;$("seedToggleBtn").textContent="🙈 Hide";setTimeout(hideSeed,30000);};
function showWallet(){const r=localStorage.getItem("bitnova_internal_"+uid);if(!r)return;$("internalNoWallet").classList.add("hidden");$("internalHasWallet").classList.remove("hidden");$("internalAddr").textContent=JSON.parse(r).addr;hideSeed();}
const hash=s=>{let h=0;for(let i=0;i<s.length;i+=7)h=(h*31+s.charCodeAt(i))>>>0;return h+"-"+s.length;};
function photo(id,prev,st,key){$(id).onchange=e=>{const f=e.target.files[0];if(!f)return;window.kycData[key+"Size"]=f.size;const r=new FileReader();r.onload=()=>{window.kycData[key]=r.result;$(prev).src=r.result;$(prev).classList.remove("hidden");$(st).textContent="✅ Selected";};r.readAsDataURL(f);};}
photo("kycIdFile","kycIdPreview","kycIdStatus","idPhoto");photo("kycSelfieFile","kycSelfiePreview","kycSelfieStatus","selfie");
window.submitKYC=async()=>{if(kycStatus==="APPROVED")return alert("✅ Approved");const name=$("kycName").value.trim(),dob=$("kycDob").value,c=$("kycCountry").value,idNum=$("kycIdNumber").value.trim().toUpperCase().replace(/[\s-]/g,"");if(!name||!dob||!c||!idNum||!window.kycData.idPhoto||!window.kycData.selfie)return alert("Fill all");let reason="";const age=calcAge(dob),ih=hash(window.kycData.idPhoto),sh=hash(window.kycData.selfie);if(age<18)reason="Under 18";else if(ih===sh)reason="Same image";else if(window.kycData.idPhotoSize<20000)reason="Image small";if(!reason){const s=await get(ref(db,"kyc"));s.forEach(x=>{if(x.key!==uid&&(x.val().idHash===ih||x.val().selfieHash===sh))reason="Duplicate photo";});}const status=reason?"REJECTED":"PENDING";await set(ref(db,"kyc/"+uid),{email:auth.currentUser.email,name,dob,age,country:c,idNumber:idNum,idType:$("kycIdType").value,idPhoto:window.kycData.idPhoto,selfie:window.kycData.selfie,idHash:ih,selfieHash:sh,status,autoRejected:!!reason,autoReason:reason,createdAt:Date.now()});setKyc(status);await save();alert(reason?"🤖 AUTO-REJECTED "+reason:"✅ PENDING");};
window.reviewKYC=async(u,st)=>{await update(ref(db,"kyc/"+u),{status:st,autoRejected:false});await update(ref(db,"users/"+u),{kycStatus:st});};
window.sendToAll=async()=>{const s=await get(ref(db,"users"));s.forEach(c=>push(ref(db,"notifications/"+c.key),{title:$("founderMsgTitle").value,text:$("founderMsgText").value,createdAt:Date.now(),read:false}));alert("Sent");};
window.tonUI=new TON_CONNECT_UI.TonConnectUI({manifestUrl:'https://bitnovatoken-ten.vercel.app/tonconnect-manifest.json',buttonRootId:'ton-connect'});
const friendly=r=>{try{return new TonWeb.utils.Address(r).toString(true,true,true);}catch(e){return r;}};
window.updateTonStatus=w=>{const a=w?.account?.address?friendly(w.account.address):localStorage.getItem("bitnova_ton_addr");if(a){localStorage.setItem("bitnova_ton_addr",a);$("tonAddrText").textContent="✅ "+a;$("receiveAddr").textContent=a;$("receiveQr").src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data="+encodeURIComponent(a);$("receiveQr").classList.remove("hidden");refreshRealBalances();}};
tonUI.onStatusChange(w=>w?updateTonStatus(w):localStorage.removeItem("bitnova_ton_addr"));
window.refreshRealBalances=async()=>{const a=localStorage.getItem("bitnova_ton_addr");if(!a)return;try{const j=await(await fetch("https://tonapi.io/v2/accounts/"+encodeURIComponent(a))).json();$("realTonBal").textContent=((+j.balance||0)/1e9).toFixed(4);$("listTonBal").textContent=$("realTonBal").textContent;}catch(e){}try{const j=await(await fetch("https://tonapi.io/v2/accounts/"+encodeURIComponent(a)+"/jettons/"+USDT)).json();$("realUsdtBal").textContent=((+j.balance||0)/1e6).toFixed(2);$("listUsdtBal").textContent=$("realUsdtBal").textContent;}catch(e){}};
window.sendRealCrypto=async()=>{const coin=$("sendCoin").value,to=$("sendTo").value.trim(),amt=parseFloat($("sendAmount").value);if(!tonUI.wallet||to.length<40||!amt)return alert("Connect + address + amount");if(!confirm("Send "+amt+" "+coin+"?"))return;try{let tx;if(coin==="TON")tx={validUntil:Math.floor(Date.now()/1000)+300,messages:[{address:to,amount:String(Math.round(amt*1e9))}]};else{const my=friendly(tonUI.wallet.account.address),j=await(await fetch("https://tonapi.io/v2/accounts/"+encodeURIComponent(my)+"/jettons/"+USDT)).json();const tw=new TonWeb(),body=await tw.token.jetton.JettonWallet.createTransferBody({jettonAmount:new TonWeb.utils.BN(Math.round(amt*1e6)),toAddress:new TonWeb.utils.Address(to),forwardAmount:new TonWeb.utils.BN(1),responseAddress:new TonWeb.utils.Address(my)});tx={validUntil:Math.floor(Date.now()/1000)+300,messages:[{address:j.wallet_address.address,amount:"50000000",payload:TonWeb.utils.bytesToBase64(await body.toBoc(false))}]};}await tonUI.sendTransaction(tx);alert("✅ Sent");}catch(e){alert(e.message);}};
async function startMining(){mining=true;start=Date.now();last=Date.now();$("mineBtn").textContent="⛏️ MINING ACTIVE";await save();runTimer();schedule();}
$("mineBtn").onclick=async()=>{if(!loaded||mining)return;if(sponActive())showSponsor(false,startMining);else await startMining();};
onAuthStateChanged(auth,async user=>{
 if(!user){$("authBox").classList.remove("hidden");$("appBox").classList.add("hidden");return;}
 uid=user.uid;loaded=false;window.isCoreTeam=user.email.toLowerCase()===CORE;
 const snap=await get(ref(db,"users/"+uid));
 if(!snap.exists()){ // Google pending or incomplete, wait popup, do not enter app
   $("authBox").classList.remove("hidden");$("appBox").classList.add("hidden");
   if(!pendingGoogle){pendingGoogle=user;$("gFullName").value=user.displayName||"";newCaptcha('g');$("googleModal").classList.add("show");}
   return;
 }
 const v=snap.val();
 $("menuFounder").classList.toggle("hidden",!window.isCoreTeam);$("founderBadge").classList.toggle("hidden",!window.isCoreTeam);
 $("quickFounder").style.display=window.isCoreTeam?"block":"none";$("versionCard").classList.toggle("hidden",!window.isCoreTeam);
 $("authBox").classList.add("hidden");$("appBox").classList.remove("hidden");$("userEmail").textContent=user.email;
 setKyc(v.kycStatus);country=v.country||"";$("userCountryText").textContent=country?"🌍 "+country:"";if(country)$("kycCountry").value=country;
 if(v.fullName)$("kycName").value=v.fullName;
 window.isBanned=!!v.banned&&!window.isCoreTeam;$("bannedBox").classList.toggle("hidden",!window.isBanned);
 balance=Math.max(+v.balance||0,parseFloat(localStorage.getItem("bitnova_balance_"+uid)||0));upd();loaded=true;
 await ensureMyCode(v);
 try{const ks=await get(ref(db,"kyc/"+uid));if(ks.exists()&&String(ks.val().status).toUpperCase()==="APPROVED")setKyc("APPROVED");}catch(e){}
 updateTonStatus(tonUI.wallet);showWallet();refreshPrices();startLive();updRate();
 onValue(ref(db,"chats/"+uid+"/messages"),s=>{let h="";s.forEach(c=>h+=`<div class="${c.val().from==="user"?"msg-me":"msg-them"}">${esc(c.val().text)}</div>`);$("chatBox").innerHTML=h;});
 onValue(ref(db,"notifications/"+uid),s=>{let h="",un=false;s.forEach(c=>{if(!c.val().read)un=true;h+=`<div class="border-b py-2"><b>${esc(c.val().title)}</b><p>${esc(c.val().text)}</p></div>`;});$("notifList").innerHTML=h||"None";$("notifDot").classList.toggle("hidden",!un);});
 if(v.miningStart&&Date.now()-v.miningStart<864e5){mining=true;start=v.miningStart;last=Date.now();$("mineBtn").textContent="⛏️ MINING ACTIVE";runTimer();schedule();}
});
</script>
</body></html>

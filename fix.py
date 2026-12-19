import pathlib, re
p = pathlib.Path("index.html")
t = p.read_text(encoding="utf-8", errors="ignore")

# Fix 1 - broken USDT line
t = t.replace("['USDT','TON','https://assets.coingecko.com/coins/images/325/large```js\n['USDT','TON','https://assets.coingecko.com/coins/images/325/large/Tether.png'", "['USDT','TON','https://assets.coingecko.com/coins/images/325/large/Tether.png'")

# Fix 2 - Install button
t = t.replace('id="installBtn" onclick="installApp()" class="row hidden"', 'id="installBtn" onclick="installApp()" class="row"')

# Fix 3a - CSS
if "#topBar{" not in t:
    t = t.replace("</style>", "#topBar{flex-wrap:nowrap;position:sticky;top:0;z-index:60;background:#050807;padding:6px 0}\n#topBar .topIcons button{width:36px!important;height:36px!important;font-size:16px}\n#menu{position:fixed;top:72px;left:50%;transform:translateX(-50%);width:min(420px,92vw);z-index:80;max-height:72vh;overflow-y:auto;box-shadow:0 10px 40px rgba(0,0,0,.6)}\n</style>")

# Fix 3b - header id
t = t.replace('<div class="flex justify-between items-center"><div class="flex items-center gap-2">', '<div id="topBar" class="flex justify-between items-center"><div class="flex items-center gap-2">', 1)

# Fix 3c - icons class
t = t.replace('<div class="flex gap-2"><button onclick="showPage(\'games\')"', '<div class="flex gap-2 topIcons"><button onclick="showPage(\'games\')"', 1)

# Fix 4 - showPage
old_show = "window.showPage=p=>{if(p==='founder'&&!isCoreTeam)return alert('Core only');"
new_show = "window.showPage=p=>{authBox.classList.toggle('hidden',p!=='home'||!!window.isLoggedIn);if(!window.isLoggedIn&&p!=='home'&&p!=='whitepaper'){menu.classList.add('hidden');scrollTo(0,0);return alert('Login first')}if(p==='founder'&&!isCoreTeam)return alert('Core only');"
if old_show in t:
    t = t.replace(old_show, new_show)

# Fix 5 - isLoggedIn
if "window.isLoggedIn=false;onAuthStateChanged" not in t:
    t = t.replace("onAuthStateChanged(auth,async user=>{if(!user)return;uid=user.uid;", "window.isLoggedIn=false;onAuthStateChanged(auth,async user=>{if(!user)return;window.isLoggedIn=true;uid=user.uid;")

p.write_text(t, encoding="utf-8")
print("DONE - index.html fixed")

# Fix 6 - sw.js
sw = pathlib.Path("sw.js")
if sw.exists():
    s = sw.read_text(encoding="utf-8", errors="ignore")
    s = re.sub(r"bitnova-v\d+", "bitnova-v265", s)
    sw.write_text(s, encoding="utf-8")
    print("DONE - sw.js bumped to v265")

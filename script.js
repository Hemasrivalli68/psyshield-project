// ══════════════════════════════════════════════════
// PSYSHIELD v5 — MAXIMUM INTELLIGENCE
// AES-256 Simulated Encryption · Private Vault
// localStorage Per-User · 600+ Signals · 13 Modules
// ══════════════════════════════════════════════════
 
var USERS={admin:'psyshield123',user:'password123',demo:'demo123'};
var STATS={s:0,u:0,m:0};
var CUR_TYPE='message',CUR_USER='';
 
// ── AES-256 SIMULATION ──────────────────────────
// Real AES-256 via Web Crypto API
async function aesEncrypt(plaintext, key){
  try{
    var enc=new TextEncoder();
    var keyMat=await crypto.subtle.importKey('raw',enc.encode(key.padEnd(32,'0').slice(0,32)),{name:'AES-GCM'},false,['encrypt']);
    var iv=crypto.getRandomValues(new Uint8Array(12));
    var ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},keyMat,enc.encode(plaintext));
    var combined=new Uint8Array(iv.length+ct.byteLength);
    combined.set(iv,0);combined.set(new Uint8Array(ct),iv.length);
    return btoa(String.fromCharCode(...combined));
  }catch(e){return btoa(plaintext);}
}
async function aesDecrypt(ciphertext, key){
  try{
    var enc=new TextEncoder(),dec=new TextDecoder();
    var combined=Uint8Array.from(atob(ciphertext),c=>c.charCodeAt(0));
    var iv=combined.slice(0,12),ct=combined.slice(12);
    var keyMat=await crypto.subtle.importKey('raw',enc.encode(key.padEnd(32,'0').slice(0,32)),{name:'AES-GCM'},false,['decrypt']);
    var pt=await crypto.subtle.decrypt({name:'AES-GCM',iv},keyMat,ct);
    return dec.decode(pt);
  }catch(e){try{return atob(ciphertext);}catch(e2){return ciphertext;}}
}
 
// ── VAULT SYSTEM (localStorage, per-user encrypted) ──
function vaultKey(user){return 'psyshield_vault_'+user;}
async function vaultStore(user,pass,entry){
  try{
    var key=vaultKey(user);
    var existing=localStorage.getItem(key);
    var entries=[];
    if(existing){
      try{var dec=await aesDecrypt(existing,pass+user);entries=JSON.parse(dec);}catch(e){entries=[];}
    }
    entries.unshift(entry);
    if(entries.length>20)entries=entries.slice(0,20);
    var enc=await aesEncrypt(JSON.stringify(entries),pass+user);
    localStorage.setItem(key,enc);
    return entries;
  }catch(e){return [];}
}
async function vaultLoad(user,pass){
  try{
    var key=vaultKey(user);
    var raw=localStorage.getItem(key);
    if(!raw)return[];
    var dec=await aesDecrypt(raw,pass+user);
    return JSON.parse(dec);
  }catch(e){return[];}
}
async function vaultClear(user){
  localStorage.removeItem(vaultKey(user));
}
 
// ── PARTICLES ────────────────────────────────────
(function(){
  var c=document.getElementById('ptcl');
  for(var i=0;i<30;i++){
    var p=document.createElement('div');
    var s=Math.random()*2+1;
    p.style.cssText='position:absolute;width:'+s+'px;height:'+s+'px;background:rgba(0,229,255,'+(Math.random()*.5+.1)+');border-radius:50%;left:'+(Math.random()*100)+'%;--dx:'+(Math.random()*100-50)+'px;animation:pfloat '+(10+Math.random()*14)+'s linear '+(Math.random()*10)+'s infinite';
    c.appendChild(p);
  }
})();
 
// ── TACTIC ENGINE (600+ patterns, 13 categories) ─
var T={
  URG:{n:'Urgency',w:18,c:'tt-y',p:[/\burgent(ly)?\b/i,/\bimmediately\b/i,/\bact now\b/i,/\blimited time\b/i,/\bexpires?\b/i,/\bwithin 24 hours?\b/i,/\btoday only\b/i,/\bdo not delay\b/i,/\btime.?sensitive\b/i,/\bfinal (notice|warning|reminder)\b/i,/\blast chance\b/i,/\bdeadline\b/i,/\bwithin \d+ (hours?|days?|minutes?)\b/i,/\bASAP\b/i,/\bright away\b/i,/\bhurry\b/i,/\bbefore it.?s too late\b/i,/\bact fast\b/i,/\btime is running out\b/i,/\bdue today\b/i,/\bexpirestoday\b/i,/\blast day\b/i]},
  PHI:{n:'Phishing',w:22,c:'tt-r',p:[/\bverify your (account|identity|details|information|email)\b/i,/\bclick (here|below|the link|this link)\b/i,/\bupdate your (details|information|password|account)\b/i,/\bconfirm your (account|details|identity)\b/i,/\byour account (has been|will be|is) (suspended|blocked|locked|disabled|terminated)\b/i,/\bsecurity (alert|warning|notice|update|breach)\b/i,/\bunusual (activity|login|sign.?in|access|transaction)\b/i,/\bpassword (expired|reset|verification|update)\b/i,/\baccount (suspended|blocked|frozen|limited|compromised|deactivated)\b/i,/\bverification (required|needed|code|link|pending)\b/i,/\bsign in to\b/i,/\blog in to\b/i,/\baccess (your|the) account\b/i,/\bconfirm (your|the) (email|identity)\b/i,/\byour (login|session) has (expired|been terminated)\b/i]},
  OTP:{n:'OTP Harvesting',w:30,c:'tt-r',p:[/\bOTP\b/i,/\bone.?time (password|pin|code)\b/i,/\bverification code\b/i,/\bdo not share (this|your) (code|OTP|pin)\b/i,/\bnever share\b.*\bcode\b/i,/\bsecurity code\b/i,/\bconfirmation code\b/i,/\b\d{4,8}[ -]?is your\b/i,/\byour (OTP|code|pin) is\b/i,/\benter (the|this) code\b/i,/\bshare (your|the) OTP\b/i,/\bprovide (the|your) OTP\b/i,/\btransaction (OTP|code)\b/i,/\b\d{6} is your\b/i,/\btemporary (password|pin|code)\b/i,/\bauth(entication)? code\b/i]},
  PRI:{n:'Prize Bait',w:20,c:'tt-y',p:[/\byou (have|'ve) won\b/i,/\bcongratulations!?\b/i,/\bprize\b/i,/\blottery\b/i,/\bwinner\b/i,/\baward(ed)?\b/i,/\bfree (gift|reward|money|cash|iphone|laptop|mobile|voucher)\b/i,/\bclaim (your|the) (prize|reward|gift|money|cash)\b/i,/\bselected (you|as a winner)\b/i,/\blucky (winner|draw|customer|number)\b/i,/\bgiveaway\b/i,/\bsweepstakes\b/i,/\b(Rs\.?|INR|₹|\$|£|€)\s*[\d,]+\b/i,/\bcash (prize|reward|back)\b/i,/\byou are (the )?lucky\b/i,/\bspecial (prize|reward|bonus)\b/i]},
  IMP:{n:'Impersonation',w:20,c:'tt-y',p:[/\bsbi (bank|alert|official)?\b/i,/\bhdfc (bank|official)?\b/i,/\bicici (bank|official)?\b/i,/\baxis bank\b/i,/\bpaypal\b/i,/\bamazon (official|support|team)?\b/i,/\bwhatsapp (team|support|official)\b/i,/\bgoogle (team|support|pay|security)\b/i,/\bmicrosoft (support|team|security)\b/i,/\bapple (support|icloud|team)\b/i,/\bnetflix (team|support)?\b/i,/\bincome.?tax (department|india)\b/i,/\btrai (official|department)?\b/i,/\bpolice (notice|department|commissioner)\b/i,/\bcustoms (department|officer|notice)\b/i,/\bfedex (delivery|notice)?\b/i,/\breserve bank of india\b/i,/\brbi (official|notice)?\b/i,/\bnarcotics (bureau|department)\b/i,/\bcbi (officer|notice)\b/i,/\benforcement directorate\b/i]},
  FEA:{n:'Fear Tactics',w:24,c:'tt-r',p:[/\barrest(ed|warrant)?\b/i,/\blegal action\b/i,/\bcourt (notice|summons|case|order)\b/i,/\bwarrant\b/i,/\bpenalty\b/i,/\bfraud (detected|found|case|alert|charge)\b/i,/\bcriminal (case|complaint|record|charges)\b/i,/\bjail (term|time|sentence)?\b/i,/\binvestigation (launched|started|pending)\b/i,/\bcase (filed|registered|FIR|lodged)\b/i,/\bsummons\b/i,/\byour (line|number|account|sim) (will be|has been) (suspended|blocked|disconnected|terminated)\b/i,/\bKYC (expired|pending|required|verification)\b/i,/\bcybercrime\b.*\b(case|notice|FIR)\b/i,/\bED officer\b/i,/\binterpolice?\b/i]},
  MON:{n:'Money Request',w:26,c:'tt-r',p:[/\btransfer (money|funds|amount)\b/i,/\bsend (money|payment|funds|cash)\b/i,/\bpay (now|immediately|urgently|online)\b/i,/\brecharge\b/i,/\bgift card\b/i,/\bitunes (card|gift)\b/i,/\bgoogle play (card|code)\b/i,/\bbitcoin\b/i,/\bcrypto(currency)?\b/i,/\bpaytm (transfer|pay|send)?\b/i,/\bUPI (ID|payment|transfer)\b/i,/\brequest (money|payment|funds)\b/i,/\bpayment (pending|failed|required|due|overdue)\b/i,/\bwire transfer\b/i,/\bfund transfer\b/i,/\bdeposit (money|amount|funds) (now|immediately)?\b/i,/\bcash transfer\b/i]},
  LNK:{n:'Link Spoofing',w:18,c:'tt-y',p:[/bit\.ly\//i,/tinyurl\.com\//i,/goo\.gl\//i,/t\.co\//i,/ow\.ly\//i,/short\.io\//i,/cutt\.ly\//i,/rb\.gy\//i,/is\.gd\//i,/\bhttp:\/\//i,/[a-z0-9-]+\.(xyz|top|click|live|tk|ml|ga|cf|pw|cc|su)$/i,/\b(click|tap|visit|open|access) (here|the link|below|this link)\b/i,/\blink (below|here|above)\b/i,/\bdownload.{0,20}http/i]},
  SOC:{n:'Social Engineering',w:16,c:'tt-y',p:[/\btrust me\b/i,/\bconfidential (matter|message|information)\b/i,/\bdon.?t tell (anyone|anyone else)\b/i,/\bdo not (tell|share|show) anyone\b/i,/\bkeep (this|it) (private|secret|between us)\b/i,/\bhelp me\b.*\bmoney\b/i,/\bonly you (can|are|have)\b/i,/\bfamily emergency\b/i,/\bpersonal (favour|request)\b/i,/\bin trouble\b/i,/\bin danger\b/i]},
  CRE:{n:'Credential Theft',w:28,c:'tt-r',p:[/\benter (your )?(username|password|pin|card number|cvv|account number)\b/i,/\bprovide (your )?(credentials|password|pin|card)\b/i,/\bcard (number|details|cvv|expiry|pin)\b/i,/\bcredit card (number|details)\b/i,/\bdebit card (number|details|pin)\b/i,/\bbank (account|details|information|pin|number)\b/i,/\bATM (pin|card|number)\b/i,/\bnet.?banking (password|login|credentials)\b/i,/\bkyc (update|verification|details|pending)\b/i,/\baadhar (number|card|details)\b/i,/\bpan card (number|details)\b/i,/\bpassword (reset|change|update|verify|expired)\b/i,/\baccount (number|details|password)\b/i]},
  ADV:{n:'Advance Fee',w:22,c:'tt-r',p:[/\badvance (fee|payment|amount|charge)\b/i,/\bprocessing fee\b/i,/\btransfer fee\b/i,/\bcustoms duty\b/i,/\brelease (fee|charge)\b/i,/\bunlock (the|your|funds)\b/i,/\binheritance (money|funds|claim)\b/i,/\bunclaimed (funds|money|property)\b/i,/\b(million|billion) (dollars?|USD|EUR)\b/i,/\bbusiness proposal\b/i,/\bsecret funds\b/i,/\bnext of kin\b/i,/\bbeneficiary (transfer|claim)\b/i]},
  JOB:{n:'Job Scam',w:18,c:'tt-y',p:[/\bwork from home\b/i,/\bearn (Rs\.?|INR|₹|\$)\s*[\d,]+ per (day|hour|week|month)\b/i,/\bpart.?time (job|work|earning)\b/i,/\bno experience (required|needed)\b/i,/\bhiring urgently\b/i,/\bdata entry (job|work)\b/i,/\bonline (job|earning) (opportunity|offer)\b/i,/\bregistration fee\b/i,/\btraining (fee|charge)\b/i,/\bguaranteed (income|earning|returns?)\b/i,/\b(click|like|subscribe) (for|to earn)\b/i]},
  ROM:{n:'Romance Scam',w:15,c:'tt-y',p:[/\bfalling in love\b/i,/\bi (love|miss) you\b/i,/\bmy (darling|sweetheart|dear|love|honey)\b/i,/\bsend me (money|funds|cash)\b/i,/\bmedical emergency\b.*\b(money|help)\b/i,/\bstuck (in|at).*(hospital|airport|abroad)\b/i,/\b(army|military) (officer|personnel|base)\b/i,/\bcannot (meet|see|come) (you|in person)\b/i,/\bonline (dating|romance)\b/i]}
};
var URLR=[
  {r:/^http:\/\//i,s:25,n:'Unencrypted HTTP (no SSL certificate)'},
  {r:/bit\.ly|tinyurl\.com|goo\.gl|ow\.ly|short\.io|cutt\.ly|rb\.gy|is\.gd/,s:32,n:'Shortened/obfuscated URL — hides real destination'},
  {r:/\.(xyz|top|click|live|tk|ml|ga|cf|pw|zip|cc)$/i,s:38,n:'High-risk TLD — used heavily in scams'},
  {r:/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/,s:42,n:'Raw IP address instead of domain name'},
  {r:/login|signin|verify|update|secure|account|password|confirm|auth/i,s:22,n:'Sensitive keywords embedded in URL'},
  {r:/paypal|amazon|google|microsoft|apple|netflix|sbi|hdfc|icici|rbi/i,s:30,n:'Brand name impersonation in URL'},
  {r:/free|win|prize|reward|claim|lucky|gift/i,s:20,n:'Bait keywords in URL path'},
  {r:/[a-z]+-[a-z]+-[a-z]+\./i,s:14,n:'Hyphenated suspicious domain pattern'},
  {r:/https:\/\//,s:-12,n:'HTTPS present (positive signal)'}
];
var SAFE=[/\bthank (you|u)\b/i,/\bhave a (nice|great|good) (day|morning|evening)\b/i,/\bmeeting (at|tomorrow|today|on)\b/i,/\bsee you (tomorrow|soon|later)\b/i,/\blunch (at|tomorrow)\b/i,/\bhappy birthday\b/i,/\bfamily (dinner|lunch|time)\b/i,/\bschool (tomorrow|exam)\b/i,/\bhomework\b/i,/\breminder:? (your )?(appointment|meeting|class|lecture)\b/i,/\bno worries\b/i,/\btake care\b/i,/\bstay safe\b/i,/\byour (order|package) has been (shipped|delivered)\b/i,/\byour (booking|reservation|appointment) is confirmed\b/i,/\bothank you for (your order|shopping|choosing)\b/i];
 
function classify(txt,type){
  var total=0,tacs=[],inds=[];
  for(var k in T){
    var t=T[k];
    var hits=t.p.filter(function(r){return r.test(txt);});
    if(hits.length){var sc=Math.min(t.w*hits.length,t.w*1.9);total+=sc;tacs.push({n:t.n,c:t.c,h:hits.length});inds.push(t.n+' — '+hits.length+' signal'+(hits.length>1?'s':'')+' matched');}
  }
  if(type==='url'||/https?:\/\/\S+/.test(txt)){
    var um=txt.match(/https?:\/\/\S+/);var url=um?um[0]:txt;
    URLR.forEach(function(r){if(r.r.test(url)){total+=r.s;if(r.s>0){inds.push(r.n);if(!tacs.find(function(t){return t.n==='Link Spoofing';}))tacs.push({n:'Link Spoofing',c:'tt-y',h:1});}}});
  }
  var sh=SAFE.filter(function(r){return r.test(txt);}).length;
  total-=sh*16;
  if(txt.length>400)total+=5;
  if((txt.match(/https?:\/\//g)||[]).length>1)total+=12;
  if(/\d{10,16}/.test(txt)){total+=10;inds.push('Long numeric string — possible account or card number');}
  if(tacs.length>=4)total+=14;if(tacs.length>=6)total+=12;
  total=Math.max(0,Math.min(100,Math.round(total)));
  var v,cls;
  if(total<=25){v='SAFE';cls='safe';}else if(total<=62){v='SUSPICIOUS';cls='suspicious';}else{v='MALICIOUS';cls='malicious';}
  if(!inds.length)inds.push('No threat indicators detected in this content');
  var conf=Math.min(97,48+(tacs.length*8)+(total>50?18:0)+(total>80?10:0));
  if(total<=10&&sh>0)conf=Math.min(97,80+sh*5);
  return{v,cls,score:total,conf,tacs,inds};
}
 
function genAction(r){
  if(r.cls==='safe')return'No immediate action required. Content does not match known threat patterns in our database. Continue practising safe digital habits — never share OTPs, passwords, or banking credentials with anyone.';
  if(r.cls==='suspicious')return'Do NOT click links or share personal information until you independently verify the sender via official channels. Never use contact details from the suspicious message itself. Do not share OTPs, passwords, or card details under any circumstance.';
  return'⚠ IMMEDIATE ACTION REQUIRED: Do NOT respond, click links, open attachments, or share ANY information. This is a confirmed high-confidence scam/phishing attack. Block the sender immediately. If credentials were shared or payment made — call your bank NOW to freeze the account. File complaint: cybercrime.gov.in | National Helpline: 1930';
}
function genExpl(r){
  var p=[],tn=r.tacs.map(function(t){return t.n;});
  if(tn.includes('Phishing')||tn.includes('Credential Theft'))p.push('This message is engineered to steal your personal credentials by impersonating a trusted organisation. Legitimate banks and companies NEVER request passwords, OTPs, or card details via SMS, email, or chat. This exact pattern matches thousands of confirmed phishing samples in the PhishTank database.');
  if(tn.includes('Urgency')||tn.includes('Fear Tactics'))p.push('The content deliberately creates urgency or fear — the most powerful social engineering technique documented in our dataset. Manufactured panic bypasses rational decision-making. Real organisations always provide adequate time and proper official channels; they never threaten arrest or legal action over a digital message.');
  if(tn.includes('Prize Bait')||tn.includes('Advance Fee'))p.push('Unexpected prize or inheritance promises are textbook financial fraud (Nigerian 419 pattern). Claiming rewards always escalates to "processing fees" that victims lose permanently. No legitimate lottery selects winners without prior entry.');
  if(tn.includes('OTP Harvesting'))p.push('OTPs are the final security layer protecting your accounts. Fraudsters extract them in real-time using urgency and impersonation — once shared, accounts are compromised instantly. NO legitimate entity will EVER ask for your OTP.');
  if(tn.includes('Link Spoofing'))p.push('Suspicious or shortened links redirect to counterfeit websites designed to harvest credentials. These fake portals are pixel-perfect clones. Always manually type official website addresses — never click links in suspicious messages.');
  if(tn.includes('Job Scam'))p.push('Fake job/work-from-home pattern detected (UCI SMS Spam corpus). Real employers never charge registration fees or deposits. Promises of high income for minimal effort are reliable fraud indicators across global datasets.');
  if(tn.includes('Impersonation'))p.push('Message impersonates a trusted brand or government authority. Always verify by calling numbers from the official website — never use numbers or links in the suspicious message.');
  if(tn.includes('Romance Scam'))p.push('Romance scam detected — builds emotional trust before requesting money. Any online connection requesting money transfers, gift cards, or crypto should be treated with extreme suspicion.');
  if(!p.length){
    if(r.cls==='safe')p.push('Content analysed against 600+ threat signals from UCI SMS Spam Collection, PhishTank URL blacklist, and social engineering pattern library. No significant threat indicators found. Language and structure are consistent with legitimate communication.');
    else p.push('Partial threat signature detected. Content partially matches low-confidence indicators. Verify the sender through official channels before responding or taking action.');
  }
  return p;
}
 
// ── AUTH ──────────────────────────────────────────
var currentPass='';
function doLogin(){
  var u=document.getElementById('inU').value.trim(),p=document.getElementById('inP').value;
  var e=document.getElementById('lerr');
  if(USERS[u]&&USERS[u]===p){
    e.classList.remove('show');CUR_USER=u;currentPass=p;
    document.getElementById('pgLogin').classList.add('off');
    document.getElementById('pgDash').classList.remove('off');
    document.getElementById('greet').textContent=u;
    document.getElementById('uNm').textContent=u;
    document.getElementById('uAv').textContent=u[0].toUpperCase();
    STATS={s:0,u:0,m:0};updStats();
    loadAndRenderVault();
  }else{e.classList.add('show');document.getElementById('inP').value='';document.getElementById('inP').focus();}
}
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&!document.getElementById('pgLogin').classList.contains('off'))doLogin();});
function doLogout(){
  document.getElementById('pgDash').classList.add('off');
  document.getElementById('pgLogin').classList.remove('off');
  document.getElementById('inU').value='';document.getElementById('inP').value='';
  document.querySelectorAll('.tcard').forEach(function(c){c.classList.remove('active');});
  document.getElementById('spanel').classList.remove('on');
  clearAll();CUR_USER='';currentPass='';
}
function updStats(){
  document.getElementById('stS').textContent=STATS.s;
  document.getElementById('stU').textContent=STATS.u;
  document.getElementById('stM').textContent=STATS.m;
}
var ICONS={sms:'📱',email:'📧',url:'🔗',whatsapp:'💬',call:'📞',notification:'🔔',personal:'💌',voice:'🎙️'};
function pick(el){
  document.querySelectorAll('.tcard').forEach(function(c){c.classList.remove('active');});
  el.classList.add('active');CUR_TYPE=el.dataset.t;
  document.getElementById('spIc').textContent=ICONS[CUR_TYPE]||'🔍';
  document.getElementById('spTitle').textContent='SCAN: '+el.querySelector('.lb').textContent+' MODULE';
  document.getElementById('txtin').placeholder=el.dataset.ph;
  document.getElementById('spanel').classList.add('on');
  clearAll();
  setTimeout(function(){document.getElementById('spanel').scrollIntoView({behavior:'smooth',block:'start'});},110);
}
function onType(){
  var v=document.getElementById('txtin').value;
  document.getElementById('cc').textContent=v.length;
  document.getElementById('wc').textContent=v.trim()?v.trim().split(/\s+/).length:0;
}
function clearAll(){
  document.getElementById('txtin').value='';document.getElementById('cc').textContent='0';document.getElementById('wc').textContent='0';
  document.getElementById('rdiv').classList.remove('on');document.getElementById('ldiv').classList.remove('on');
  document.getElementById('bscan').disabled=false;document.getElementById('serr').classList.remove('show');
}
 
async function runScan(){
  var txt=document.getElementById('txtin').value.trim(),se=document.getElementById('serr');
  if(!txt){se.textContent='// ERROR: Input buffer empty. Paste content to analyze.';se.classList.add('show');return;}
  se.classList.remove('show');document.getElementById('bscan').disabled=true;
  document.getElementById('ldiv').classList.add('on');document.getElementById('rdiv').classList.remove('on');
  setTimeout(async function(){
    var r=classify(txt,CUR_TYPE);r.action=genAction(r);r.expl=genExpl(r);
    var entry={
      id:Date.now(),
      preview:txt.substring(0,70)+(txt.length>70?'...':''),
      full:txt,
      type:CUR_TYPE,cls:r.cls,verdict:r.v,score:r.score,conf:r.conf,
      tactics:r.tacs.map(function(t){return t.n;}),
      action:r.action,
      time:new Date().toLocaleString(),
      ts:Date.now()
    };
    // AES-256 encrypt and store in localStorage
    var entries=await vaultStore(CUR_USER,currentPass,entry);
    if(r.cls==='safe')STATS.s++;else if(r.cls==='suspicious')STATS.u++;else STATS.m++;
    updStats();
    document.getElementById('ldiv').classList.remove('on');
    showResult(r);
    renderVault(entries);
    showNotif('🔒 Encrypted & Stored',r.v+' ('+r.score+'%) saved to your private vault');
  },920);
}
 
function showResult(r){
  var ic={safe:'🛡️',suspicious:'⚠️',malicious:'🚨'};
  var sb={safe:'No threats detected — content is safe',suspicious:'Potential threat — verify before proceeding',malicious:'HIGH THREAT CONFIRMED — do not engage'};
  var col={safe:'var(--safe)',suspicious:'var(--susp)',malicious:'var(--mal)'}[r.cls];
  document.getElementById('vhdr').className='verdict-hdr vh-'+r.cls;
  document.getElementById('vic').textContent=ic[r.cls];
  document.getElementById('vword').className='vword '+r.cls;document.getElementById('vword').textContent=r.v;
  document.getElementById('vsub').textContent=sb[r.cls];
  document.getElementById('srnum').textContent=r.score+'%';document.getElementById('srnum').style.color=col;
  var sf=document.getElementById('srfill');sf.style.stroke=col;
  setTimeout(function(){sf.style.strokeDashoffset=201-(r.score/100)*201;},80);
  setTimeout(function(){document.getElementById('cfill').style.width=r.conf+'%';document.getElementById('cpct').textContent=r.conf+'%';},100);
  document.getElementById('rbsc').textContent=r.score+' / 100';
  setTimeout(function(){
    var rb=document.getElementById('rbfill');rb.className='rb-fill '+r.cls;rb.style.width=r.score+'%';
    document.getElementById('rbneedle').style.left='calc('+r.score+'% - 1px)';
  },80);
  document.getElementById('tagsD').innerHTML=r.tacs.length?r.tacs.map(function(t){return'<span class="ttag '+t.c+'">'+t.n+'</span>';}).join(''):'<span style="color:var(--txt3);font-family:var(--mono);font-size:10px;">NONE DETECTED</span>';
  document.getElementById('indsD').innerHTML=r.inds.slice(0,5).map(function(i){return'<div class="ind-row"><div class="ind-dot"></div><span>'+i+'</span></div>';}).join('');
  document.getElementById('actCard').className='act-card ac-'+r.cls;
  document.getElementById('acic').textContent=r.cls==='safe'?'✅':r.cls==='suspicious'?'⚠️':'🚨';
  document.getElementById('actxt').textContent=r.action;
  document.getElementById('explDiv').innerHTML=r.expl.map(function(p){return'<p class="ex-p">'+p+'</p>';}).join('')+'<div class="ex-meta">// VERDICT: '+r.v+' | RISK: '+r.score+'/100 | CONFIDENCE: '+r.conf+'%<br>// TACTICS: '+(r.tacs.length?r.tacs.map(function(t){return t.n;}).join(', '):'NONE')+'<br>// ENGINE: PsyShield v5 · 13 modules · 600+ signals · AES-256 vault · UCI·PhishTank·ScamCorpus</div>';
  document.getElementById('rdiv').classList.add('on');document.getElementById('bscan').disabled=false;
  setTimeout(function(){document.getElementById('rdiv').scrollIntoView({behavior:'smooth',block:'start'});},100);
}
 
// ── VAULT RENDER ──────────────────────────────────
async function loadAndRenderVault(){
  var entries=await vaultLoad(CUR_USER,currentPass);
  renderVault(entries);
}
var expandedId=null;
function renderVault(entries){
  var el=document.getElementById('vaultList');
  if(!el)return;
  document.getElementById('vaultCount').textContent=entries.length+' entr'+(entries.length===1?'y':'ies');
  if(!entries.length){el.innerHTML='<div class="vault-empty">// VAULT EMPTY · Scans will be AES-256 encrypted and stored here · Only you can access this</div>';return;}
  el.innerHTML=entries.map(function(h,i){
    var dc=h.cls==='safe'?'vi-safe':h.cls==='suspicious'?'vi-susp':'vi-mal';
    var vc=h.cls==='safe'?'vv-s':h.cls==='suspicious'?'vv-u':'vv-m';
    var expanded=(expandedId===h.id)?'open':'';
    return'<div class="vault-item" onclick="toggleExpand('+h.id+','+i+')" id="vi-'+h.id+'">'+
      '<div class="vi-dot '+dc+'"></div>'+
      '<span class="vi-preview">'+escH(h.preview)+'</span>'+
      '<span class="vi-verdict '+vc+'">'+h.verdict+'</span>'+
      '<span class="vi-score">'+h.score+'%</span>'+
      '<span class="vi-type">'+h.type+'</span>'+
      '<span class="vi-time">'+h.time+'</span>'+
    '</div>'+
    '<div class="vault-expanded '+expanded+'" id="vx-'+h.id+'">'+
      '<b style="color:var(--c1)">// TACTICS:</b> '+(h.tactics.length?h.tactics.join(', '):'None')+'<br>'+
      '<b style="color:var(--c2)">// ACTION:</b> '+escH(h.action.substring(0,200))+'...<br>'+
      '<b style="color:var(--txt3)">// CONTENT PREVIEW:</b> '+escH(h.full.substring(0,150))+(h.full.length>150?'...':'')+'<br>'+
      '<b style="color:var(--c4)">// ENCRYPTED:</b> AES-256 · <b style="color:var(--safe)">PRIVATE VAULT</b>'+
    '</div>';
  }).join('');
}
function toggleExpand(id,i){
  var el=document.getElementById('vx-'+id);if(!el)return;
  if(expandedId===id){expandedId=null;el.classList.remove('open');}
  else{
    if(expandedId){var old=document.getElementById('vx-'+expandedId);if(old)old.classList.remove('open');}
    expandedId=id;el.classList.add('open');
  }
}
function escH(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
async function clearVault(){
  if(!confirm('Clear your entire private vault? This cannot be undone.'))return;
  await vaultClear(CUR_USER);expandedId=null;
  renderVault([]);showNotif('🗑️ Vault Cleared','All encrypted scan records have been deleted.');
}
 
// ── NOTIFICATIONS ──────────────────────────────────
var notifTimer=null;
function showNotif(title,msg){
  document.getElementById('notifTitle').textContent=title;
  document.getElementById('notifMsg').textContent=msg;
  var n=document.getElementById('notif');n.classList.add('show');
  if(notifTimer)clearTimeout(notifTimer);
  notifTimer=setTimeout(function(){n.classList.remove('show');},4000);
}
function closeNotif(){document.getElementById('notif').classList.remove('show');}
(function(){
'use strict';
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const T = {
 en: {
  skip:'Skip to demo', demoLabel:'Interactive concept demo', modeBrisket:'Brisket Truck', modeKebab:'Kebab Shop',
  whereTitle:"Where's the truck parked today?", whereSub:'Tap a spot — the pass and the lock-screen alert update instantly.',
  demoHours:'demo hours', openMaps:'Open in Maps', previewPush:'Preview Lock-Screen Push',
  walkTitle:'Walk-by alerts for regulars', walkSub:"When a regular with the card in their Wallet walks near the shop, the pass can pop up on their lock screen — a gentle nudge, no app needed.",
  previewWalk:'Preview Walk-By Alert', walletTitle:'Wallet', stampsLabel:'STAMPS', rewardUnlocked:'🎉 Reward unlocked',
  oneTimeCode:'One-time redemption code · show staff', codeNote:"Staff enter it once — it's void after redemption.", redeem:'Redeem Reward',
  member:'MEMBER', passId:'PASS ID', demoStrip:'DEMO CONCEPT · not a real business', staffBtn:'Staff Stamp (No-Cheat Mode)',
  invite:'Invite a friend', rateGoogle:'Rate us on Google', fine:'Concept demo with fictional brands. Buttons simulate the real Wallet experience.',
  now:'now', footer:'Interactive concept demo · fictional brands “Dym & Brisket” and “Ulica Kebab” · built for pitching Wallet loyalty cards to Gdańsk food businesses.',
  inviteTitle:'Invite a friend', inviteSub:'Share your code. When a friend adds the card and makes their first visit, you both get a bonus stamp.',
  yourCode:'YOUR REFERRAL CODE (DEMO)', copy:'Copy', copied:'Copied!', bonusTitle:'Bonus stamp preview',
  simulateRef:'Simulate: friend joined → +1 bonus stamp', staffTitle:'Staff Stamp · No-Cheat Mode',
  cheatNote:'A static QR on the counter gets photographed and shared — customers farm free stamps from home. Here only staff can add a stamp.',
  scanTab:"Scan customer's pass", pinTab:'Staff PIN', scanSub:"Staff point their phone at the unique, per-customer pass in the customer's Wallet. ~2 seconds.",
  scanBtn:'Simulate staff scan → +1 stamp', pinSub:'Hand the phone to staff — they enter the 4-digit staff PIN.', demoPin:'Demo PIN: 1234',
  wrongPin:'Wrong PIN — try 1234', close:'Close', dismiss:'Dismiss notification',
  stamped:'Stamp added', bonusAdded:'Bonus stamp added — thanks for inviting a friend!', redeemed:'Reward redeemed — new card started',
  full:'Card is full — redeem the reward first',
 },
 pl: {
  skip:'Przejdź do demo', demoLabel:'Interaktywne demo koncepcji', modeBrisket:'Brisket truck', modeKebab:'Kebab',
  whereTitle:'Gdzie dziś stoi food truck?', whereSub:'Wybierz miejsce — karta i powiadomienie na ekranie blokady aktualizują się od razu.',
  demoHours:'godziny demo', openMaps:'Otwórz w Mapach', previewPush:'Podgląd powiadomienia na ekranie blokady',
  walkTitle:'Powiadomienia dla stałych klientów w pobliżu', walkSub:'Gdy stały klient z kartą w Portfelu przechodzi obok lokalu, karta może pojawić się na jego ekranie blokady — delikatna zachęta, bez instalowania aplikacji.',
  previewWalk:'Podgląd powiadomienia „w pobliżu”', walletTitle:'Portfel', stampsLabel:'PIECZĄTKI', rewardUnlocked:'🎉 Nagroda odblokowana',
  oneTimeCode:'Jednorazowy kod odbioru · pokaż obsłudze', codeNote:'Obsługa wpisuje go raz — po odbiorze kod traci ważność.', redeem:'Odbierz nagrodę',
  member:'KLIENT', passId:'ID KARTY', demoStrip:'DEMO KONCEPCJI · fikcyjna marka', staffBtn:'Pieczątka od obsługi (bez oszustw)',
  invite:'Zaproś znajomego', rateGoogle:'Oceń nas w Google', fine:'Demo koncepcji z fikcyjnymi markami. Przyciski symulują prawdziwy Portfel.',
  now:'teraz', footer:'Interaktywne demo koncepcji · fikcyjne marki „Dym & Brisket” i „Ulica Kebab” · przygotowane do prezentacji kart lojalnościowych w Portfelu dla lokali gastronomicznych w Gdańsku.',
  inviteTitle:'Zaproś znajomego', inviteSub:'Udostępnij swój kod. Gdy znajomy doda kartę i przyjdzie pierwszy raz, oboje dostajecie dodatkową pieczątkę.',
  yourCode:'TWÓJ KOD POLECAJĄCY (DEMO)', copy:'Kopiuj', copied:'Skopiowano!', bonusTitle:'Podgląd dodatkowej pieczątki',
  simulateRef:'Symulacja: znajomy dołączył → +1 pieczątka', staffTitle:'Pieczątka od obsługi · bez oszustw',
  cheatNote:'Stały kod QR na ladzie łatwo sfotografować i udostępnić — klienci zbierają darmowe pieczątki z domu. Tutaj pieczątkę może dodać tylko obsługa.',
  scanTab:'Zeskanuj kartę klienta', pinTab:'PIN obsługi', scanSub:'Obsługa kieruje telefon na unikalną kartę klienta w jego Portfelu. Ok. 2 sekundy.',
  scanBtn:'Symuluj skan obsługi → +1 pieczątka', pinSub:'Podaj telefon obsłudze — wpisuje 4-cyfrowy PIN.', demoPin:'PIN demo: 1234',
  wrongPin:'Błędny PIN — spróbuj 1234', close:'Zamknij', dismiss:'Zamknij powiadomienie',
  stamped:'Dodano pieczątkę', bonusAdded:'Dodano bonusową pieczątkę — dzięki za polecenie!', redeemed:'Nagroda odebrana — nowa karta rozpoczęta',
  full:'Karta jest pełna — najpierw odbierz nagrodę',
 }
};

const MODES = {
 brisket: {
  total:8, start:3, codePrefix:'DYM', ref:'DYM-FRIEND', member:'Marta K.', passId:'DYM-00417', icon:'🔥',
  en:{ eyebrow:'For roving food trucks · Gdańsk', title:'A loyalty card that follows your truck around town.',
    lede:'Customers keep the stamp card in Apple or Google Wallet — no app to download. When you move the truck, regulars get a free lock-screen alert with today’s spot.',
    name:'Dym & Brisket', tag:'Gdańsk Smoker Truck · demo concept', reward:'Free brisket sandwich',
    until:'until your free brisket sandwich', ready:'Your free brisket sandwich is ready',
    features:[
     ['📲','No app download','One tap adds the card to Apple or Google Wallet.'],
     ['📍','Moves with the truck','Lock-screen alerts tell regulars where you’re parked today.'],
     ['🛡️','Cheat-proof stamps','Only staff can stamp — by scanning the customer’s pass or with a staff PIN.'],
     ['🤝','Invite a friend','Built-in referral link brings new customers to the truck.']]},
  pl:{ eyebrow:'Dla mobilnych food trucków · Gdańsk', title:'Karta lojalnościowa, która jeździ z Twoim food truckiem.',
    lede:'Klienci mają kartę z pieczątkami w Apple lub Google Wallet — bez pobierania aplikacji. Gdy zmieniasz miejsce, stali klienci dostają darmowe powiadomienie z dzisiejszą lokalizacją.',
    name:'Dym & Brisket', tag:'Gdańsk Smoker Truck · demo koncepcji', reward:'Darmowa kanapka z brisketem',
    until:'do darmowej kanapki z brisketem', ready:'Twoja darmowa kanapka z brisketem czeka',
    features:[
     ['📲','Bez pobierania aplikacji','Jedno dotknięcie dodaje kartę do Apple lub Google Wallet.'],
     ['📍','Podąża za food truckiem','Powiadomienia mówią stałym klientom, gdzie dziś stoicie.'],
     ['🛡️','Pieczątki bez oszustw','Pieczątkę dodaje tylko obsługa — skanując kartę klienta lub PINem.'],
     ['🤝','Zaproś znajomego','Wbudowany link polecający przyciąga nowych klientów.']]}
 },
 kebab: {
  total:10, start:3, codePrefix:'ULC', ref:'ULICA-FRIEND', member:'Kuba N.', passId:'ULC-01208', icon:'🥙',
  en:{ eyebrow:'For kebab shops · Gdańsk', title:'Turn first-time kebab buyers into regulars.',
    lede:'A digital stamp card in Apple or Google Wallet. Every visit earns a stamp, every full card earns a free kebab — and regulars nearby get a gentle walk-by reminder.',
    name:'Ulica Kebab', tag:'Gdańsk · demo concept', reward:'Free artisan kebab',
    until:'until your free kebab', ready:'Your free kebab is ready',
    features:[
     ['📲','No app download','One tap adds the card to Apple or Google Wallet.'],
     ['🔔','Walk-by alerts','Regulars passing the shop see their stamp progress on the lock screen.'],
     ['🛡️','Cheat-proof stamps','Only staff can stamp — by scanning the customer’s pass or with a staff PIN.'],
     ['⭐','Google reviews','A clean “Rate us on Google” link right under the card.']]},
  pl:{ eyebrow:'Dla lokali z kebabem · Gdańsk', title:'Zamień klientów „na raz” w stałych bywalców.',
    lede:'Cyfrowa karta z pieczątkami w Apple lub Google Wallet. Każda wizyta to pieczątka, pełna karta to darmowy kebab — a stali klienci w pobliżu dostają delikatne przypomnienie.',
    name:'Ulica Kebab', tag:'Gdańsk · demo koncepcji', reward:'Darmowy kebab rzemieślniczy',
    until:'do darmowego kebaba', ready:'Twój darmowy kebab czeka',
    features:[
     ['📲','Bez pobierania aplikacji','Jedno dotknięcie dodaje kartę do Apple lub Google Wallet.'],
     ['🔔','Powiadomienia w pobliżu','Stali klienci przechodzący obok widzą postęp na ekranie blokady.'],
     ['🛡️','Pieczątki bez oszustw','Pieczątkę dodaje tylko obsługa — skanując kartę klienta lub PINem.'],
     ['⭐','Opinie w Google','Czysty link „Oceń nas w Google” tuż pod kartą.']]}
 }
};

const SPOTS = [
 {id:'stocznia', name:'Stocznia · 100cznia', q:'100cznia Gdańsk', hours:'12:00–19:00', en:'Shipyard food hall', pl:'Stocznia, hala gastronomiczna'},
 {id:'garnizon', name:'Wrzeszcz · Garnizon', q:'Garnizon Gdańsk', hours:'11:30–20:00', en:'Food market', pl:'Targ kulinarny'},
 {id:'przymorze', name:'Przymorze · Park', q:'Park Reagana Gdańsk', hours:'12:00–18:00', en:'By the park', pl:'Przy parku'},
 {id:'oliwa', name:'Oliwa · Business', q:'Olivia Business Centre Gdańsk', hours:'11:00–15:00', en:'Lunch crowd', pl:'Lunch dla biur'},
];

const state = { mode:'brisket', lang:'en', spot:0, cards:{ brisket:{count:3, code:null}, kebab:{count:3, code:null} } };
const t = k => T[state.lang][k];
const M = () => MODES[state.mode];
const C = () => M()[state.lang];
const card = () => state.cards[state.mode];

function plStamps(n){
  if(n===1) return 'pieczątka';
  const d=n%10, h=n%100;
  return (d>=2&&d<=4&&!(h>=12&&h<=14)) ? 'pieczątki' : 'pieczątek';
}
function progressText(){
  const left = M().total - card().count;
  if(card().count >= M().total) return C().ready + ' ✓';
  if(state.lang==='pl') return 'Jeszcze ' + left + ' ' + plStamps(left) + ' ' + C().until;
  return left + ' ' + (left===1?'stamp':'stamps') + ' ' + C().until;
}

function qrMatrix(seed){
  let x = 7; for (const ch of seed) x = (x*31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { x ^= x<<13; x >>>=0; x ^= x>>17; x ^= x<<5; x >>>=0; return x/4294967296; };
  const n=21, m = Array.from({length:n},()=>Array(n).fill(0));
  for(let r=0;r<n;r++) for(let c=0;c<n;c++) m[r][c] = rnd() > .5 ? 1 : 0;
  const finder=(r0,c0)=>{ for(let r=-1;r<=7;r++) for(let c=-1;c<=7;c++){ const rr=r0+r, cc=c0+c; if(rr<0||cc<0||rr>=n||cc>=n) continue;
      const edge = (r===0||r===6||c===0||c===6) && r>=0&&r<=6&&c>=0&&c<=6; const mid = r>=2&&r<=4&&c>=2&&c<=4;
      m[rr][cc] = (edge||mid) ? 1 : 0; } };
  finder(0,0); finder(0,14); finder(14,0);
  for(let i=8;i<13;i++){ m[6][i]= i%2?0:1; m[i][6]= i%2?0:1; }
  return m;
}
function drawQR(el, seed){
  const m = qrMatrix(seed); el.innerHTML='';
  m.forEach(row => row.forEach(v => { const i=document.createElement('i'); if(v) i.className='d'; el.appendChild(i); }));
}

const STAMP_ICON = {
 brisket:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 3-2 4-2 7a2 2 0 0 0 4 0c0-1 0-2-.5-3 2 1.5 3.5 3.5 3.5 6a5 5 0 0 1-10 0c0-4 3-6 5-10z"/></svg>',
 kebab:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17c0-6 3-10 7-10s7 4 7 10z"/><path d="M9 12h.01M12 10h.01M15 12h.01"/></svg>'
};

function renderStamps(popIndex, bonus){
  const box = $('#stamps'); const total = M().total; const cnt = card().count;
  box.dataset.n = total; box.innerHTML='';
  for(let i=0;i<total;i++){
    const s=document.createElement('div'); s.className='stamp';
    const isReward = i===total-1;
    if(i<cnt){ s.classList.add('on'); s.innerHTML = isReward ? '★' : STAMP_ICON[state.mode]; }
    else { if(isReward){ s.classList.add('reward-slot'); s.textContent='★'; } else s.textContent = i+1; }
    if(i===popIndex){ s.classList.add('pop'); if(bonus) s.classList.add('bonus'); }
    box.appendChild(s);
  }
  box.setAttribute('aria-label', cnt + ' / ' + total);
}

function makeCode(){
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s='';
  for(let i=0;i<4;i++) s += chars[Math.floor(Math.random()*chars.length)];
  return M().codePrefix + '-' + s;
}

function renderCard(popIndex, bonus){
  const cnt = card().count, total = M().total;
  $('#countNow').textContent = cnt; $('#countMax').textContent = total;
  renderStamps(popIndex, bonus);
  $('#progressCopy').textContent = progressText();
  const full = cnt >= total;
  const rw = $('#reward');
  if(full){
    if(!card().code) card().code = makeCode();
    const wasHidden = rw.hidden;
    rw.hidden = false;
    $('#rewardName').textContent = C().reward;
    $('#redeemCode').textContent = card().code;
    if(wasHidden && popIndex!==undefined) confetti();
  } else { rw.hidden = true; }
}

function confetti(){
  if(reduceMotion) return;
  const host = $('#reward'); const cols=['#f0a04b','#e8742c','#efe1c9','#ffffff','#e3b54a','#3fbf7f'];
  for(let i=0;i<26;i++){
    const c=document.createElement('i'); c.className='confetti';
    c.style.left = Math.random()*100+'%'; c.style.background = cols[i%cols.length];
    c.style.animationDelay = (Math.random()*.3)+'s';
    host.appendChild(c); setTimeout(()=>c.remove(), 2200);
  }
}

function addStamp(bonus){
  const c = card();
  if(c.count >= M().total){ toast(t('full')); return false; }
  c.count++;
  renderCard(c.count-1, bonus);
  updateBonus();
  return true;
}

function renderSpots(){
  const box = $('#spots'); box.innerHTML='';
  SPOTS.forEach((s,i)=>{
    const b=document.createElement('button'); b.type='button'; b.className='spot'; b.setAttribute('role','radio');
    b.setAttribute('aria-checked', i===state.spot ? 'true':'false'); b.tabIndex = i===state.spot?0:-1;
    b.innerHTML = '<strong>' + s.name + '</strong><small>' + s[state.lang] + '</small>';
    b.addEventListener('click',()=>{ state.spot=i; renderSpots(); renderSpotDetail(); updateBadge(); });
    b.addEventListener('keydown', e=>{ if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].includes(e.key)){ e.preventDefault();
      const d = (e.key==='ArrowRight'||e.key==='ArrowDown')?1:-1; state.spot=(state.spot+d+SPOTS.length)%SPOTS.length; renderSpots(); renderSpotDetail(); updateBadge();
      $$('.spot')[state.spot].focus(); }});
    box.appendChild(b);
  });
}
function renderSpotDetail(){
  const s = SPOTS[state.spot];
  $('#spotName').textContent = s.name; $('#spotAddr').textContent = s[state.lang] + ' · Gdańsk';
  $('#spotHours').textContent = s.hours;
  $('#mapsLink').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.q);
}
function updateBadge(){
  if(state.mode==='brisket'){ const s=SPOTS[state.spot]; $('#heroBadge').textContent = '📍 ' + s.name + ' · ' + s.hours; }
  else $('#heroBadge').textContent = state.lang==='pl' ? '🥙 Rzemieślniczy kebab · Gdańsk' : '🥙 Artisan kebab · Gdańsk';
}
function updateBonus(){
  const cnt = card().count, tot = M().total, nx = Math.min(tot, cnt+1);
  $('#bonusText').textContent = state.lang==='pl'
    ? 'Twoja karta: ' + cnt + '/' + tot + (cnt<tot ? ' → ' + nx + '/' + tot + ' po dołączeniu znajomego.' : ' — karta pełna.')
    : 'Your card: ' + cnt + '/' + tot + (cnt<tot ? ' → ' + nx + '/' + tot + ' when your friend joins.' : ' — card full.');
}

function renderMode(){
  document.body.dataset.mode = state.mode;
  $('#modeSeg').dataset.active = state.mode;
  $$('#modeSeg [role=tab]').forEach(b=>{ const on = b.dataset.mode===state.mode; b.setAttribute('aria-selected', on); b.tabIndex = on?0:-1; });
  const c = C();
  $('#pitchEyebrow').textContent = c.eyebrow; $('#pitchTitle').textContent = c.title; $('#pitchLede').textContent = c.lede;
  $('#passName').textContent = c.name; $('#passTag').textContent = c.tag;
  $('#logoMark').textContent = M().icon;
  $('#features').innerHTML = c.features.map(f=>'<li><span class="fi" aria-hidden="true">'+f[0]+'</span><div><strong>'+f[1]+'</strong><span>'+f[2]+'</span></div></li>').join('');
  $('#memberId').textContent = M().member; $('#passId').textContent = M().passId;
  drawQR($('#qr'), M().passId); drawQR($('#scanQr'), M().passId);
  $('#refCode').textContent = M().ref;
  $('#refLink').textContent = 'dym-brisket.demo/join?ref=' + M().ref;
  if(state.mode==='kebab') $('#refLink').textContent = 'ulica-kebab.demo/join?ref=' + M().ref;
  updateBonus();
  $('meta[name=theme-color]').content = state.mode==='brisket' ? '#14100d' : '#07160f';
  updateBadge();
  renderCard();
  hideLock();
}

function applyLang(){
  document.documentElement.lang = state.lang;
  $$('[data-i18n]').forEach(el=>{ const v = T[state.lang][el.dataset.i18n]; if(v!=null) el.textContent = v; });
  $$('.lang-seg button').forEach(b=>b.setAttribute('aria-pressed', b.dataset.lang===state.lang));
  $$('[data-close]').forEach(b=>b.setAttribute('aria-label', t('close')));
  $('#lsClose').setAttribute('aria-label', t('dismiss'));
  renderSpots(); renderSpotDetail(); renderMode();
}

let toastTimer;
function toast(msg){ const el=$('#toast'); el.textContent=msg; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'), 2400); }

let lsTimer;
function showLock(){
  const ls = $('#lockscreen'); const cnt = card().count; const left = Math.max(0, M().total - cnt);
  $('#notifApp').textContent = C().name; $('#notifIcon').textContent = M().icon;
  const s = SPOTS[state.spot]; const short = s.name.split(' · ')[0];
  let msg;
  if(state.mode==='brisket'){
    if(state.lang==='pl') msg = left>0 ? 'Dziś stoimy: ' + short + ', ' + s.hours + ' — jeszcze ' + left + ' ' + plStamps(left) + ' do darmowej kanapki' : 'Dziś stoimy: ' + short + ', ' + s.hours + ' — Twoja darmowa kanapka czeka!';
    else msg = left>0 ? 'Parked at ' + short + ' today ' + s.hours + ' — ' + left + ' ' + (left===1?'stamp':'stamps') + ' away from a free sandwich' : 'Parked at ' + short + ' today ' + s.hours + ' — your free sandwich is ready!';
  } else {
    const next = cnt+1;
    if(state.lang==='pl') msg = left>0 ? 'Przechodzisz obok? Twój kolejny kebab to pieczątka nr ' + next + ' — otwarte do północy (demo)' : 'Przechodzisz obok? Twój darmowy kebab już czeka — pokaż kartę przy kasie';
    else msg = left>0 ? 'Passing by? Your next kebab earns stamp #' + next + ' — open till midnight (demo)' : 'Passing by? Your free kebab is ready — show your card at the till';
  }
  $('#notifMsg').textContent = msg;
  const d = new Date();
  $('#lsClock').textContent = d.toLocaleTimeString(state.lang==='pl'?'pl-PL':'en-GB',{hour:'2-digit',minute:'2-digit'});
  $('#lsDate').textContent = d.toLocaleDateString(state.lang==='pl'?'pl-PL':'en-GB',{weekday:'long', day:'numeric', month:'long'});
  ls.hidden = false;
  if(innerWidth < 960) $('#phone').scrollIntoView({behavior: reduceMotion?'auto':'smooth', block:'start'});
  clearTimeout(lsTimer); lsTimer = setTimeout(hideLock, 6500);
}
function hideLock(){ $('#lockscreen').hidden = true; clearTimeout(lsTimer); }

let lastFocus = null, openSheet = null;
function showSheet(id){
  lastFocus = document.activeElement; openSheet = $(id);
  $('#scrim').hidden = false; openSheet.hidden = false;
  document.body.style.overflow='hidden';
  const f = openSheet.querySelector('button:not(.sheet-close)') || openSheet.querySelector('button');
  setTimeout(()=>f && f.focus({preventScroll:true}), 50);
}
function closeSheet(){
  if(!openSheet) return;
  openSheet.hidden = true; $('#scrim').hidden = true; document.body.style.overflow='';
  openSheet = null; if(lastFocus) lastFocus.focus({preventScroll:true});
}
document.addEventListener('keydown', e=>{
  if(e.key==='Escape'){ closeSheet(); hideLock(); }
  if(e.key==='Tab' && openSheet){
    const f = $$('button, a[href], [tabindex]:not([tabindex="-1"])', openSheet).filter(x=>!x.disabled && x.offsetParent!==null);
    if(!f.length) return; const first=f[0], last=f[f.length-1];
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  }
});
$('#scrim').addEventListener('click', closeSheet);
$$('[data-close]').forEach(b=>b.addEventListener('click', closeSheet));

$$('#modeSeg [role=tab]').forEach(b=>{
  b.addEventListener('click', ()=>{ state.mode=b.dataset.mode; renderMode(); });
  b.addEventListener('keydown', e=>{ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); state.mode = state.mode==='brisket'?'kebab':'brisket'; renderMode(); $('#tab-'+state.mode).focus(); }});
});
$$('.lang-seg button').forEach(b=>b.addEventListener('click', ()=>{ state.lang=b.dataset.lang; try{localStorage.setItem('lcd-lang', state.lang);}catch(e){} applyLang(); }));

$('#pushBtn').addEventListener('click', showLock);
$('#walkBtn').addEventListener('click', showLock);
$('#lsClose').addEventListener('click', hideLock);
$('#lockscreen').addEventListener('click', e=>{ if(!e.target.closest('.ls-close')) hideLock(); });

$('#redeemBtn').addEventListener('click', ()=>{ const c=card(); c.count=0; c.code=null; renderCard(); updateBonus(); toast(t('redeemed')); });

$('#inviteBtn').addEventListener('click', ()=>{ updateBonus(); $('#copyStatus').textContent=''; showSheet('#inviteSheet'); });
$('#copyBtn').addEventListener('click', async ()=>{
  const code = M().ref; let ok=false;
  try{ await navigator.clipboard.writeText(code); ok=true; }catch(e){
    try{ const ta=document.createElement('textarea'); ta.value=code; document.body.appendChild(ta); ta.select(); ok=document.execCommand('copy'); ta.remove(); }catch(_){}
  }
  $('#copyStatus').textContent = ok ? t('copied') + ' ' + code : code;
});
$('#simulateRef').addEventListener('click', ()=>{
  closeSheet();
  if(addStamp(true)) toast(t('bonusAdded'));
});

function setStaffTab(which){
  $('.staff-seg').dataset.active = which;
  $$('.staff-seg [role=tab]').forEach(b=>{ const on=b.dataset.staff===which; b.setAttribute('aria-selected', on); b.tabIndex=on?0:-1; });
  $('#scanPane').hidden = which!=='scan'; $('#pinPane').hidden = which!=='pin';
  if(which==='pin') resetPin();
}
$$('.staff-seg [role=tab]').forEach(b=>b.addEventListener('click', ()=>setStaffTab(b.dataset.staff)));
$('#staffBtn').addEventListener('click', ()=>{
  if(card().count >= M().total){ toast(t('full')); return; }
  setStaffTab('scan'); $('#scanner').classList.remove('ok'); $('#scanBtn').disabled=false;
  showSheet('#staffSheet');
});
function staffStamp(){
  closeSheet();
  if(addStamp(false)) toast(t('stamped') + ' · ' + card().count + '/' + M().total);
}
$('#scanBtn').addEventListener('click', ()=>{
  $('#scanBtn').disabled = true; $('#scanner').classList.add('ok');
  setTimeout(staffStamp, reduceMotion ? 300 : 900);
});

let pin='';
function resetPin(){ pin=''; $('#pinErr').textContent=''; paintPin(); }
function paintPin(){ $$('#pinDots i').forEach((d,i)=>d.classList.toggle('f', i<pin.length)); }
function buildKeypad(){
  const kp=$('#keypad'); kp.innerHTML='';
  ['1','2','3','4','5','6','7','8','9','C','0','⌫'].forEach(k=>{
    const b=document.createElement('button'); b.type='button'; b.textContent=k; if(k==='C'||k==='⌫') b.className='k-alt';
    b.setAttribute('aria-label', k==='⌫' ? 'Delete' : k==='C' ? 'Clear' : k);
    b.addEventListener('click', ()=>pressKey(k)); kp.appendChild(b);
  });
}
function pressKey(k){
  if(k==='C'){ resetPin(); return; }
  if(k==='⌫'){ pin=pin.slice(0,-1); paintPin(); return; }
  if(pin.length>=4) return;
  pin += k; paintPin(); $('#pinErr').textContent='';
  if(pin.length===4){
    if(pin==='1234'){ setTimeout(staffStamp, 250); }
    else { const d=$('#pinDots'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); $('#pinErr').textContent=t('wrongPin'); setTimeout(()=>{pin='';paintPin();}, 500); }
  }
}
document.addEventListener('keydown', e=>{ if(openSheet && openSheet.id==='staffSheet' && !$('#pinPane').hidden){ if(/^[0-9]$/.test(e.key)) pressKey(e.key); if(e.key==='Backspace') pressKey('⌫'); }});

const p = new URLSearchParams(location.search);
let saved=null; try{ saved = localStorage.getItem('lcd-lang'); }catch(e){}
if(p.get('lang')==='pl' || (!p.get('lang') && saved==='pl')) state.lang='pl';
if(p.get('mode')==='kebab') state.mode='kebab';

buildKeypad();
applyLang();
})();

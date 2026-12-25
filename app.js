// One River, Four Tongues: the shared engine. Course content lives in lang-xx.js, voices in voice-xx.js.
{
"use strict";
const SCHOOL="Your Language School"; // <- put the school name here

const KEYS=["th","lo","km","vi"]; // order on the front page = the order you meet them going down the river
const SLUG={th:"thai",lo:"lao",km:"khmer",vi:"vietnamese"};
const FLAG={th:"linear-gradient(#a51931 0 17%,#fff 17% 33%,#2d2a4a 33% 67%,#fff 67% 83%,#a51931 83%)",lo:"linear-gradient(#ce1126 0 25%,#002868 25% 75%,#ce1126 75%)",km:"linear-gradient(#032ea1 0 25%,#e00025 25% 75%,#032ea1 75%)",vi:"linear-gradient(#da251d 0 60%,#ffcd00 60%)"};
const WAVE={th:"#24225c",lo:"#7c1d4f",km:"#0b4f6c",vi:"#8e1118",river:"#17a398"};
window.VOICE=window.VOICE||{};
KEYS.forEach(k=>{const L=LANGS[k];L.k=k;L.P=L.U.flatMap(u=>u.p);L.P.forEach((p,i)=>{p.n=i+1;p.k=k})});

// ---------- Saved progress (stays on this device) ----------
const blank=()=>({best:{},miss:[],ex:{},badges:[]});
let S={rom:true,xp:0,L:{}};
try{const r=localStorage.getItem("fourtongues");if(r)S=Object.assign(S,JSON.parse(r)||{})}catch(e){}
S.L=S.L||{};KEYS.forEach(k=>S.L[k]=Object.assign(blank(),S.L[k]));
const save=()=>{try{localStorage.setItem("fourtongues",JSON.stringify(S))}catch(e){}};

let cur=null,L=null,D=null,ALLP=[],U=[]; // the open language
let V={v:"river"},Q=null,F=null,X=null,mr=null,chunks=[],lastURL=null,installEvt=null,gi=0,introDone={},vch=0,sti=0;
const $=id=>document.getElementById(id);
const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const calm=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("show"),3600)}
const txt=p=>p[0],rom=p=>p[1];

// ---------- Voices: recorded pack first, then the browser's own voice for that language ----------
const packs={};
function loadVoice(k){return packs[k]=packs[k]||new Promise(ok=>{const s=document.createElement("script");s.src="voice-"+k+".js";s.onload=s.onerror=()=>{VOICE[k]=VOICE[k]||{};ok()};document.head.appendChild(s)})}
const hasTTS="speechSynthesis" in window;let voices=[];
function readVoices(){voices=speechSynthesis.getVoices()||[]}
if(hasTTS){readVoices();speechSynthesis.addEventListener&&speechSynthesis.addEventListener("voiceschanged",()=>{const had=cur&&ttsFor(cur);readVoices();if(cur&&V.v==="home"&&!!had!==!!ttsFor(cur)&&!$("nm"))render()})}
const ttsFor=k=>{const v=voices.filter(v=>LANGS[k].tts.test(v.lang));return v.find(x=>/natural/i.test(x.name))||v[0]||null};
const recorded=(k,n)=>!!(VOICE[k]&&VOICE[k][n]);
const canHear=p=>LANGS[p.k].recorded||recorded(p.k,p.n)||!!ttsFor(p.k);
const noVoice=k=>toast("No "+LANGS[k].name+" voice in this browser yet. Try Microsoft Edge on a computer.");
let au=null,playId=0;
async function play(p,slow,cb,btn){
  const id=++playId;
  if(hasTTS)speechSynthesis.cancel();
  if(au){au.pause();au=null}
  document.querySelectorAll(".playing").forEach(b=>b.classList.remove("playing"));
  await loadVoice(p.k);if(id!==playId)return;
  const src=VOICE[p.k][p.n],end=()=>{if(btn)btn.classList.remove("playing");if(cb)cb()};
  if(src){const a=new Audio("data:audio/mpeg;base64,"+src);a.playbackRate=slow?.7:1;au=a;if(btn)btn.classList.add("playing");a.addEventListener("ended",end);
    a.play().catch(()=>{if(btn)btn.classList.remove("playing");if(btn)toast("Tap again to play.")});return}
  const v=ttsFor(p.k);
  if(!v){if(btn||cb)noVoice(p.k);if(cb)cb();return}
  const u=new SpeechSynthesisUtterance(txt(p));u.voice=v;u.lang=v.lang;u.rate=slow?.5:.85;u.onend=end;u.onerror=()=>btn&&btn.classList.remove("playing");
  if(btn)btn.classList.add("playing");speechSynthesis.speak(u);
}
async function toggleRec(p,btn){
  if(mr&&mr.state==="recording"){mr.stop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder){toast("Recording is not supported here.");return}
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:true});
    mr=new MediaRecorder(st);chunks=[];
    mr.ondataavailable=e=>chunks.push(e.data);
    mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());btn.textContent="🎤";btn.classList.remove("rec");
      if(lastURL)URL.revokeObjectURL(lastURL);lastURL=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType}));
      toast(canHear(p)?"Model voice first, then your voice 👂":"Here is your voice 👂");
      const mine=()=>new Audio(lastURL).play().catch(()=>{});canHear(p)?play(p,false,mine):mine();addXP(3)};
    mr.start();btn.textContent="■";btn.classList.add("rec");toast("Recording… say it, then tap ■");
  }catch(e){toast("The microphone is not available here. Allow it in your browser settings.")}
}

// ---------- Points, streak, badges ----------
const lvl=x=>Math.floor((x||0)/100)+1;
const passed=(i,d=D)=>(d.best[i]||0)>=80;
const doneUnits=(k=cur)=>LANGS[k].U.filter((_,i)=>passed(i,S.L[k])).length;
const BG=()=>[
 ["first",L.hiEmoji,"First quiz",()=>Object.keys(D.best).length>=1],
 ["perfect","💯","Perfect score",()=>!!D.perfect],
 ["streak3","🔥","3-day streak",()=>(S.streak||0)>=3],
 ["streak7",L.badges.s7,"7-day streak",()=>(S.streak||0)>=7],
 ["xp100","⭐","100 XP",()=>S.xp>=100],
 ["xp500","🌟","500 XP",()=>S.xp>=500],
 ["b1",L.badges.b1,"Batch 1 passed",()=>[0,1,2,3,4].every(i=>passed(i))],
 ["b2",L.badges.b2,"Batch 2 passed",()=>[5,6,7,8,9].every(i=>passed(i))],
 ["all","👑","All 100 phrases",()=>doneUnits()>=10],
 ["river","🌊","Tried all 4 languages",()=>KEYS.every(k=>Object.keys(S.L[k].best).length)]];
const dayKey=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
function touch(){const t=new Date(),k=dayKey(t);if(S.last===k)return;const y=new Date(t);y.setDate(y.getDate()-1);S.streak=S.last===dayKey(y)?(S.streak||0)+1:1;S.last=k}
function burst(n){if(calm())return;const fx=$("fx"),cols=["#ffc93c","#17a398","#e5383b","#ffffff","#8f87b8"];
  for(let i=0;i<n;i++){const d=document.createElement("i");d.className="cf";d.style.background=cols[i%cols.length];
    d.style.setProperty("--x",(Math.random()-.5)*360+"px");d.style.setProperty("--y",(Math.random()*440-120)+"px");d.style.setProperty("--r",(Math.random()*720-360)+"deg");
    fx.appendChild(d);setTimeout(()=>d.remove(),1200)}}
function floatXP(n){if(calm())return;const d=document.createElement("div");d.className="xp";d.textContent="+"+n+" XP";$("fx").appendChild(d);setTimeout(()=>d.remove(),1000)}
function checkBadges(){if(!D)return;BG().forEach(b=>{if(!D.badges.includes(b[0])&&b[3]()){D.badges.push(b[0]);toast("New badge: "+b[1]+" "+b[2]);burst(40)}})}
function addXP(n){if(!n)return;touch();const before=lvl(S.xp);S.xp=(S.xp||0)+n;floatXP(n);
  if(lvl(S.xp)>before){toast("Level up! You are now level "+lvl(S.xp)+" 🎉");burst(60)}checkBadges();save()}

// ---------- Front page: the river ----------
const SAYS={th:[1,37,76,98],lo:[1,37,76,98],km:[1,37,75,98],vi:[1,37,75,2]};
let sayi=0;
// One thought in four languages: [English, th, lo, km, vi phrase numbers, what the cousins share]
const THOUGHTS=[
["Hello",1,1,1,1,"Thai <i>sà-wàt-dee</i> and Khmer <i>soo-s’day</i> are cousins: both grew from the same Sanskrit word for well-being."],
["Thank you",2,2,2,2,"Listen for <i>khun</i> in Thai and <i>koon</i> in Khmer. Both come from the Sanskrit <i>guna</i>, goodness."],
["How are you?",3,3,3,3,"<i>Sabai</i> means feeling well in Thai, Lao and Khmer. Three countries, one very relaxed word."],
["No problem",6,6,6,6,"Thai <i>mâi pen rai</i> and Lao <i>baw pen nyang</i> have the same structure: “not be anything”."],
["Have you eaten?",91,91,91,91,"In all four countries, asking about food is a way to say “I care about you”."],
["Delicious!",37,37,37,37,"Lao <i>saep</i> is also what people say in the north-east of Thailand. Use it there and watch the smiles."],
["How much is this?",42,42,42,42,"Thai <i>thâo-rài</i> and Lao <i>tao dai</i> are nearly twins. Khmer and Vietnamese go their own way."],
["Too expensive!",43,43,43,43,"Thai <i>phaeng</i>, Lao <i>paeng</i>: same word. Khmer <i>t’lai</i> means “price” as well as “expensive”."],
["Where is the toilet?",59,59,59,59,"Thai, Lao and Khmer all say “water room”. Vietnamese says “hygiene house”."],
["Turn left",54,54,54,54,"<i>Líao sáai</i> and <i>liao sai</i>: a Thai taxi driver would understand your Lao."],
["Ten",26,26,26,26,"Thai and Lao share almost all their numbers. Khmer counts 1 to 5, then starts again: five-one, five-two…"],
["I don’t understand",17,17,17,17,"Thai and Lao say it goes “into the heart”: <i>khâo jai</i>. If it doesn’t, just smile."],
["Beautiful!",74,74,74,74,"In Khmer, <i>s’aht</i> means both “beautiful” and “clean”."],
["Help!",89,89,89,89,"<i>Chûai</i>, <i>suay</i>, <i>choo-ay</i>: in Thai, Lao and Khmer the word for help sounds like family."],
["Happy New Year!",79,78,78,78,"Thailand, Laos and Cambodia celebrate in mid-April, with a lot of water. Vietnam’s Tết comes in January or February."],
["Cheers!",98,98,98,98,"Thai and Khmer both say “bump glasses”. Vietnamese counts down first: one, two, three!"],
["I’ll miss you",99,99,99,99,"Four ways to make leaving a little easier."]];
let ti=0;
const four=t=>({th:LANGS.th.P[t[1]-1],lo:LANGS.lo.P[t[2]-1],km:LANGS.km.P[t[3]-1],vi:LANGS.vi.P[t[4]-1]});
const SCRIPT={th:"Thai letters often start with a tiny circle, like a head on a snake.",lo:"Lao letters are cousins of Thai, but rounder and simpler, like cooked noodles.",km:"Khmer letters wear little hats and stack on top of each other.",vi:"Vietnamese uses the Latin alphabet with a whole party of accents."};
let G=null;
function newGuess(){const k=KEYS[Math.floor(Math.random()*4)],c=LANGS[k].P.filter(p=>txt(p).length<18);let p=c[Math.floor(Math.random()*c.length)];G={k,p,pick:null,run:G?G.run:0}}
function guessView(){if(!G)newGuess();const done=G.pick!=null,right=G.pick===G.k;
  return `<div class="mut">${G.run?"🔥 "+G.run+" in a row":"Look at the letters. Who is talking?"}</div><div class="q f-${G.k}">${txt(G.p)}</div><div class="gb">${KEYS.map(k=>`<button data-a="guess" data-k="${k}" class="${done?(k===G.k?"ok":k===G.pick?"bad":""):""}" ${done?"disabled":""}>${ART.face(k)}${LANGS[k].name==="Vietnamese"?"Viet":LANGS[k].name}</button>`).join("")}</div>
  ${done?`<p style="font-weight:800;margin:14px 0 4px">${right?"✅ Yes, it’s "+LANGS[G.k].name+"!":"It’s "+LANGS[G.k].name+"."} “${G.p[2]}”</p><p class="mut" style="margin:0 0 12px">${SCRIPT[G.k]}</p><button data-a="gnext" class="wide">Next one</button>`:""}`}
function fourView(){const t=THOUGHTS[ti],f=four(t);
  return KEYS.map(k=>`<div class="tongue"><span class="fc ${k}">${ART.face(k)}</span><div class="grow"><small>${LANGS[k].name}</small><div class="w f-${k}">${txt(f[k])}</div><div class="rom">${rom(f[k])}</div></div><button class="play" data-a="psay" data-k="${k}" data-n="${f[k].n}" aria-label="Play in ${LANGS[k].name}">🔊</button></div>`).join("")+`<div class="cousin">👂 ${t[5]}</div>`}
function riverView(){
  const bird=(t,d)=>`<svg class="bird" style="top:${t}%;animation-delay:${d}s" viewBox="0 0 26 12" aria-hidden="true"><path d="M2 8q6-8 11 0 5-8 11 0"/></svg>`;
  return `<main><section class="shore"><i class="sun"></i>${ART.river}${bird(27,-4)}${bird(31,-13)}${bird(24,-9)}
  <div class="fronttop"><div class="school">${esc(SCHOOL)}</div><h1><span>One River,</span> <span>Four Tongues</span></h1><p>The Mekong floats past all four. Tap an animal, hop in, and start talking.</p></div>
  <div class="boats">${KEYS.map(k=>{const l=LANGS[k],n=doneUnits(k);return `<button class="pick" data-a="lang" data-k="${k}" aria-label="Learn ${l.name}, the language of ${l.country}"><span class="say f-${k}">${txt(l.P[SAYS[k][sayi]-1])}</span>${ART.char(k)}<span class="plate"><b>${l.name}</b><small class="f-${k}">${l.native}</small>${n?`<span class="pr">${n}/10</span>`:""}</span></button>`}).join("")}</div></section>
  <section class="lower"><div class="wrap">
  <h2>Same thought, four tongues</h2><p>Pick a thought and compare. Some of these languages are closer than you think.</p>
  <div class="thoughts">${THOUGHTS.map((t,i)=>`<button class="chip${i===ti?" on":""}" data-a="think" data-i="${i}">${t[0]}</button>`).join("")}</div><div class="four" id="four">${fourView()}</div>
  <h2>Whose tongue is it?</h2><p>Four alphabets, four animals. Learn to spot them before you can read them.</p><div class="guess" id="guess">${guessView()}</div>
  <h2>River family</h2><div class="fact"><div><b>Thai and Lao are sisters</b>Learn one and you get a big piece of the other for free.</div><div><b>Khmer and Vietnamese are distant cousins</b>They share very old roots, but Vietnamese has six tones and Khmer has none.</div><div><b>Two alphabets share a grandmother</b>The Thai and Lao scripts both grew out of old Khmer writing.</div></div>
  ${installCard()}<p class="frontfoot">400 phrases · 40 units · 4 new ways to say hello</p></div></section></main>`;
}
setInterval(()=>{if(V.v!=="river"||document.hidden)return;sayi=(sayi+1)%4;document.querySelectorAll(".pick").forEach(b=>{const k=b.dataset.k;b.querySelector(".say").textContent=txt(LANGS[k].P[SAYS[k][sayi]-1])})},4500);

// ---------- Language home ----------
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
const rnd=(i,m,a)=>((i*7919+a*131)%97)/97*m;
const FX={
 lanterns:()=>R(9,i=>`<i class="lan" style="left:${4+i*11}%;--s:${9+rnd(i,9,1)}px;--w:${-rnd(i,18,2)}s;--d:${17+rnd(i,6,3)}s;--x:${rnd(i,52,4)-26}px"></i>`),
 fireflies:()=>R(16,i=>`<i class="ffly" style="left:${3+i*6}%;--w:${-rnd(i,20,2)}s;--d:${14+rnd(i,10,3)}s;--x:${rnd(i,90,4)-45}px"></i>`),
 petals:()=>R(11,i=>`<i class="petal" style="left:${3+i*9}%;--s:${13+rnd(i,9,1)}px;--w:${-rnd(i,16,2)}s;--d:${12+rnd(i,8,3)}s;--x:${rnd(i,80,4)-40}px"></i>`),
 silk:()=>[[46,8,22,"#e0342a"],[57,24,28,"#ffa51a"],[68,14,24,"#ff6f91"],[79,30,28,"#e0342a"],[90,10,24,"#19a38f"]].map(([x,l,s,c],i)=>`<i class="silk" style="left:${x}%;top:0;--l:${l}px;--s:${s}px;--c:${c};--w:${-i*.7}s;--d:${2.8+i*.3}s"><b></b></i>`).join("")};
setInterval(()=>{const el=$("gw");if(!el||document.hidden||!L)return;el.classList.add("out");setTimeout(()=>{if(!L||!$("gw"))return;gi=(gi+1)%L.greet.length;const p=ALLP[L.greet[gi]-1];el.innerHTML=`<span class="th">${txt(p)}</span><small>${p[2]}</small>`;el.classList.remove("out")},350)},3200);
// Photos you add later are picked up by name: hero-lo.jpg, hero-km.jpg, story-lo-1.jpg … story-km-5.jpg
const PH={};
function tryPhoto(name,then){if(name in PH){if(PH[name])then();return}const i=new Image();i.onload=()=>{PH[name]=true;then()};i.onerror=()=>PH[name]=false;i.src=name}
function hero(){
  const intro=!introDone[cur];introDone[cur]=true;const gp=ALLP[L.greet[gi]-1],ph=L.photo||(PH["hero-"+cur+".jpg"]?"hero-"+cur+".jpg":"");
  let h=`<header class="hero photo${ph?"":" drawn"}${intro?" intro":""}" data-k="${cur}" style="--flag:${FLAG[cur]};${ph?`--photo:url('${ph}')`:""}">${ph?`<div class="ph"></div>`:ART.SCENE[cur]}<div class="fxl" aria-hidden="true">${FX[L.fx]()}</div><div class="school">${esc(SCHOOL)}</div>
  <h1 class="ttl"><span class="w1">${L.w1}</span><span class="w2">${L.w2} <em>${L.w2e}</em></span><span class="th">${L.nativeTitle}</span></h1>
  <div class="hsp"></div><p class="lead">${L.lead}</p>
  <div class="greet"><button data-a="gsay" aria-label="Play">🔊</button><span id="gw"><span class="th">${txt(gp)}</span><small>${gp[2]}</small></span></div>`;
  if(!S.name)h+=`<div style="margin-top:18px"><label class="hi" for="nm" style="margin-bottom:8px;display:block">What’s your name?</label><div class="row"><input id="nm" maxlength="20" placeholder="Your name" autocomplete="given-name" value="${esc(draft)}"><button class="gold" data-a="setname">Start</button></div><div class="small" style="margin-top:8px">Your name and progress stay on this device.</div></div>`;
  else{const x=S.xp||0,pr=x%100;
    h+=`<div class="row between" style="margin-top:18px"><div class="hi"><span class="th">${L.hi}</span>, ${esc(S.name)}! ${L.hiEmoji}</div><button class="linkbtn" data-a="rename">Change</button></div>
    <div class="stats"><div class="stat"><b>${x}</b><span>⭐ XP</span></div><div class="stat"><b>${S.streak||0}</b><span>🔥 day streak</span></div><div class="stat"><b>${lvl(x)}</b><span>🏅 level</span></div></div>
    <div class="xpbar"><i style="width:${pr}%"></i></div><div class="small">${100-pr} XP to level ${lvl(x)+1} · ${doneUnits()} of 10 ${L.name} units passed</div>`}
  return h+`<div class="flag"></div></header>`;
}
// Slide the front photo so the face sits in the free gap between the title and the text below it
function placePhoto(){
  const h=document.querySelector(".hero.photo:not(.drawn)"),f=L&&L.face;if(!h)return;
  const gap=h.querySelector(".hsp"),lead=h.querySelector(".lead"),ph=h.querySelector(".ph"),src=ph.dataset.src||(ph.dataset.src=L.photo);
  const im=placePhoto[src]||(placePhoto[src]=Object.assign(new Image(),{onload:placePhoto,src}));if(!im.naturalWidth)return;
  const w=im.naturalWidth,ht=im.naturalHeight,W=h.clientWidth;let s,H;
  gap.style.minHeight="";
  for(let i=0;i<4;i++){H=h.clientHeight;s=Math.max(W/w,H/ht);if(f){const need=(f[3]-f[1])*ht*s+32;if(gap.offsetHeight<need)gap.style.minHeight=Math.ceil(need)+"px";else break}}
  H=h.clientHeight;const t=gap.offsetTop,b=lead.offsetTop,iw=w*s,ih=ht*s;let y=(H-ih)/2,x=(W-iw)*.66;
  if(f){y=Math.min(0,Math.max(t+14-f[1]*ih,Math.min(y,b-14-f[3]*ih)));x=Math.min(0,Math.max(W-iw,Math.min(x,W-10-f[2]*iw)));
    h.style.setProperty("--fx",(f[0]+f[2])/2*iw+x+"px");h.style.setProperty("--fy",(f[1]+f[3])/2*ih+y+"px");h.style.setProperty("--fr",(f[3]-f[1])*ih*.62+"px")}
  ph.style.backgroundSize=iw+"px "+ih+"px";ph.style.backgroundPosition=x+"px "+y+"px";
  h.style.setProperty("--t",t+"px");h.style.setProperty("--b",b+"px");
}
addEventListener("resize",()=>{if(cur&&V.v==="home")placePhoto()});
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",()=>{if(cur&&V.v==="home")placePhoto()});
let draft="";try{draft=sessionStorage.getItem("ft-draft")||""}catch(e){}
function dailyPhrase(){const d=new Date(),n=Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-new Date(d.getFullYear(),0,1))/864e5)+1;return ALLP[(n*37)%100]}
function installCard(){
  if(installEvt)return `<div class="card install"><span style="font-size:28px">📲</span><div class="grow"><b>Install the app</b><div class="mut">Open it from your home screen.</div></div><button data-a="install">Install</button></div>`;
  if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!navigator.standalone&&!S.iosHint&&window.top===window)return `<div class="card install"><span style="font-size:28px">📲</span><div class="grow"><b>Add to your home screen</b><div class="mut">In Safari tap Share ⬆️ then “Add to Home Screen”.</div></div><button class="ghost" data-a="iosok">OK</button></div>`;
  return ""}
function voiceCard(){if(L.recorded||recorded(cur,1))return "";const v=ttsFor(cur);
  return `<div class="card voicenote"><span style="font-size:28px">${v?"🗣️":"🔇"}</span><div class="grow"><b>${v?"Using your browser’s "+L.name+" voice":"No "+L.name+" voice in this browser"}</b><div class="mut">${v?"A computer voice, for now. Recorded clips can replace it.":"You can still read, play cards and take quizzes. To hear it, open this page in Microsoft Edge on a computer."}</div></div></div>`}
function home(){
  const dp=dailyPhrase(),nmiss=missed().length;let h=hero();
  if(S.name)h+=`<div class="badges">${BG().map(b=>`<div class="badge${D.badges.includes(b[0])?" on":""}"><i>${b[1]}</i>${b[2]}</div>`).join("")}</div>`;
  h+=voiceCard()+`<div class="sec"><h2>Phrase of the day</h2></div><div class="card daily"><button class="playbig" data-a="daily" aria-label="Play phrase of the day">🔊</button><div class="grow"><div class="th" style="font-size:22px;font-weight:600">${txt(dp)}</div>${S.rom?`<div class="rom">${rom(dp)}</div>`:""}<div class="mut">${dp[2]}</div></div></div>`;
  if(nmiss)h+=`<button class="review" data-a="review"><span style="font-size:28px">🔁</span><span class="grow"><b>Review your mistakes</b><br><span class="mut">${nmiss} phrase${nmiss===1?"":"s"} to practise again</span></span><span style="font-size:22px">›</span></button>`;
  L.LV.forEach((l,li)=>{const ids=[0,1,2,3,4].map(k=>li*5+k),dn=ids.filter(i=>passed(i)).length;
    h+=`<div class="sec"><h2>${l[1]} ${l[0]}</h2><span class="mut">${dn}/5</span></div><p class="mut batchnote">${l[2]}</p><div class="grid">`+ids.map(i=>{const u=U[i],b=D.best[i]||0;return `<button class="unit${b>=80?" done":""}" data-a="open" data-i="${i}"><span class="no">${b>=80?"✓ ":""}${i+1}</span><span class="em">${u.e}</span><span class="nm">${u.t}</span><span class="tn th">${u.th}</span><span class="sub">${b?"Best "+b+"%":u.p.length+" phrases"}</span><span class="pb"><i style="width:${b}%"></i></span></button>`}).join("")+`</div>`});
  return h+installCard()+`<p class="foot">Made with ❤️ for learners of ${L.name} · <span class="th">${L.keep}</span> (keep going!)</p>`;
}

// ---------- Video or picture stories ----------
const phraseCards=ns=>ns.map(n=>{const p=ALLP[n-1];return `<div class="card phrase"><button class="play" data-a="psay" data-k="${cur}" data-n="${n}" aria-label="Play">🔊</button><div class="grow"><div class="tl th">${txt(p)}</div>${S.rom?`<div class="rom">${rom(p)}</div>`:""}<div class="en">${p[2]}</div></div></div>`}).join("");
function videoView(){
  let h;const W=L.video;
  if(W){h=`<header class="pagehead"><h1>🎬 Watch & learn</h1><p>${W.lead}</p><span class="tag">Video · ${W.len}</span>${ART.char(cur)}</header><div class="vwrap"><video id="vid" src="${W.src}" poster="${W.poster}" controls playsinline preload="metadata"></video></div>
    <div class="sec"><h2>Chapters</h2><span class="mut">${W.ch.length}</span></div><div class="chs">`+W.ch.map((c,i)=>`<button class="chp${i===vch?" on":""}" data-a="seek" data-i="${i}"><span class="t">${Math.floor(c[0]/60)}:${String(Math.floor(c[0]%60)).padStart(2,"0")}</span><span class="grow"><span class="th">${c[1]}</span>${S.rom?`<span class="rom"> ${c[2]}</span>`:""}<small>${c[3]}</small></span><span class="yr${/Nom|Awai|Prop|Intro|Outro/.test(c[4])?" nom":""}">${c[4]}</span></button>`).join("")+`</div>`}
  else{const T=L.story;h=`<header class="pagehead"><h1>📖 ${T.title}</h1><p>${T.lead}</p><span class="tag">5 picture stories</span>${ART.char(cur)}</header>
    <div class="reel" id="reel" tabindex="0" aria-label="Stories">`+T.s.map((s,i)=>`<article class="sto">${T.photos?`<div class="pic" role="img" aria-label="${s[3]}" style="background-image:url('story-${cur}-${i+1}.jpg')"></div>`:`<div class="pic" data-f="story-${cur}-${i+1}.jpg">${ART.STORY[s[0]]}</div>`}<div class="txt"><span class="tg">${s[5]}</span><div class="wd th">${s[1]}</div><div><span class="rm">${s[2]}</span> · <b>${s[3]}</b></div><p>${s[4]}</p></div></article>`).join("")+`</div>
    <div class="row" style="margin-top:6px"><button class="ghost" data-a="stprev" aria-label="Previous story">‹</button><div class="dots grow" style="margin:0">${T.s.map((_,i)=>`<i class="${i===sti?"cur":""}"></i>`).join("")}</div><button data-a="stnext" aria-label="Next story">›</button></div>`}
  return h+`<div class="sec"><h2>Useful phrases</h2><span class="mut">${L.storyPhrases.length}</span></div>`+phraseCards(L.storyPhrases)+`<button class="wide" data-a="nav" data-v="study" style="margin-top:6px">Practise in Study ✏️</button>`;
}
function hookVideo(){
  const v=$("vid");
  if(v){v.addEventListener("timeupdate",()=>{let k=0;L&&L.video&&L.video.ch.forEach((c,i)=>{if(v.currentTime>=c[0])k=i});if(k!==vch){vch=k;document.querySelectorAll(".chp").forEach((b,i)=>b.classList.toggle("on",i===k))}});
    v.addEventListener("ended",()=>{if(!D.vidDone){D.vidDone=1;addXP(20);toast("Video watched! +20 XP 🎬")}})}
  const r=$("reel");
  if(r){document.querySelectorAll(".pic[data-f]").forEach(p=>tryPhoto(p.dataset.f,()=>{p.innerHTML="";p.style.backgroundImage=`url('${p.dataset.f}')`}));
    r.scrollLeft=sti*(r.children[0].offsetWidth+12);
    r.addEventListener("scroll",()=>{const i=Math.min(4,Math.max(0,Math.round(r.scrollLeft/(r.children[0].offsetWidth+12))));if(i!==sti){sti=i;document.querySelectorAll(".dots i").forEach((d,k)=>d.className=k===i?"cur":"");if(i===4&&!D.vidDone){D.vidDone=1;addXP(20);toast("Five stories, five new words! +20 XP 📖")}}},{passive:true});
    r.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();stGo(sti+(e.key==="ArrowRight"?1:-1))}})}
}
function stGo(i){const r=$("reel");if(r)r.scrollTo({left:Math.min(4,Math.max(0,i))*(r.children[0].offsetWidth+12),behavior:calm()?"auto":"smooth"})}

// ---------- Study ----------
const EX=()=>[{id:"order",e:"🧩",t:"Build the sentence",d:`Tap the ${L.name} words in the right order`},{id:"match",e:"🔗",t:"Match the pairs",d:`Connect ${L.name} and English`},{id:"sp",...L.special},{id:"price",e:"💰",t:"Listen to the price",d:"Hear a number, tap what you heard"},{id:"chat",e:"🛍️",t:"Market conversation",d:"Talk with a vendor, step by step"}];
function startEx(id){
  const NK=Object.keys(L.NUMS).map(Number);
  if(id==="order")X={id,i:0,score:0,qs:shuf(L.ORDER).slice(0,4).map(([n,w])=>({n,w,pool:shuf(w.map((x,k)=>k)),pick:[]}))};
  if(id==="match"){const ps=shuf(ALLP.filter(p=>p[2].length<26)).slice(0,5);X={id,ps,th:shuf(ps),en:shuf(ps),sel:null,done:[],bad:null,miss:{},score:0}}
  if(id==="sp")X={id,i:0,score:0,pick:null,qs:shuf(L.special.make(ALLP)).slice(0,6).map(q=>({...q,opts:q.opts?shuf(q.opts):L.special.opts}))};
  if(id==="price")X={id,i:0,score:0,pick:null,qs:shuf(NK).slice(0,5).map(n=>({n,opts:shuf([n,...shuf(NK.filter(x=>x!==n)).slice(0,3)])}))};
  if(id==="chat")X={id,i:0,log:[],pick:null,opts:[],score:0};
  V={v:"ex",x:id};render();window.scrollTo(0,0);
  if(id==="price")sayPrice(350);if(id==="chat")chatStep();
}
const sayPrice=ms=>{const x=X;setTimeout(()=>{if(X===x&&X.qs[X.i]&&canHear(ALLP[X.qs[X.i].n-1]))play(ALLP[X.qs[X.i].n-1])},ms)};
function chatStep(){if(!X||X.id!=="chat"||V.v!=="ex")return;const c=L.CHAT[X.i],x=X;if(!c)return;X.opts=shuf([c.ok,...c.bad]);X.pick=null;if(c.them){X.log.push({who:"them",n:c.them});render();setTimeout(()=>{if(X===x)play(ALLP[c.them-1])},300)}else render()}
function exDone(total){const pc=Math.round(X.score/total*100);D.ex[X.id]=Math.max(D.ex[X.id]||0,pc);addXP(X.score*5+(pc>=80?20:0));if(pc>=80)burst(70);X.fin=true;save()}
function studyView(){return `<header class="pagehead"><h1>✏️ Study</h1><p>Short exercises that use the phrases from your units.</p><span class="tag">Sample exercises · prototype</span>${ART.char(cur)}</header>`+EX().map(e=>{const b=D.ex[e.id];return `<button class="ex" data-a="exstart" data-x="${e.id}"><span class="em">${e.e}</span><span class="grow"><b>${e.t}</b><span class="mut">${e.d}</span></span>${b!=null?`<span class="done" style="${b<80?"color:var(--mut)":""}">${b>=80?"✓ ":""}${b}%</span>`:`<span style="font-size:22px;color:var(--mut)">›</span>`}</button>`}).join("")}
const stars=pc=>{const n=pc>=100?3:pc>=80?2:pc>=40?1:0;return `<div class="stars">${"★".repeat(n)}<span style="opacity:.2">${"★".repeat(3-n)}</span></div>`};
const cheer=pc=>pc===100?`Perfect! <span class="th">${L.cheer}</span> 🎉`:null;
function finCard(total){const pc=Math.round(X.score/total*100);return `<div class="card result">${ART.char(cur)}${stars(pc)}<div class="score">${X.score}/${total}</div><p class="mut">${cheer(pc)||(pc>=80?"Great job!":"Nice try. Practise and play again.")}</p><div class="row" style="margin-top:14px"><button class="ghost grow" data-a="exstart" data-x="${X.id}">Play again</button><button class="grow" data-a="nav" data-v="study">More exercises</button></div></div>`}
function exView(){
  const e=EX().find(x=>x.id===X.id);let h=`<div class="top"><div class="row"><button class="back" data-a="nav" data-v="study" aria-label="Back">‹</button><div class="grow"><div class="mut" style="font-weight:800">Study · ${L.name}</div><h2>${e.e} ${e.t}</h2></div></div></div><div class="anim">`;
  const cls=(o,ans)=>X.pick!=null?(o===ans?" ok":o===X.pick?" bad":""):"",off=X.pick!=null?"disabled":"",cont=a=>`<button class="wide" data-a="${a}">${X.i+1<X.qs.length?"Continue":"See result"}</button>`;
  if(X.qs){X.res=X.res||[];h+=`<div class="dots">${X.qs.map((_,k)=>`<i class="${X.res[k]===true?"ok":X.res[k]===false?"bad":k===X.i?"cur":""}"></i>`).join("")}</div>`;if(X.fin)return h+finCard(X.qs.length)+`</div>`}
  if(X.id==="order"){const q=X.qs[X.i],full=q.pick.length===q.w.length;
    h+=`<p class="prompt" style="margin-top:14px">Say in ${L.name}:</p><div class="big" style="font-size:24px;margin-top:4px">${ALLP[q.n-1][2]}</div><div class="tiles">${q.pick.map((k,j)=>`<button class="tile" data-a="otake" data-j="${j}">${q.w[k]}</button>`).join("")||'<span class="mut">Tap the words below</span>'}</div><div class="tiles pool">${q.pool.map(k=>`<button class="tile${q.pick.includes(k)?" used":""}" data-a="oput" data-k="${k}">${q.w[k]}</button>`).join("")}</div>`;
    h+=q.chk!=null?`<div class="card" style="text-align:center">${q.chk?"✅ Correct!":"❌ Correct order:"} <span class="th" style="font-size:20px;font-weight:600">${txt(ALLP[q.n-1])}</span></div>${cont("onext")}`:`<button class="wide" data-a="ocheck" ${full?"":"disabled style='opacity:.5'"}>Check</button>`}
  if(X.id==="match"){if(X.fin)return h+finCard(5)+`</div>`;
    h+=`<p class="prompt" style="margin-top:14px">Tap a ${L.name} phrase, then its meaning</p><div class="pairs"><div>${X.th.map(p=>`<button class="opt th${X.done.includes(p.n)?" ok gone":""}${X.sel===p.n?" sel":""}" style="margin-bottom:8px" data-a="mth" data-n="${p.n}" ${X.done.includes(p.n)?"disabled":""}>${txt(p)}</button>`).join("")}</div><div>${X.en.map(p=>`<button class="opt${X.done.includes(p.n)?" ok gone":""}${X.bad===p.n?" bad":""}" style="margin-bottom:8px" data-a="men" data-n="${p.n}" ${X.done.includes(p.n)?"disabled":""}>${p[2]}</button>`).join("")}</div></div>`}
  if(X.id==="sp"){const q=X.qs[X.i],bl=`<span class="blank">${X.pick!=null?X.pick:"?"}</span>`;
    h+=`<p class="prompt" style="margin-top:14px">${q.big?`<span style="font-size:40px;display:block">${q.big}</span>`:""}${q.top}</p><div class="big th">${q.s.includes("_")?q.s.replace("_",bl):q.s}</div><p class="mut" style="text-align:center">${q.en}</p><div class="pairs">`+q.opts.map(o=>`<button class="opt th${cls(o,q.a)}" style="text-align:center;font-size:22px" data-a="sp" data-o="${o}" ${off}>${o}</button>`).join("")+`</div>`;
    if(X.pick!=null)h+=`<div class="card tips"><b>💡</b> ${L.special.note}</div>${cont("spnext")}`}
  if(X.id==="price"){const q=X.qs[X.i],p=ALLP[q.n-1],ear=canHear(p);
    h+=ear?`<div style="text-align:center;margin:18px 0 8px"><button class="playbig" style="width:84px;height:84px;font-size:34px;margin:0 auto" data-a="prsay" aria-label="Play">🔊</button></div><p class="mut" style="text-align:center">Which number did you hear?</p>`:`<div class="big th">${txt(p)}</div><div class="rom" style="text-align:center">${rom(p)}</div><p class="mut" style="text-align:center">No voice in this browser, so read it: which number is it?</p>`;
    h+=`<div class="pairs">`+q.opts.map(n=>`<button class="opt${cls(n,q.n)}" style="text-align:center;font-size:20px;font-weight:900" data-a="pr" data-n="${n}" ${off}>${L.NUMS[n]}</button>`).join("")+`</div>`;
    if(X.pick!=null)h+=(ear?`<div class="card" style="text-align:center"><span class="th" style="font-size:22px;font-weight:600">${txt(p)}</span><div class="rom">${rom(p)}</div></div>`:"")+cont("prnext")}
  if(X.id==="chat"){
    h+=`<p class="mut" style="text-align:center;margin-top:12px">🛍️ ${L.market} Tap 🔊 to hear the vendor again.</p><div class="chat">`+X.log.map(m=>{const p=ALLP[m.n-1];return `<div class="bub ${m.who}">${m.who==="them"?`<button class="mini" data-a="psay" data-k="${cur}" data-n="${m.n}" aria-label="Play">🔊</button>`:""}<div><span class="th">${txt(p)}</span><small>${p[2]}</small></div></div>`}).join("")+`</div>`;
    if(X.i>=L.CHAT.length)return h+finCard(L.CHAT.length)+`</div>`;
    const c=L.CHAT[X.i];h+=`<p class="prompt">👉 ${c.ask}</p>`+X.opts.map(n=>{const p=ALLP[n-1];return `<button class="opt${cls(n,c.ok)}" data-a="ch" data-n="${n}" ${off}><span class="th">${txt(p)}</span>${S.rom?`<br><span class="rom">${rom(p)}</span>`:""}</button>`}).join("");
    if(X.pick!=null&&X.pick!==c.ok)h+=`<button class="wide" data-a="chnext">Continue</button>`}
  return h+`</div>`;
}

// ---------- Units, cards, quiz ----------
const navBar=()=>`<nav class="nav"><div>${[["river","🌊","River"],["home","🏠","Learn"],["video",L.video?"🎬":"📖",L.video?"Video":"Stories"],["study","✏️","Study"]].map(t=>`<button class="${(V.v===t[0]||(t[0]==="home"&&(V.v==="unit"||V.v==="review"))||(t[0]==="study"&&V.v==="ex"))?"on":""}" data-a="${t[0]==="river"?"river":"nav"}" data-v="${t[0]}"><i>${t[1]}</i>${t[2]}</button>`).join("")}</div></nav>`;
const missed=()=>D.miss.map(n=>ALLP[n-1]).filter(Boolean);
const topBar=(title,sub,tabs)=>`<div class="top"><div class="row"><button class="back" data-a="home" aria-label="Back">‹</button><div class="grow"><div class="mut" style="font-weight:800">${sub}</div><h2>${title}</h2></div></div>${tabs||""}</div>`;
function unitView(){
  const u=U[V.u],tabs=[["learn","📖 Learn"],["cards","🃏 Cards"],["quiz","🎯 Quiz"]];
  let h=topBar(`${u.e} ${u.t}`,`Batch ${V.u<5?1:2} · Unit ${V.u+1} of 10 · <span class="th">${u.th}</span>`,`<div class="seg">${tabs.map(t=>`<button class="${V.tab===t[0]?"on":""}" data-a="tab" data-t="${t[0]}">${t[1]}</button>`).join("")}</div>${V.tab!=="quiz"?`<div class="chips"><button class="chip${S.rom?" on":""}" data-a="rom">Aa Sounds like</button></div>`:""}`)+`<div class="anim">`;
  if(V.tab==="learn"){
    h+=`<div class="card tips"><b>💡 Grammar tips</b><ul>${u.tips.map(t=>`<li>${t}</li>`).join("")}</ul></div>`+u.p.map((p,i)=>`<div class="card phrase"><button class="play" data-a="say" data-i="${i}" aria-label="Play">🔊</button><div class="grow"><div class="num">${p.n}</div><div class="tl th">${txt(p)}</div>${S.rom?`<div class="rom">${rom(p)}</div>`:""}<div class="en">${p[2]}</div></div><div class="acts"><button class="mini" data-a="slow" data-i="${i}" aria-label="Play slowly">🐢</button><button class="mini" data-a="rec" data-i="${i}" aria-label="Record yourself">🎤</button></div></div>`).join("");
    h+=`<div class="card culture"><b>${L.flag} Did you know?</b><p>${u.c}</p></div><p class="mut" style="text-align:center">🔊 listen · 🐢 slowly · 🎤 record yourself and compare</p><button class="wide" data-a="tab" data-t="quiz">Ready? Take the quiz 🎯</button>`}
  if(V.tab==="cards"){
    if(!F||F.u!==V.u||F.k!==cur)F={k:cur,u:V.u,d:shuf(u.p.map((_,i)=>i)),i:0,flip:false};
    const p=u.p[F.d[F.i]];
    h+=`<div class="flipwrap"><div class="flip${F.flip?" on":""}" data-a="flip" role="button" tabindex="0"><div class="face front"><div class="w th">${txt(p)}</div>${S.rom?`<div class="r2">${rom(p)}</div>`:""}<div class="h">Tap to see the meaning</div></div><div class="face bk"><div class="w">${p[2]}</div><div class="h">Tap to see ${L.name}</div></div></div></div><div class="row"><button class="play" data-a="cardsay" aria-label="Play">🔊</button><button class="grow" data-a="cnext">Next card · ${F.i+1}/${F.d.length}</button></div>`}
  if(V.tab==="quiz")h+=quizView();
  return h+`</div>`;
}
function startQuiz(){
  const rv=V.u==="R",ps=rv?missed():U[V.u].p,pool=rv?ALLP:ps,types=["listen","read","rev","listen","read"];
  if(!ps.length){V={v:"home"};Q=null;toast("Nothing left to review 🎉");return}
  Q={u:V.u,i:0,score:0,pick:null,res:[],qs:shuf(ps).slice(0,5).map((p,k)=>{const others=shuf(pool.filter(x=>x!==p&&x[2]!==p[2])).slice(0,3);let t=types[k];if(t==="listen"&&!canHear(p))t=k?"rev":"read";return{type:t,p,opts:shuf([p,...others])}})};
}
function quizView(){
  if(!Q||Q.u!==V.u)return `<div class="card result">${ART.char(cur)}<h3 style="margin:8px 0">5 quick questions</h3><p class="mut">Listening, reading and translating. Score 80% or more to pass the unit.</p><button class="wide" data-a="qstart" style="margin-top:12px">Start quiz</button></div>`;
  const N=Q.qs.length,dots=`<div class="dots">${Q.qs.map((_,k)=>`<i class="${Q.res[k]===true?"ok":Q.res[k]===false?"bad":k===Q.i?"cur":""}"></i>`).join("")}</div>`;
  if(Q.i>=N){const pc=Math.round(Q.score/N*100);
    return dots+`<div class="card result">${ART.char(cur)}${stars(pc)}<div class="score">${Q.score}/${N}</div><p style="font-weight:900;margin:10px 0 2px">⭐ +${Q.score*10+(Q.bonus||0)} XP</p><p class="mut">${cheer(pc)||(pc>=80?(Q.u==="R"?"Very good!":"Very good! Unit passed ✓"):"Practise in Learn, then try again.")}</p><div class="row" style="margin-top:14px"><button class="ghost grow" data-a="qstart">Try again</button>${Q.u!=="R"&&Q.u<9&&pc>=80?`<button class="grow" data-a="open" data-i="${Q.u+1}">Next unit ›</button>`:""}</div></div>`}
  const q=Q.qs[Q.i],rev=q.type==="rev";
  let h=dots+`<div class="mut">Question ${Q.i+1} of ${N}</div>`;
  h+=q.type==="listen"?`<div style="text-align:center;margin:18px 0 8px"><button class="playbig" style="width:84px;height:84px;font-size:34px;margin:0 auto" data-a="qsay" aria-label="Play audio">🔊</button></div><p class="mut" style="text-align:center">What did you hear?</p>`:`<div class="big${rev?"":" th"}">${rev?q.p[2]:txt(q.p)}</div>${!rev&&S.rom?`<div class="rom" style="text-align:center">${rom(q.p)}</div>`:""}<p class="mut" style="text-align:center">${rev?"Choose the "+L.name:"Choose the meaning"}</p>`;
  h+=q.opts.map((o,k)=>{let c="opt";if(Q.pick!==null){if(o===q.p)c+=" ok";else if(k===Q.pick)c+=" bad"}return `<button class="${c}" data-a="ans" data-i="${k}" ${Q.pick!==null?"disabled":""}>${rev?`<span class="th">${txt(o)}</span>${S.rom?`<br><span class="rom">${rom(o)}</span>`:""}`:o[2]}</button>`}).join("");
  return h+(Q.pick!==null?`<button class="wide" style="margin-top:6px" data-a="qnext">${Q.i+1<N?"Continue":"See result"}</button>`:"");
}
const autoPlay=()=>{const q0=Q;if(Q&&Q.i<Q.qs.length&&Q.qs[Q.i].type==="listen")setTimeout(()=>{if(Q===q0&&Q.qs[Q.i])play(Q.qs[Q.i].p)},300)};
function render(){
  const app=$("app");
  if(!cur){app.className="riv";app.innerHTML=riverView();return}
  app.className="";
  app.innerHTML=({home,video:videoView,study:studyView,ex:exView,unit:unitView,review:()=>topBar("🔁 Review","Your mistakes")+`<div class="anim">`+quizView()+`</div>`}[V.v])()+navBar();
  if(V.v==="video")hookVideo();
  if(V.v==="home")placePhoto();
}

// ---------- Moving between languages ----------
function show(k){
  if(hasTTS)speechSynthesis.cancel();if(au&&k!==cur&&!k){au.pause()}
  if(mr&&mr.state==="recording")mr.stop();
  cur=k;L=k?LANGS[k]:null;D=k?S.L[k]:null;ALLP=L?L.P:[];U=L?L.U:[];Q=F=X=null;gi=0;vch=0;sti=0;
  V={v:k?"home":"river"};document.body.dataset.lang=k||"river";
  document.title=(L?L.name+" · ":"")+"One River, Four Tongues";
  document.querySelector("meta[name=theme-color]").content=k?WAVE[k]:"#ffb03a";
  render();window.scrollTo(0,0);
  if(k){loadVoice(k).then(()=>{if(cur===k&&V.v==="home"&&recorded(k,1)&&!L.recorded&&!$("nm"))render()});
    if(!L.photo)tryPhoto("hero-"+k+".jpg",()=>{if(cur===k&&V.v==="home"&&document.querySelector(".hero.drawn"))render()})}
}
let moving=false;
function sail(k){ // ride a wave to another language (or back to the river)
  if(moving)return;const go=()=>{const h=k?"#"+SLUG[k]:"#river";if(location.hash!==h)try{history.pushState(null,"",h)}catch(e){}show(k)};
  if(calm()){go();return}
  moving=true;const w=$("wave");w.style.setProperty("--wv",WAVE[k||"river"]);w.classList.remove("on");void w.offsetWidth;w.classList.add("on");
  setTimeout(go,560);setTimeout(()=>{w.classList.remove("on");moving=false},1180);
}
const fromHash=()=>KEYS.find(k=>"#"+SLUG[k]===location.hash)||null;
const onNav=()=>{const k=fromHash();if(k!==cur)show(k)};
addEventListener("hashchange",onNav);addEventListener("popstate",onNav);

// ---------- Taps ----------
document.addEventListener("input",e=>{if(e.target.id==="nm"){draft=e.target.value;try{sessionStorage.setItem("ft-draft",draft)}catch(x){}}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="nm")document.querySelector('[data-a="setname"]').click();if((e.key==="Enter"||e.key===" ")&&e.target.dataset&&e.target.dataset.a==="flip"){e.preventDefault();e.target.click()}});
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-a]");if(!b)return;
  const a=b.dataset.a,i=+b.dataset.i,u=U[V.u],top=()=>window.scrollTo(0,0);
  const mark=(ok,n=14)=>{X.res[X.i]=ok;if(ok){X.score++;burst(n)}else if(navigator.vibrate)navigator.vibrate(60);render()};
  const nextQ=()=>{X.i++;X.pick=null;if(X.i>=X.qs.length)exDone(X.qs.length);render()};
  const A={
  lang(){const k=b.dataset.k;if(moving)return;b.classList.add("go");const p=LANGS[k].P[0];if(canHear(p))play(p);setTimeout(()=>sail(k),calm()?0:420)},
  river(){sail(null)},
  think(){ti=i;document.querySelectorAll(".thoughts .chip").forEach((c,k)=>c.classList.toggle("on",k===i));$("four").innerHTML=fourView()},
  guess(){G.pick=b.dataset.k;const ok=G.pick===G.k;G.run=ok?G.run+1:0;if(ok){burst(18);addXP(2)}$("guess").innerHTML=guessView();if(canHear(G.p))play(G.p)},
  gnext(){newGuess();$("guess").innerHTML=guessView()},
  open(){V={v:"unit",u:i,tab:"learn"};Q=F=null;render();top()},
  setname(){const v=($("nm").value||"").trim().slice(0,20);if(!v){toast("Please type your name.");return}S.name=v;draft="";try{sessionStorage.removeItem("ft-draft")}catch(x){}save();render();burst(30)},
  rename(){draft=S.name;S.name="";render()},
  rom(){S.rom=!S.rom;save();render()},
  daily(){play(dailyPhrase(),false,null,b)},gsay(){play(ALLP[L.greet[gi]-1],false,null,b)},
  review(){V={v:"review",u:"R"};Q=null;startQuiz();render();top();autoPlay()},
  home(){V={v:"home"};render();top()},nav(){V={v:b.dataset.v};X=null;render();top()},
  tab(){V.tab=b.dataset.t;render();top()},
  say(){play(u.p[i],false,null,b)},slow(){play(u.p[i],true,null,b)},rec(){toggleRec(u.p[i],b)},
  psay(){play(LANGS[b.dataset.k].P[+b.dataset.n-1],false,null,b)},
  flip(){F.flip=!F.flip;b.classList.toggle("on",F.flip)},cardsay(){play(u.p[F.d[F.i]],false,null,b)},
  cnext(){F.i=(F.i+1)%F.d.length;F.flip=false;addXP(2);render()},
  qstart(){startQuiz();render();autoPlay()},qsay(){play(Q.qs[Q.i].p,false,null,b)},
  ans(){const q=Q.qs[Q.i],ok=q.opts[i]===q.p;Q.pick=i;Q.res[Q.i]=ok;if(ok){D.miss=D.miss.filter(x=>x!==q.p.n);Q.score++;addXP(10);burst(16)}else{if(!D.miss.includes(q.p.n))D.miss.push(q.p.n);save();if(navigator.vibrate)navigator.vibrate(60)}render()},
  qnext(){Q.i++;Q.pick=null;const N=Q.qs.length;if(Q.i>=N){const pc=Math.round(Q.score/N*100);if(Q.u!=="R"){D.best[Q.u]=Math.max(D.best[Q.u]||0,pc);if(pc===100)D.perfect=true}Q.bonus=pc>=80?(pc===100?50:20):5;addXP(Q.bonus);if(pc>=80)burst(70)}render();autoPlay()},
  install(){if(installEvt){installEvt.prompt();installEvt.userChoice.finally(()=>{installEvt=null;render()})}},iosok(){S.iosHint=1;save();render()},
  seek(){const v=$("vid"),c=L.video.ch[i];v.currentTime=c[0]+.3;v.play().catch(()=>{});vch=i;document.querySelectorAll(".chp").forEach((x,k)=>x.classList.toggle("on",k===i));v.scrollIntoView({behavior:calm()?"auto":"smooth",block:"start"})},
  stprev(){stGo(sti-1)},stnext(){stGo(sti===4?0:sti+1)},
  exstart(){startEx(b.dataset.x)},
  oput(){const q=X.qs[X.i],k=+b.dataset.k;if(q.chk==null&&!q.pick.includes(k)){q.pick.push(k);render()}},
  otake(){const q=X.qs[X.i];if(q.chk==null){q.pick.splice(+b.dataset.j,1);render()}},
  ocheck(){const q=X.qs[X.i];q.chk=q.pick.every((k,j)=>q.w[k]===q.w[j]);if(canHear(ALLP[q.n-1]))play(ALLP[q.n-1]);mark(q.chk)},onext:nextQ,
  mth(){X.sel=+b.dataset.n;X.bad=null;if(canHear(ALLP[X.sel-1]))play(ALLP[X.sel-1]);render()},
  men(){const n=+b.dataset.n;if(X.sel==null){toast("First tap a "+L.name+" phrase");return}if(n===X.sel){X.done.push(n);if(!X.miss[n])X.score++;X.sel=null;burst(12);if(X.done.length===5)exDone(5)}else{X.miss[X.sel]=1;X.bad=n}render()},
  sp(){X.pick=b.dataset.o;mark(X.pick===X.qs[X.i].a)},spnext:nextQ,
  prsay(){play(ALLP[X.qs[X.i].n-1],false,null,b)},pr(){X.pick=+b.dataset.n;mark(X.pick===X.qs[X.i].n)},prnext(){nextQ();if(!X.fin)sayPrice(300)},
  ch(){const c=L.CHAT[X.i],n=+b.dataset.n,x=X;X.pick=n;if(n!==c.ok){render();return}
    X.score++;X.log.push({who:"me",n});if(canHear(ALLP[n-1]))play(ALLP[n-1]);burst(12);X.i++;
    if(X.i>=L.CHAT.length){render();setTimeout(()=>{if(X===x){exDone(L.CHAT.length);render()}},400);return}X.opts=[];const nx=X.i;render();setTimeout(()=>{if(X===x&&X.i===nx)chatStep()},1300)},
  chnext(){const c=L.CHAT[X.i];X.log.push({who:"me",n:c.ok});X.i++;if(X.i>=L.CHAT.length){exDone(L.CHAT.length);render()}else chatStep()}
  };
  if(A[a])A[a]();
});
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installEvt=e;if(V.v==="river")render()});
addEventListener("appinstalled",()=>{installEvt=null;toast("Installed! Find Four Tongues on your home screen 🎉")});
show(fromHash());
}

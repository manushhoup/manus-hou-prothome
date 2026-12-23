"use strict";
const $=s=>document.querySelector(s);
const Cap=window.Capacitor, native=!!(Cap&&Cap.isNativePlatform&&Cap.isNativePlatform());
const P=native?Cap.Plugins:{};
const KEY="mhp-state";
const blank=()=>({lessons:{},days:[],notes:[],best:0,reminder:""});
let S=blank(), quiz=null;

async function load(){
  let raw=null;
  try{ raw=P.Preferences?(await P.Preferences.get({key:KEY})).value:localStorage.getItem(KEY) }catch(e){}
  try{ if(raw) S=Object.assign(blank(),JSON.parse(raw)) }catch(e){}
}
function save(){
  const value=JSON.stringify(S);
  try{ if(P.Preferences) P.Preferences.set({key:KEY,value}); else localStorage.setItem(KEY,value) }catch(e){}
}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const bn=n=>Number(n).toLocaleString("bn-BD",{useGrouping:false});
const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const shift=n=>{const d=new Date();d.setDate(d.getDate()+n);return day(d)};
function streak(){let i=S.days.includes(day())?0:-1,c=0;while(S.days.includes(shift(i))){c++;i--}return c}
const total=()=>Object.values(PATHS).reduce((a,p)=>a+p.items.length,0);
const done=k=>PATHS[k].items.filter((_,i)=>S.lessons[k+":"+i]).length;
const bar=(a,b)=>`<div class="bar"><i style="width:${Math.round(a/b*100)}%"></i></div>`;
const challenge=()=>CHALLENGES[Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)%CHALLENGES.length];
const pathCard=k=>{const [en,b]=PATHS[k].title.split(" · ");return `<button class="card" data-go="path/${k}"><div class="emoji">${ICONS[k]}</div><h3>${b}</h3><div class="muted">${en}</div>${bar(done(k),PATHS[k].items.length)}</button>`};

const views={
home(){
  const n=Object.keys(S.lessons).length, today=S.days.includes(day());
  const next=Object.keys(PATHS).find(k=>done(k)<PATHS[k].items.length);
  return `<div class="head"><div><div class="muted">স্বাগতম 🌱</div><h1>মানুষ হও প্রথমে</h1></div><img src="logo.png" alt="লোগো"></div>
  <section class="hero"><div class="big">🔥 ${bn(streak())} দিন</div><p>ধারাবাহিক অনুশীলন</p>${bar(n,total())}<p>${bn(total())}টি পাঠের মধ্যে ${bn(n)}টি শেষ</p></section>
  <h2>আজকের চ্যালেঞ্জ</h2><div class="card"><p>${challenge()}</p><button class="btn ${today?"done":""}" data-act="daily">${today?"✓ আজকেরটি সম্পন্ন":"করেছি"}</button></div>
  ${next?`<h2>শেখা চালিয়ে যাও</h2><div class="grid">${pathCard(next)}</div>`:`<div class="box">🎉 সব পাঠ শেষ! এবার বাস্তবে চর্চা করো।</div>`}
  <div class="box"><b>“মানুষ হওয়া, এটাই প্রথম শিক্ষা।”</b><p class="muted">Character grows through small choices, repeated every day.</p></div>`;
},
learn:()=>`<h1>শেখার বিষয়</h1><p class="muted">Learning Paths</p><div class="grid">${Object.keys(PATHS).map(pathCard).join("")}</div>`,
path(k){
  const p=PATHS[k];
  return `<button class="back" data-go="learn">‹ সব বিষয়</button><h1>${ICONS[k]} ${p.title}</h1><p class="muted">${p.intro}</p><h2>${bn(done(k))}/${bn(p.items.length)} সম্পন্ন</h2>`+
  p.items.map((x,i)=>{const ok=S.lessons[k+":"+i];return `<button class="card row" data-go="lesson/${k}/${i}"><span class="dot ${ok?"ok":""}">${ok?"✓":bn(i+1)}</span><span class="grow"><h3>${x[0]}</h3></span><span class="muted">›</span></button>`}).join("");
},
lesson(k,i){
  i=+i;const x=PATHS[k].items[i], ok=S.lessons[k+":"+i], more=i+1<PATHS[k].items.length;
  return `<button class="back" data-go="path/${k}">‹ ফিরে যাও</button><h1>${x[0]}</h1><div class="card"><p>${x[1]}</p><div class="box"><b>বাস্তব উদাহরণ</b><p>${x[2]}</p></div></div>
  <div class="box"><b>একটু ভাবো</b><p>আজকের শেখা বিষয়টি তুমি বাস্তব জীবনে কোথায় প্রয়োগ করতে পারবে?</p></div>
  <button class="btn ${ok?"done":""}" data-act="lesson" data-id="${k}:${i}">${ok?"✓ শেখা হয়েছে":"শিখেছি"}</button>
  <button class="btn alt" data-go="${more?`lesson/${k}/${i+1}`:`path/${k}`}">${more?"পরের পাঠ ›":"বিষয়ে ফিরে যাও"}</button>`;
},
quiz(){
  if(!quiz) quiz={i:0,score:0,picked:null};
  if(quiz.i>=QUIZ.length) return `<h1>ফলাফল</h1><div class="hero"><div class="big">${bn(quiz.score)}/${bn(QUIZ.length)}</div><p>সেরা স্কোর: ${bn(S.best)}</p></div><button class="btn" data-act="restart">আবার খেলো</button>`;
  const [q,opts,c,why]=QUIZ[quiz.i], p=quiz.picked;
  return `<h1>কুইজ</h1><p class="muted">প্রশ্ন ${bn(quiz.i+1)}/${bn(QUIZ.length)}</p>${bar(quiz.i,QUIZ.length)}<h2>${q}</h2>`+
  opts.map((o,i)=>`<button class="opt ${p===null?"":i===c?"right":i===p?"wrong":""}" data-act="pick" data-id="${i}">${o}</button>`).join("")+
  (p===null?"":`<div class="box" role="status"><b>${p===c?"✓ সঠিক!":"✗ আবার ভেবে দেখো"}</b><p>${why}</p></div><button class="btn" data-act="next">পরবর্তী</button>`);
},
me(){
  return `<h1>আমার অগ্রগতি</h1><div class="stats" style="margin-top:14px"><div class="card"><b>${bn(streak())}</b>টানা দিন</div><div class="card"><b>${bn(Object.keys(S.lessons).length)}</b>পাঠ</div><div class="card"><b>${bn(S.best)}</b>সেরা স্কোর</div></div>
  <h2>ভাবনার ডায়েরি</h2><div class="card"><textarea id="note" maxlength="1000" placeholder="আজ কোন ভালো কাজটি করলে?" aria-label="ভাবনা লেখো"></textarea><button class="btn" data-act="note">সংরক্ষণ করো</button></div>
  ${S.notes.map((n,i)=>`<div class="card"><div class="muted">${esc(n.d)}</div><p class="note">${esc(n.t)}</p><button class="back" data-act="delnote" data-id="${i}">মুছে ফেলো</button></div>`).join("")}
  <h2>দৈনিক রিমাইন্ডার</h2><div class="card"><input type="time" id="time" value="${esc(S.reminder||"20:00")}" aria-label="রিমাইন্ডারের সময়"><button class="btn" data-act="remind">${S.reminder?"সময় হালনাগাদ করো":"চালু করো"}</button>${S.reminder?`<button class="btn alt" data-act="unremind">বন্ধ করো</button>`:""}<p class="muted" id="msg" role="status"></p></div>
  <h2>গোপনীয়তা</h2><div class="card"><p class="muted">কোনো অ্যাকাউন্ট, বিজ্ঞাপন বা ট্র্যাকিং নেই। তোমার লেখা ও অগ্রগতি এই ডিভাইসেই থাকে।</p><button class="btn danger" data-act="reset">সব তথ্য মুছে ফেলো</button></div>`;
}};

const TABS=[["home","🏠","হোম"],["learn","📚","শেখো"],["quiz","❓","কুইজ"],["me","👤","আমি"]];
const route=()=>{const r=location.hash.slice(1).split("/");return views[r[0]]?r:["home"]};
function render(keepScroll){
  const [name,...args]=route(), y=scrollY;
  const v=$("#view");
  try{v.innerHTML=views[name](...args)}catch(e){location.hash="home";return}
  v.style.animation=keepScroll?"none":"";
  const tab=name==="path"||name==="lesson"?"learn":name;
  $("#nav").innerHTML=TABS.map(([k,i,l])=>`<button data-go="${k}" class="${k===tab?"on":""}" ${k===tab?'aria-current="page"':""}><span aria-hidden="true">${i}</span>${l}</button>`).join("");
  scrollTo(0,keepScroll?y:0);
}

async function setReminder(time){
  const N=P.LocalNotifications, msg=t=>{const m=$("#msg");if(m)m.textContent=t};
  if(!N) return msg("রিমাইন্ডার শুধু ইনস্টল করা অ্যাপে কাজ করবে।");
  try{
    await N.cancel({notifications:[{id:1}]});
    if(time){
      let perm=await N.checkPermissions();
      if(perm.display!=="granted") perm=await N.requestPermissions();
      if(perm.display!=="granted") return msg("ফোনের সেটিংস থেকে নোটিফিকেশন চালু করো।");
      const [hour,minute]=time.split(":").map(Number);
      await N.schedule({notifications:[{id:1,title:"মানুষ হও প্রথমে 🌱",body:"আজকের ছোট ভালো কাজটি করেছ?",schedule:{on:{hour,minute},allowWhileIdle:true}}]});
    }
    S.reminder=time;save();render(true);msg(time?"রিমাইন্ডার চালু হয়েছে ✓":"রিমাইন্ডার বন্ধ হয়েছে");
  }catch(e){msg("রিমাইন্ডার সেট করা যায়নি।")}
}
const markToday=()=>{if(!S.days.includes(day()))S.days.push(day())};
const acts={
  daily(){markToday()},
  lesson(id){if(S.lessons[id])delete S.lessons[id];else{S.lessons[id]=1;markToday()}},
  pick(i){if(quiz.picked!==null)return;quiz.picked=+i;if(+i===QUIZ[quiz.i][2])quiz.score++},
  next(){quiz.i++;quiz.picked=null;if(quiz.i===QUIZ.length)S.best=Math.max(S.best,quiz.score)},
  restart(){quiz=null},
  note(){const t=$("#note").value.trim();if(t){S.notes.unshift({d:day(),t});markToday()}},
  delnote(i){if(confirm("এই লেখাটি মুছবে?"))S.notes.splice(+i,1)},
  reset(){if(!confirm("সব অগ্রগতি ও লেখা মুছে যাবে। নিশ্চিত?"))return;if(S.reminder)setReminder("");S=blank();quiz=null}
};
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-go],[data-act]");if(!b)return;
  if(b.dataset.go){location.hash=b.dataset.go;return}
  const a=b.dataset.act;
  if(a==="remind") return void setReminder($("#time").value);
  if(a==="unremind") return void setReminder("");
  acts[a](b.dataset.id);save();render(a!=="next"&&a!=="restart");
});
addEventListener("hashchange",()=>render());
if(P.App) P.App.addListener("backButton",()=>{route()[0]==="home"?P.App.exitApp():history.back()});
load().then(()=>render());

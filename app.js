"use strict";
const $=s=>document.querySelector(s);
const Cap=window.Capacitor, native=!!(Cap&&Cap.isNativePlatform&&Cap.isNativePlatform());
const P=native?Cap.Plugins:{};
const KEY="mhp-state-v2", PASS=60, FINAL="final";
const blank=()=>({name:"",lessons:{},days:[],challenge:{},notes:[],exams:[],reminder:""});
let S=blank(), ex=null, ticker=null;

/* each account keeps its own progress on the device */
const storeKey=()=>user?KEY+":"+user.uid:KEY;
async function load(){
  if(!user){try{const u=JSON.parse(await store.get(SESSION));if(u&&u.uid)user=u}catch(e){}}
  if(needLogin()) return;
  S=blank();
  try{
    let raw=await store.get(storeKey());
    if(!raw&&user){raw=await store.get(KEY);if(raw){await store.set(storeKey(),raw);await store.remove(KEY)}} /* progress from before login */
    if(raw) S=Object.assign(blank(),JSON.parse(raw));
  }catch(e){}
  if(user&&!S.name) S.name=user.name||"";
}
function save(){ if(!needLogin()) store.set(storeKey(),JSON.stringify(S)) }
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const bn=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const shift=n=>{const d=new Date();d.setDate(d.getDate()+n);return day(d)};
const markToday=()=>{if(!S.days.includes(day()))S.days.push(day())};
function streak(){let i=S.days.includes(day())?0:-1,c=0;while(S.days.includes(shift(i))){c++;i--}return c}
const keys=Object.keys(PATHS);
const name=k=>k===FINAL?"চূড়ান্ত পরীক্ষা":PATHS[k]?PATHS[k].title.split(" · ")[1]:esc(videoById(k)?videoById(k).title:"ভিডিও পরীক্ষা");
const total=()=>keys.reduce((a,k)=>a+PATHS[k].items.length,0);
const done=k=>PATHS[k].items.filter((_,i)=>S.lessons[k+":"+i]).length;
const pct=(a,b)=>b?Math.round(a/b*100):0;
const bar=(a,b)=>`<div class="bar"><i style="width:${pct(a,b)}%"></i></div>`;
const level=p=>p>=90?"অসাধারণ":p>=75?"খুব ভালো":p>=PASS?"ভালো":"আরও অনুশীলন দরকার";
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* best score per topic, from topic exams and final-exam questions */
function mastery(k){
  let best=null;
  for(const e of S.exams){if((e.level||1)!==myLevel())continue;const t=e.topics[k]; if(t&&(e.kind===k||e.kind===FINAL)){const p=pct(t[0],t[1]); if(best===null||p>best)best=p}}
  return best;
}
const card=k=>{const p=PATHS[k],n=keys.indexOf(k)+1,d=done(k),all=p.items.length,pc=Math.round(d/all*100);return `<article class="subject t${n}">
<button class="subject-head" data-go="path/${k}"><span class="icon" aria-hidden="true">${ICONS[k]}</span><span class="grow"><small>${LANG==="en"?p.title.split(" · ")[0]:""}</small><b>${name(k)}</b></span><span class="ring" style="--p:${pc}"><i>${bn(pc)}%</i></span></button>
<p>${p.intro}</p><div class="tags">${p.items.map(x=>`<span>${x[0].split(" · ")[1]}</span>`).join("")}</div>
<div class="actions"><button class="btn" data-go="path/${k}">📖 পড়ো (${bn(d)}/${bn(all)})</button><button class="btn line" data-act="exam" data-id="${k}">📝 পরীক্ষা</button></div></article>`};

/* ---------- exam ---------- */
function start(kind,practice){
  const src=kind===FINAL?keys.flatMap(k=>shuffle(bank(k)).slice(0,3).map(q=>[k,q])):PATHS[kind]?shuffle(bank(kind)).slice(0,5).map(q=>[kind,q]):videoById(kind).questions.map(q=>[kind,q]);
  const qs=shuffle(src).map(([k,q])=>({k,q:q[0],right:q[1],opts:shuffle(q.slice(1))}));
  ex={kind,practice,qs,i:0,ans:[],end:practice?0:Date.now()+qs.length*(age().seconds+(autoOn()?20:0))*1000,result:null};
  if(location.hash==="#exam") render(); else location.hash="exam";
}
function finish(){
  const topics={};let score=0;
  ex.qs.forEach((q,i)=>{const ok=ex.ans[i]===q.right;const t=topics[q.k]||(topics[q.k]=[0,0]);t[1]++;if(ok){t[0]++;score++}});
  ex.result={level:myLevel(),kind:ex.kind,d:day(),score,total:ex.qs.length,topics};
  if(!ex.practice){S.exams.unshift(ex.result);S.exams=S.exams.slice(0,100);markToday();save()}
  render();
}
const clock=()=>{const s=Math.max(0,Math.ceil((ex.end-Date.now())/1000));return `⏱ ${bn(Math.floor(s/60))}:${bn(String(s%60).padStart(2,"0"))}`};
function tick(){
  if(!ex||ex.result||ex.practice) return;
  if(Date.now()>=ex.end) return void(route()[0]==="exam"?finish():null);
  const t=$("#clock"); if(t) t.textContent=clock();
}
function resultView(){
  const r=ex.result,p=pct(r.score,r.total);
  return `<h1>${ex.practice?"অনুশীলনের ফল":"পরীক্ষার ফল"}</h1><p class="muted">${name(r.kind)}${S.name?" · "+esc(S.name):""}</p>
  <div class="hero" style="margin-top:12px"><div class="big">${bn(p)}%</div><p>${bn(r.total)}টির মধ্যে ${bn(r.score)}টি সঠিক · ${level(p)}</p>${bar(r.score,r.total)}</div>
  ${r.kind===FINAL?chart3d("বিষয়ভিত্তিক ফল",Object.entries(r.topics).map(([k,t])=>[ICONS[k],pct(t[0],t[1])])):""}
  ${r.kind===FINAL?`<h2>কোন বিষয়ে কতটুকু শিখলে</h2>${Object.entries(r.topics).map(([k,t])=>`<div class="card"><b>${ICONS[k]} ${name(k)}</b> <span class="muted">${bn(t[0])}/${bn(t[1])}</span>${bar(t[0],t[1])}</div>`).join("")}`:""}
  <h2>উত্তর মিলিয়ে দেখো</h2>${ex.qs.map((q,i)=>{const a=ex.ans[i],ok=a===q.right;return `<div class="card"><b>${bn(i+1)}. ${q.q}</b><div class="opt ${ok?"right":"wrong"}">${ok?"✓":"✗"} তোমার উত্তর: ${a||"দেওয়া হয়নি"}</div>${ok?"":`<div class="opt right">সঠিক: ${q.right}</div><button class="back" data-go="${PATHS[q.k]?"path":"video"}/${q.k}">${PATHS[q.k]?"বিষয়টি আবার পড়ো":"ভিডিওটি আবার দেখো"} ›</button>`}</div>`}).join("")}
  <button class="btn" data-act="again">আবার দাও</button>${ex.practice?"":`<button class="btn alt" data-act="share">ফল শেয়ার করো</button>`}<p class="muted" id="msg" role="status"></p><button class="btn alt" data-go="exams">সব পরীক্ষা</button>`;
}

/* ---------- screens ---------- */
const views={
home(){
  const n=Object.keys(S.lessons).length, c=Object.keys(S.challenge).length;
  const next=keys.find(k=>done(k)<PATHS[k].items.length);
  return `<div class="head"><div><div class="muted">স্বাগতম ${S.name?esc(S.name):""} 🌱</div><h1>মানুষ হও প্রথমে</h1></div><img src="logo.png" alt="লোগো"></div>
  <section class="hero"><div class="big">${bn(pct(n,total()))}% শেখা</div><p>${bn(total())}টি পাঠের মধ্যে ${bn(n)}টি শেষ · 🔥 ${bn(streak())} দিন</p>${bar(n,total())}</section>
  <h2>কী করতে চাও?</h2><button class="card hero" data-go="videos"><h3>▶️ লেকচার ভিডিও</h3><p>দেখো, তারপর পরীক্ষা দাও</p></button><div class="grid">
  <button class="card" data-go="learn"><div class="emoji">📚</div><h3>পড়ো ও শেখো</h3></button>
  <button class="card" data-go="exams"><div class="emoji">📝</div><h3>পরীক্ষা দাও</h3></button>
  <button class="card" data-go="challenge"><div class="emoji">🎯</div><h3>৭ দিনের চ্যালেঞ্জ</h3><div class="muted">${bn(c)}/${bn(7)}</div></button>
  <button class="card" data-go="me"><div class="emoji">📈</div><h3>আমার অগ্রগতি</h3></button></div>
  ${next?`<h2>যেখানে ছিলে</h2>${card(next)}`:`<div class="box">🎉 সব পাঠ শেষ! এবার চূড়ান্ত পরীক্ষা দাও।</div>`}
  `;
},
learn:()=>`<div class="learn-hero"><h1>শেখার বিষয়</h1><p>${bn(keys.length)}টি বিষয় · ${bn(total())}টি পাঠ</p>${bar(Object.keys(S.lessons).length,total())}<p>${bn(Object.keys(S.lessons).length)}টি পাঠ শেষ</p></div><div class="topics">${keys.map(card).join("")}</div>`,
path(k){
  const p=PATHS[k];
  return `<button class="back" data-go="learn">‹ সব বিষয়</button><h1>${ICONS[k]} ${name(k)}</h1><p class="muted">${p.intro}</p>${bar(done(k),p.items.length)}<h2>পাঠ</h2>`+
  p.items.map((x,i)=>{const ok=S.lessons[k+":"+i];return `<button class="card row" data-go="lesson/${k}/${i}"><span class="dot ${ok?"ok":""}">${ok?"✓":bn(i+1)}</span><span class="grow"><h3>${x[0]}</h3></span><span class="muted">›</span></button>`}).join("")+
  `<button class="btn" data-act="exam" data-id="${k}">পরীক্ষা দাও (${bn(5)}টি প্রশ্ন)</button><button class="btn alt" data-act="practice" data-id="${k}">অনুশীলন করো</button>`;
},
lesson(k,i){
  i=+i;const x=PATHS[k].items[i], id=k+":"+i, ok=S.lessons[id], more=i+1<PATHS[k].items.length;
  return `<button class="back" data-go="path/${k}">‹ ${name(k)}</button><span class="tag">পাঠ ${bn(i+1)}/${bn(PATHS[k].items.length)}</span><h1>${x[0]}</h1>${myLevel()===1?scene(k,i):`<div class="pic t${keys.indexOf(k)+1}" aria-hidden="true">${x[5]}</div>`}
  <div class="card"><p><b>${x[1]}</b></p>${myLevel()>1?`<p>${x[3]}</p>`:""}<div class="box"><b>বাস্তব উদাহরণ</b><p>${x[2]}</p></div></div>
  <div class="box"><b>আজ করে দেখো</b><p>${x[4]}</p></div>${myLevel()===3?`<div class="box"><b>গভীরে ভাবো</b><p>${DEEP[k]}</p></div>`:""}
  <button class="btn ${ok?"done":""}" data-act="lesson" data-id="${id}">${ok?"✓ শেখা হয়েছে":"পড়েছি ও বুঝেছি"}</button>
  <button class="btn alt" data-go="${more?`lesson/${k}/${i+1}`:`path/${k}`}">${more?"পরের পাঠ ›":"পরীক্ষায় যাও ›"}</button>`;
},
exams(){
  const running=ex&&!ex.result;
  return `<h1>পরীক্ষা</h1><p class="muted">${age().name} স্তর · প্রতি প্রশ্নে ${bn(age().seconds)} সেকেন্ড। ${bn(PASS)}% পেলে উত্তীর্ণ। উত্তর দেখা যাবে শেষে।</p>
  ${running?`<button class="btn" data-go="exam">চলমান পরীক্ষায় ফিরে যাও</button>`:""}
  <label class="card" style="margin-top:12px"><b>তোমার নাম</b><input type="text" id="name" maxlength="40" value="${esc(S.name)}" placeholder="ফলাফলে দেখাবে"></label>
  <button class="card hero" data-act="exam" data-id="${FINAL}"><h3>🏆 চূড়ান্ত পরীক্ষা</h3><p>সব বিষয় থেকে ${bn(keys.length*3)}টি প্রশ্ন</p></button>`+
  keys.map(k=>{const m=mastery(k);return `<button class="card row" data-act="exam" data-id="${k}"><span class="dot ${m>=PASS?"ok":""}">${ICONS[k]}</span><span class="grow"><h3>${name(k)}</h3><span class="muted">${m===null?"এখনো পরীক্ষা দাওনি":"সেরা "+bn(m)+"%"}</span></span><span class="muted">›</span></button>`}).join("");
},
exam(){
  if(!ex) return views.exams();
  if(ex.result) return resultView();
  const q=ex.qs[ex.i], a=ex.ans[ex.i], last=ex.i===ex.qs.length-1, shown=ex.practice&&a!==undefined;
  return `<div class="row"><span class="grow tag" style="flex:0">প্রশ্ন ${bn(ex.i+1)}/${bn(ex.qs.length)}</span><span class="grow"></span><b id="clock">${ex.practice?"অনুশীলন":clock()}</b></div>${bar(ex.i+1,ex.qs.length)}<h2>${q.q}</h2>`+
  q.opts.map((o,i)=>`<button class="opt ${shown?(o===q.right?"right":o===a?"wrong":""):o===a?"sel":""}" aria-pressed="${o===a}" data-act="pick" data-id="${i}">${o}</button>`).join("")+
  `<button class="btn" data-act="next" ${a===undefined?"disabled":""}>${last?"ফল দেখো":"পরের প্রশ্ন"}</button>${ex.i&&!ex.practice?`<button class="btn alt" data-act="prev">আগের প্রশ্ন</button>`:""}<button class="back" data-act="quit">পরীক্ষা বাতিল</button>`;
},
challenge:()=>`<h1>৭ দিনের চ্যালেঞ্জ</h1><p class="muted">প্রতিদিন একটি করে। করা হলে চাপ দাও।</p>${bar(Object.keys(S.challenge).length,7)}<div style="margin-top:14px">${CHALLENGES.map((c,i)=>`<button class="card row" aria-pressed="${!!S.challenge[i]}" data-act="ch" data-id="${i}"><span class="dot ${S.challenge[i]?"ok":""}">${S.challenge[i]?"✓":bn(i+1)}</span><span class="grow">${c}</span></button>`).join("")}</div>`,
me(){
  return `<h1>আমার অগ্রগতি</h1><div class="stats" style="margin-top:14px"><div class="card"><b>${bn(streak())}</b>টানা দিন</div><div class="card"><b>${bn(Object.keys(S.lessons).length)}</b>পাঠ</div><div class="card"><b>${bn(S.exams.length)}</b>পরীক্ষা</div></div>
  ${!Object.keys(S.lessons).length&&!S.exams.some(e=>(e.level||1)===myLevel())?`<div class="card start"><div class="emoji" aria-hidden="true">🚀</div><h3>তোমার যাত্রা শুরু হোক</h3><p class="muted">প্রথম পাঠটি পড়লেই এখানে তোমার অগ্রগতি দেখা যাবে।</p><button class="btn" data-go="learn">প্রথম পাঠ পড়ো</button></div>`:`<h2>কতটুকু শিখেছি</h2>${chart3d("পড়া",keys.map(k=>[ICONS[k],pct(done(k),PATHS[k].items.length)]))}${chart3d("পরীক্ষার সেরা ফল",keys.map(k=>[ICONS[k],mastery(k)]))}
  <h2>পরীক্ষার ইতিহাস</h2>${S.exams.some(e=>(e.level||1)===myLevel())?S.exams.filter(e=>(e.level||1)===myLevel()).slice(0,10).map(e=>`<div class="card row"><span class="grow"><b>${name(e.kind)}</b><div class="muted">${bn(e.d)} · ${bn(e.score)}/${bn(e.total)}</div></span><span class="tag">${bn(pct(e.score,e.total))}%</span></div>`).join(""):`<p class="muted">এখনো কোনো পরীক্ষা দাওনি।</p>`}`}
  ${S.notes.length?`<h2>আগের ভাবনা</h2>`:""}
  ${S.notes.map((n,i)=>`<div class="card"><div class="muted">${bn(esc(n.d))}</div><p class="note">${esc(n.t)}</p><button class="back" data-act="delnote" data-id="${i}">মুছে ফেলো</button></div>`).join("")}
  ${native?`<h2>দৈনিক রিমাইন্ডার</h2><div class="card"><input type="time" id="time" value="${esc(S.reminder||"20:00")}" aria-label="রিমাইন্ডারের সময়"><button class="btn" data-act="remind">${S.reminder?"সময় হালনাগাদ করো":"চালু করো"}</button>${S.reminder?`<button class="btn alt" data-act="unremind">বন্ধ করো</button>`:""}<p class="muted" id="msg" role="status"></p></div>`:""}
  <p class="muted">⭐ স্কোর ${bn(score())}/${bn(100)} · পাঠ ৪০, পরীক্ষা ৩০, কার্টুন গল্প ২০, ভালো কাজ ও মিশন ১০</p>
  <h2>বয়স ও স্তর</h2><button class="btn alt" data-act="changelevel">${age().age} · ${age().name} (বদলাও)</button>
  <h2>শব্দ</h2>${soundButton()}
  
  ${accountCard()}
  <h2>গোপনীয়তা</h2><div class="card"><p class="muted">কোনো বিজ্ঞাপন বা ট্র্যাকিং নেই। তোমার ফল ও লেখা এই ডিভাইসেই থাকে।</p><button class="btn danger" data-act="reset">সব তথ্য মুছে ফেলো</button></div>`;
}
};
Object.assign(views,VIDEO_VIEWS,GROW_VIEWS,BRAIN_VIEWS,TOON_VIEWS);


const TABS=[["home",ICON_HOME,"হোম"],["learn",ICON_BOOK,"শেখো"],["exams",ICON_EXAM,"পরীক্ষা"],["videos",ICON_PLAY,"ভিডিও"],["me",ICON_GROW,"অগ্রগতি"]];
/* pages visited, so "back" returns to the previous page and never leaves the app */
const trail=[location.hash];
addEventListener("hashchange",()=>{const h=location.hash;if(trail[trail.length-2]===h)trail.pop();else trail.push(h)});
const goBack=()=>{if(trail.length>1)history.back();else location.hash="home"};
const route=()=>{const r=location.hash.slice(1).split("/");return Object.hasOwn(views,r[0])?r:["home"]};
function render(keep){
  $("#nav").hidden=needLogin();
  if(needLogin()){mountVideo(null);$("#view").innerHTML=authView();stopReading();if($("#listen"))$("#listen").hidden=true;return}
  if(ex&&!ex.result&&!ex.practice&&Date.now()>=ex.end&&route()[0]==="exam") return finish();
  if(location.hash==="#lang"||!langChosen()){$("#nav").hidden=true;mountVideo(null);stopReading();if($("#listen"))$("#listen").hidden=true;$("#view").innerHTML=languageView();return}
  if(!S.level){$("#nav").hidden=true;mountVideo(null);$("#view").innerHTML=levelView();afterRender();return}
  applyLevel();
  const [n,...args]=route(), y=scrollY, v=$("#view");
  try{v.innerHTML=views[n](...args)}catch(e){location.hash="home";return}
  $("#nav").hidden=n==="age";
  if(n!=="home"&&n!=="age"&&!v.querySelector(".back[data-go]")) v.insertAdjacentHTML("afterbegin",'<button class="back" data-act="goback">‹ পিছনে</button>');
  v.style.animation=keep?"none":"";
  const tab={puzzle:"home",brain:"home",story:"home",review:"home",memory:"home",focus:"home",care:"home",calm:"home",reflect:"home",video:"videos",challenge:"home",path:"learn",lesson:"learn",exam:"exams",work:"home",sheetA:"home",sheetB:"home",sheetC:"home",tracker:"home",guide:"home",parents:"home"}[n]||n;
  $("#nav").innerHTML=TABS.map(([k,i,l])=>`<button data-go="${k}" class="${k===tab?"on":""}" ${k===tab?'aria-current="page"':""}><span aria-hidden="true">${i}</span>${l}</button>`).join("");
  scrollTo(0,keep?y:0);
  mountVideo(n==="video"?args[0]:null);
  afterRender();
}
const msg=t=>{const m=$("#msg");if(m)m.textContent=t};
async function setReminder(time){
  const N=P.LocalNotifications; if(!N) return msg("রিমাইন্ডার শুধু ইনস্টল করা অ্যাপে কাজ করবে।");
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
async function share(){
  const r=ex.result, text=`${S.name||"আমি"}: ${name(r.kind)} - ${bn(r.score)}/${bn(r.total)} (${bn(pct(r.score,r.total))}%) · মানুষ হও প্রথমে`;
  try{ if(navigator.share) await navigator.share({text}); else {await navigator.clipboard.writeText(text);msg("ফল কপি হয়েছে ✓")} }catch(e){}
}
const startSafe=(k,practice)=>{if(ex&&!ex.result&&!ex.practice&&!confirm("চলমান পরীক্ষা বাতিল করে নতুনটি শুরু করবে?"))return;start(k,practice)};
views.age=()=>levelView();
const acts={
  language(l){
    try{localStorage.setItem("mhp-lang",l)}catch(e){}
    if(location.hash==="#lang") history.replaceState(null,"","#age"); else location.hash="age";
    if(l!==LANG) location.reload(); else render();
  },
  setlevel(n){
    const first=!S.level;
    if(!first&&S.level!==+n){if(ex&&!ex.result&&!ex.practice&&!confirm("চলমান পরীক্ষা বাতিল হবে। বদলাবে?"))return;ex=null;game=null;puzzle={i:0,pick:null}}
    S.level=+n;save();
    location.hash="home";if(first)render()},
  goback(){goBack()},
  changelevel(){location.hash="age"},
  ...AUTH_ACTS,
  ...GROW_ACTS,
  ...BRAIN_ACTS,...TOON_ACTS,
  lesson(id){if(S.lessons[id])delete S.lessons[id];else{S.lessons[id]=day();markToday()}save();render(true)},
  ch(i){if(S.challenge[i])delete S.challenge[i];else{S.challenge[i]=day();markToday()}save();render(true)},
  exam:k=>startSafe(k,false), practice:k=>startSafe(k,true), again:()=>start(ex.kind,ex.practice),
  pick(i){if(ex.practice&&ex.ans[ex.i]!==undefined)return;ex.ans[ex.i]=ex.qs[ex.i].opts[+i];render(true)},
  next(){if(ex.i===ex.qs.length-1)finish();else{ex.i++;render()}},
  prev(){ex.i--;render()},
  quit(){if(confirm("পরীক্ষা বাতিল করবে?")){ex=null;location.hash="exams"}},
  share,
  note(){const t=$("#note").value.trim();if(t){S.notes.unshift({d:day(),t});markToday();save();render(true)}},
  delnote(i){if(confirm("এই লেখাটি মুছবে?")){S.notes.splice(+i,1);save();render(true)}},
  remind:()=>setReminder($("#time").value), unremind:()=>setReminder(""),
  async reset(){if(!confirm("সব অগ্রগতি, ফল ও লেখা মুছে যাবে। নিশ্চিত?"))return;if(S.reminder)await setReminder("");S=blank();ex=null;save();render()}
};
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-go],[data-act]");if(!b)return;
  if(b.dataset.go) location.hash=b.dataset.go; else acts[b.dataset.act](b.dataset.id);
});
document.addEventListener("input",e=>{if(e.target.id==="name"){S.name=e.target.value.trim();save()}});
addEventListener("hashchange",()=>{hush();render()});
if(P.App) P.App.addListener("backButton",()=>{route()[0]==="home"?P.App.exitApp():history.back()});
load().then(()=>{render();ticker=setInterval(tick,1000)});
if(!native&&"serviceWorker" in navigator&&location.protocol.startsWith("http")) navigator.serviceWorker.register("service-worker.js").catch(()=>{});

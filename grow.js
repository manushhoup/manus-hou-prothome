"use strict";
/* daily practice: good-deed tree, today's three steps, calm-down tool, evening reflection */
const DEEDS=["সত্য বলেছি","কাউকে সাহায্য করেছি","ধন্যবাদ দিয়েছি","মন দিয়ে শুনেছি","রাগ সামলেছি","ভুল মেনে ক্ষমা চেয়েছি"];
const WORDS=["ভালো মানুষ হওয়া একদিনের কাজ নয়, প্রতিদিনের ছোট সিদ্ধান্ত।","কেউ না দেখলেও যা ঠিক, তা-ই করো।","নরম একটি কথা কারও পুরো দিন বদলে দিতে পারে।","আগে বোঝো, তারপর বলো।","ভুল হওয়া স্বাভাবিক; স্বীকার করা সাহসের।","যে তোমাকে কিছু দিতে পারে না, তার সঙ্গেও ভদ্র থেকো।","আজ কারও ভার একটু হালকা করো।"];
const STAGES=[[0,"বীজ"],[1,"অঙ্কুর"],[5,"চারা"],[15,"গাছ"],[35,"ফুলে ভরা গাছ"],[70,"ফলবান গাছ"]];
/* out of 100: lessons 40, best exam results 30, cartoon stories 20, good deeds and missions 10 */
const score=()=>{const best={};for(const e of S.exams)if((e.level||1)===myLevel()&&(e.kind===FINAL||PATHS[e.kind]))best[e.kind]=Math.max(best[e.kind]||0,e.score/e.total);
  const part=(n,all,max)=>Math.min(1,n/all)*max;
  return Math.floor(part(Object.keys(S.lessons).length,total(),40)+part(Object.values(best).reduce((a,b)=>a+b,0),keys.length+1,30)+part(TOONS.filter(t=>(S.toons||{})[t.id]).length,TOONS.length,20)+Math.min(10,deedCount()+(S.missions||0)))};
const deedCount=()=>Object.values(S.deeds||{}).reduce((a,d)=>a+d.length,0);
const stageOf=n=>STAGES.reduce((s,x,i)=>n>=x[0]?i:s,0);
function treeSvg(level){
  const leaf=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="6" fill="#4ade80" transform="rotate(${r} ${x} ${y})"/>`;
  const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`;
  const top=[112,88,70,46,40,40][level];
  return `<svg viewBox="0 0 160 140" role="img" aria-label="তোমার ভালো কাজের গাছ: ${STAGES[level][1]}">
  <ellipse cx="80" cy="124" rx="56" ry="9" fill="#7c4a24"/>
  ${level?`<path d="M80 122V${top}" stroke="#22a35a" stroke-width="${3+level}" stroke-linecap="round"/>`:`<ellipse cx="80" cy="116" rx="9" ry="7" fill="#c98a4b"/>`}
  ${level?leaf(68,top+2,30)+leaf(92,top+2,-30):""}
  ${level>1?leaf(66,100,20)+leaf(94,92,-20):""}
  ${level>2?leaf(58,76,35)+leaf(102,70,-35)+leaf(64,54,25)+leaf(98,50,-25)+leaf(80,38,90):""}
  ${level>3?dot(52,66,"#f472b6")+dot(108,60,"#f472b6")+dot(70,40,"#f472b6")+dot(94,36,"#f472b6"):""}
  ${level>4?dot(62,84,"#fbbf24")+dot(100,82,"#fbbf24")+dot(80,56,"#fbbf24"):""}
  <path d="M80 6c-4-7-15-3-11 5 2 4 11 11 11 11s9-7 11-11c4-8-7-12-11-5z" fill="#ef4444" opacity="${level>2?1:.25}"/></svg>`;
}
const ICON=d=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON_HOME=ICON('<path d="M3 11l9-8 9 8M5 10v10h14V10"/>');
const ICON_BOOK=ICON('<path d="M4 5a2 2 0 012-2h14v15H6a2 2 0 00-2 2zM4 20a2 2 0 002 1h14"/>');
const ICON_EXAM=ICON('<path d="M9 4h6v3H9zM9 5H5v16h14V5h-4M8 14l3 3 5-6"/>');
const ICON_PLAY=ICON('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>');
const ICON_GROW=ICON('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>');

const step=(ok,title,sub,go)=>`<button class="card row step" data-go="${go}"><span class="dot ${ok?"ok":""}">${ok?"✓":""}</span><span class="grow"><h3>${title}</h3><span class="muted">${sub}</span></span><span class="muted">›</span></button>`;
const tile=(go,icon,title)=>`<button class="card" data-go="${go}"><div class="emoji">${icon}</div><h3>${title}</h3></button>`;

const GROW_VIEWS={
home(){
  const today=day();
  const n=deedCount(), lv=stageOf(n), next=STAGES[lv+1], mine=(S.deeds||{})[today]||[];
  const topic=keys.find(k=>done(k)<PATHS[k].items.length);
  const li=topic?PATHS[topic].items.findIndex((_,i)=>!S.lessons[topic+":"+i]):-1;
  const read=Object.values(S.lessons).includes(today), thought=!!(S.reflect||{})[today];
  const steps=[read,mine.length>0,thought].filter(Boolean).length;
  return `<div class="homebar"><button class="back" data-go="age">‹ পিছনে</button>${logoutButton()}</div>
  <h1 class="brand">মানুষ হও প্রথমে</h1>
  <div class="who"><div class="me-name"><h1>${esc(S.name||(user&&user.email.split("@")[0])||"বন্ধু")}</h1><span class="muted">বয়স ${age().age}</span></div>
  <button class="score" data-go="me" aria-label="তোমার স্কোর ${bn(score())} / ${bn(100)}"><b>${bn(score())}<small>/${bn(100)}</small></b><span>⭐ স্কোর</span></button><img src="logo.png" alt="লোগো"></div>
  <section class="hero garden">${treeSvg(lv)}<div><div class="big">${STAGES[lv][1]}</div><p>${bn(n)}টি ভালো কাজ · 🔥 ${bn(streak())} দিন</p>${next?bar(n-STAGES[lv][0],next[0]-STAGES[lv][0])+`<p>আর ${bn(next[0]-n)}টি ভালো কাজে: ${next[1]}</p>`:`<p>তোমার গাছ এখন ফল দিচ্ছে 🌳</p>`}</div></section>
  <div class="squares"><button class="square f1" data-go="toons"><span>🎬</span><b>কার্টুন গল্প</b><small>কার সাথে কেমন ব্যবহার করবে</small><em>▶ দেখো</em></button>
  <button class="square f2" data-go="wheel"><span>🎡</span><b>মিশন চাকা</b><small>ঘোরাও, করো, পয়েন্ট জেতো</small><em>ঘোরাও ›</em></button></div>
  <h2>আজকের ৩টি ধাপ <span class="tag">${bn(steps)}/${bn(3)}</span></h2>
  ${step(read,"একটি পাঠ পড়ো",topic?PATHS[topic].items[li][0].split(" · ")[1]:"সব পাঠ শেষ, যেকোনোটি আবার পড়ো",topic?`lesson/${topic}/${li}`:"learn")}
  <div class="card"><div class="row"><span class="dot ${mine.length?"ok":""}">${mine.length?"✓":""}</span><span class="grow"><h3>আজ কোন ভালো কাজটি করলে?</h3><span class="muted">যা সত্যিই করেছ, শুধু তাতে চাপ দাও</span></span></div>
  <div class="deeds">${DEEDS.map((d,i)=>`<button class="deed ${mine.includes(i)?"on":""}" aria-pressed="${mine.includes(i)}" data-act="deed" data-id="${i}">${d}</button>`).join("")}</div></div>
  ${step(thought,"দিন শেষে একটু ভাবো","৩টি ছোট প্রশ্ন","reflect")}
  <h2>আরও</h2><div class="grid">${tile("learn","📚","পড়ো")}${tile("videos","▶️","ভিডিও")}${tile("brain","🧠","খেলো ও ভাবো")}${tile("calm","🌬️","একটু থামো")}</div>
`;
},
calm:()=>`<button class="back" data-go="home">‹ হোম</button><div class="calm"><h1>একটু থামো 🌿</h1><p class="muted">এক মিনিট শুধু নিজের জন্য।</p>
<div class="orb" aria-hidden="true"><i></i><i></i><i></i><span class="in">শ্বাস নাও</span><span class="out">ধীরে ছাড়ো</span></div><p class="muted">আরাম না লাগলে স্বাভাবিকভাবে শ্বাস নাও।</p></div>
<h2>এখন কেমন লাগছে?</h2><div class="moods">${MOODS.map((m,i)=>`<button data-act="mood" data-id="${i}"><span>${m[0]}</span>${m[1]}</button>`).join("")}</div><p class="card moodtip" id="moodtip" role="status" hidden></p>
<h2>রাগ বা দুশ্চিন্তায় ৪টি ধাপ</h2><div class="steps4">${[["✋","থামো","এখনই উত্তর দিতে হবে না।"],["🔍","বোঝো","আমি কী অনুভব করছি? অন্যজন হয়তো কী অনুভব করছে?"],["🤝","সম্মান দাও","এমনভাবে বলো, যেভাবে তুমি শুনতে চাইতে।"],["✅","কাজ করো","যে কাজটির জন্য পরে আফসোস হবে না, সেটি করো।"]].map((x,i)=>`<div class="s${i+1}"><span>${x[0]}</span><b>${bn(i+1)}. ${x[1]}</b><p>${x[2]}</p></div>`).join("")}</div>
<h2>মন ফেরাও: ৫-৪-৩-২-১</h2><div class="card"><p>👀 ৫টি জিনিস দেখো<br>✋ ৪টি জিনিস ছুঁয়ে দেখো<br>👂 ৩টি শব্দ শোনো<br>👃 ২টি গন্ধ খেয়াল করো<br>💛 নিজের ১টি ভালো গুণ মনে করো</p></div>
<div class="box">কষ্ট বা ভয় বেশি হলে একা থেকো না। পরিবার, শিক্ষক বা বিশ্বস্ত বড় কাউকে জানাও।</div>`,
reflect(){
  const r=(S.reflect||{})[day()]||{};
  const q=(k,label)=>`<label><p><b>${label}</b></p><textarea id="r-${k}" maxlength="500">${esc(r[k]||"")}</textarea></label>`;
  return `<button class="back" data-go="home">‹ হোম</button><h1>আজকের আত্ম-জিজ্ঞাসা</h1><p class="muted">এটি পরীক্ষা নয়। শুধু নিজের সঙ্গে সৎ থাকা।</p><div class="card">${q("good","আজ কোন কাজটি করে ভালো লাগল?")}${q("hurt","আমার কথায় বা কাজে কেউ কি কষ্ট পেয়েছে?")}${q("next","কাল কোন একটি জিনিস আরও ভালো করব?")}<button class="btn" data-act="reflect">সংরক্ষণ করো</button><p class="muted" id="msg" role="status"></p></div>`;
}};
const MOODS=[["😠","রাগ"],["😢","মন খারাপ"],["😟","চিন্তা"],["😊","ভালো"]];
const MOOD_TIPS=["রাগ হওয়া স্বাভাবিক। একটু সরে যাও, ১০ পর্যন্ত গোনো, পানি খাও। তারপর শান্ত হয়ে বলো।","মন খারাপ হলে প্রিয় কাউকে বলো। একটু হাঁটো, ছবি আঁকো বা লেখো।","যে চিন্তাটি হচ্ছে লিখে ফেলো। কোনটি তোমার হাতে আছে, আগে সেটি করো।","দারুণ! এই ভালো লাগা ছড়িয়ে দাও: কাউকে একটি সুন্দর কথা বলো।"];
const GROW_ACTS={
  mood(i){const t=$("#moodtip");t.hidden=false;t.textContent=MOOD_TIPS[i];document.querySelectorAll(".moods button").forEach((b,n)=>b.classList.toggle("on",n===+i))},
  deed(i){
    const all=S.deeds||(S.deeds={}), d=day(), list=all[d]||(all[d]=[]), at=list.indexOf(+i);
    if(at<0){list.push(+i);markToday()}else list.splice(at,1);
    save();render(true);
  },
  reflect(){
    const r={good:$("#r-good").value.trim(),hurt:$("#r-hurt").value.trim(),next:$("#r-next").value.trim()};
    if(!r.good&&!r.hurt&&!r.next){$("#msg").textContent="অন্তত একটি প্রশ্নের উত্তর লেখো।";return}
    (S.reflect||(S.reflect={}))[day()]=r;markToday();save();$("#msg").textContent="সংরক্ষণ হয়েছে ✓ কাল আবার দেখা হবে।";
  }
};

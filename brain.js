"use strict";
/* thinking and learning activities: dilemma stories, spaced recall, memory and attention games, brain care */
const STORIES=[
["কুড়িয়ে পাওয়া টাকা","স্কুলের বারান্দায় তুমি ৫০০ টাকা পেলে। আশেপাশে কেউ নেই।",[["শিক্ষকের কাছে জমা দেবে","যার টাকা, সে ফেরত পাওয়ার সুযোগ পাবে। হয়তো সেটা কারও বেতনের টাকা।"],["বন্ধুদের নিয়ে খেয়ে ফেলবে","কিছুক্ষণ মজা হবে, কিন্তু একজন হয়তো বাড়িতে বকা খাবে।"],["রেখে দিয়ে কেউ চাইলে দেবে","উদ্দেশ্য খারাপ না হলেও মালিক জানবে না কার কাছে চাইতে হবে।"]]],
["নতুন সহপাঠী","একজন নতুন ছাত্রের উচ্চারণ নিয়ে কয়েকজন হাসছে। তাদের মধ্যে তোমার বন্ধুও আছে।",[["তার পাশে গিয়ে কথা বলবে","একজন পাশে দাঁড়ালেই সে আর একা বোধ করে না।"],["চুপ করে থাকবে","ঝামেলা এড়ালে, কিন্তু সে ভাবতে পারে সবাই হাসির দলে।"],["শিক্ষক বা বড় কাউকে জানাবে","বারবার হলে বড়দের সাহায্য নেওয়া দায়িত্বশীল কাজ, নালিশ নয়।"]]],
["গ্রুপের স্ক্রিনশট","কেউ তোমাদের এক বন্ধুর ব্যক্তিগত মেসেজের স্ক্রিনশট গ্রুপে দিল।",[["ফরওয়ার্ড করবে না, মুছতে বলবে","ছড়ানো থামাতে একজনই যথেষ্ট হতে পারে।"],["শুধু একজন কাছের বন্ধুকে পাঠাবে","‘শুধু একজন’ থেকেই অনেকের কাছে পৌঁছায়।"],["বন্ধুটিকে জানাবে ও পাশে থাকবে","সে ব্যবস্থা নিতে পারবে, আর জানবে কেউ তার পক্ষে আছে।"]]],
["ভাঙা কথা","ছোট বোনকে বিকেলে খেলবে বলেছিলে। এখন বন্ধুরা ডাকছে।",[["বোনকে বুঝিয়ে অন্য সময় ঠিক করবে","কথা বদলাতে হলে জানানো ও নতুন সময় দেওয়া ভরসা ধরে রাখে।"],["কিছু না বলে চলে যাবে","সে ভাবতে পারে তোমার কাছে তার দাম নেই।"],["কথা রাখবে, বন্ধুদের পরে দেখবে","ছোটদের কাছে দেওয়া কথাও কথা।"]]],
["পরীক্ষার হলে","প্রিয় বন্ধু ইশারায় উত্তর চাইছে। না দিলে সে রাগ করবে।",[["উত্তর দেবে না, পরে পড়ায় সাহায্য করবে","সততাও রইল, বন্ধুর পাশেও থাকলে।"],["একটা উত্তর দিয়ে দেবে","আজ বাঁচল, কিন্তু সে শিখল না, আর দুজনেই ঝুঁকিতে।"],["মুখ ঘুরিয়ে নেবে, কিছু বলবে না","নকল হলো না, তবে পরে কারণটা বুঝিয়ে বললে ভালো।"]]]];
/* [question, right, wrong, wrong, why] */
const PUZZLES=[
["২, ৪, ৮, ১৬, এরপর কত?","৩২","২৪","১৮","প্রতিবার দ্বিগুণ হচ্ছে।"],
["১, ১, ২, ৩, ৫, ৮, এরপর কত?","১৩","১১","১৬","আগের দুটি সংখ্যা যোগ করলে পরেরটি পাওয়া যায়।"],
["মিতার মায়ের তিন মেয়ে। বড়টি চাঁপা, মেজোটি জবা। ছোটটির নাম কী?","মিতা","বেলি","শিউলি","প্রশ্নেই আছে: মা-টি মিতার, তাই মিতাও তাঁর মেয়ে।"],
["রহিম করিমের চেয়ে লম্বা, করিম সুমনের চেয়ে লম্বা। সবচেয়ে খাটো কে?","সুমন","করিম","রহিম","রহিম > করিম > সুমন।"],
["সব গোলাপ ফুল। কিছু ফুল দ্রুত ঝরে। তাহলে কিছু গোলাপ দ্রুত ঝরে, এটা কি নিশ্চিত?","না, নিশ্চিত নয়","হ্যাঁ, নিশ্চিত","কোনো গোলাপই ঝরে না","যে ফুলগুলো দ্রুত ঝরে, সেগুলো সব অন্য ফুলও হতে পারে।"],
["একটি খাতা ও কলম মিলে ১১০ টাকা। খাতার দাম কলমের চেয়ে ১০০ টাকা বেশি। কলমের দাম কত?","৫ টাকা","১০ টাকা","১৫ টাকা","কলম ৫ হলে খাতা ১০৫, মোট ১১০। তাড়াহুড়া করলে ১০ মনে হয়।"],
["৩টি বিড়াল ৩ মিনিটে ৩টি ইঁদুর ধরে। একই গতিতে ১০০টি বিড়াল ১০০টি ইঁদুর ধরবে কত মিনিটে?","৩ মিনিটে","১০০ মিনিটে","১ মিনিটে","প্রতিটি বিড়ালের একটি ইঁদুর ধরতে ৩ মিনিট লাগে।"],
["আজ বৃহস্পতিবার হলে ১০ দিন পর কী বার?","রবিবার","শনিবার","সোমবার","৭ দিন পর আবার বৃহস্পতিবার, আরও ৩ দিন পর রবিবার।"]];
PUZZLES.push(
["৩, ৬, ১১, ১৮, ২৭, এরপর কত?","৩৮","৩৬","৪০","পার্থক্য ৩, ৫, ৭, ৯, তাই পরেরটি ১১।"],
["তিনটি বাক্সে আছে আপেল, কমলা আর মেশানো ফল। তিনটির লেবেলই ভুল। একটি ফল তুলে সব ঠিক করতে কোন বাক্স থেকে তুলবে?","‘মেশানো’ লেখা বাক্স","‘আপেল’ লেখা বাক্স","‘কমলা’ লেখা বাক্স","লেবেল ভুল, তাই ‘মেশানো’ বাক্সে শুধু এক ধরনের ফল আছে। সেটি জানলে বাকি দুটিও মেলে।"],
["পুকুরে শাপলা প্রতিদিন দ্বিগুণ হয়। ৪৮ দিনে পুকুর ভরে গেলে অর্ধেক ভরেছিল কোন দিনে?","৪৭তম দিনে","২৪তম দিনে","৩৬তম দিনে","শেষ দিনে দ্বিগুণ হয়ে ভরে, তাই আগের দিন অর্ধেক।"],
["৪ জনের প্রত্যেকে প্রত্যেকের সঙ্গে একবার করে হাত মেলালে মোট কতবার?","৬ বার","৮ বার","১২ বার","৩ + ২ + ১ = ৬।"]);
const SETS={1:[0,2,3,7],2:[1,4,5,6],3:[8,9,10,11]};
const mySet=()=>SETS[myLevel()];
const nowPuzzle=()=>PUZZLES[mySet()[puzzle.i%4]];
let puzzle={i:0,pick:null};
const GAPS=[0,1,3,7,14];
const cards=()=>{const all=keys.flatMap(k=>PATHS[k].items.map((x,i)=>[k+":"+i,x]));const read=all.filter(c=>S.lessons[c[0]]);return read.length?read:all.slice(0,8)};
const dueCards=()=>cards().filter(c=>{const b=(S.box||{})[c[0]];return !b||b.due<=day()});
let revealed=false, game=null, gameTimer=null;
const home_=`<button class="back" data-go="brain">‹ মস্তিষ্কের চর্চা</button>`;
const item=(go,icon,title,sub)=>`<button class="card row" data-go="${go}"><span class="dot">${icon}</span><span class="grow"><h3>${title}</h3><span class="muted">${sub}</span></span><span class="muted">›</span></button>`;
const COLORS=[["লাল","#f87171"],["নীল","#60a5fa"],["সবুজ","#4ade80"],["হলুদ","#facc15"]];
const rnd=n=>Math.random()*n|0;
const stroop=()=>{const word=rnd(4);return{word,ink:(word+1+rnd(3))%4}};

const BRAIN_VIEWS={
brain:()=>`<button class="back" data-go="home">‹ হোম</button><h1>মস্তিষ্কের চর্চা</h1><p class="muted">ভাবো, মনে করো, মনোযোগ দাও।</p>
${item("story","📖","গল্প ও সিদ্ধান্ত","তুমি হলে কী করতে?")}${item("puzzle","💡","যুক্তির ধাঁধা",`${bn(mySet().filter(i=>(S.solved||{})[i]).length)}/${bn(4)} সমাধান`)}${item("review","🔁","মনে করে দেখো",`আজ ${bn(dueCards().length)}টি কার্ড`)}${item("memory","🧩","স্মৃতির খেলা",`সেরা: ${bn(S.memBest||0)} ধাপ`)}${item("focus","🎨","মনোযোগের খেলা",`সেরা: ${bn(S.focusBest||0)}`)}${item("care","😴","মস্তিষ্কের যত্ন","ঘুম, খেলাধুলা, পড়ার কৌশল")}
<div class="box muted">খেলাগুলো মজার অনুশীলন। এতে ওই খেলায় দক্ষতা বাড়ে, কিন্তু বুদ্ধি বাড়ে বলে ভালো প্রমাণ নেই।</div>`,
story(i){
  if(i===undefined) return home_+`<h1>গল্প ও সিদ্ধান্ত</h1>`+STORY_SETS[myLevel()].map((n,x)=>item(`story/${n}`,bn(x+1),STORIES[n][0],"ভেবে বেছে নাও")).join("");
  if(!STORY_SETS[myLevel()].includes(+i)) throw 0;
  const s=STORIES[i], pick=(S.story||{})[i];
  return `<button class="back" data-go="story">‹ সব গল্প</button><h1>${s[0]}</h1><div class="card"><p>${s[1]}</p></div><h2>তুমি কী করবে?</h2>${s[2].map((c,n)=>`<button class="opt ${pick===n?"sel":""}" data-act="choose" data-id="${i}:${n}">${c[0]}</button>`).join("")}
  ${pick===undefined?"":`<div class="box" role="status"><b>এর ফল কী হতে পারে?</b><p>${s[2][pick][1]}</p><p class="muted">অন্য পথগুলোও চেপে দেখো। কার কেমন লাগবে, ভাবো।</p></div>`}`;
}, 
puzzle(){
  const p=nowPuzzle(), opts=[p[1],p[2],p[3]].sort((a,b)=>a.localeCompare(b,"bn"));
  return home_+`<h1>যুক্তির ধাঁধা</h1><p class="muted">ধাঁধা ${bn(puzzle.i+1)}/${bn(4)} · তাড়াহুড়া নেই।</p><div class="card"><h2>${p[0]}</h2></div>`+
  opts.map((o,n)=>`<button class="opt ${puzzle.pick===null?"":o===p[1]&&puzzle.pick===p[1]?"right":o===puzzle.pick?"wrong":""}" data-act="solve" data-id="${n}">${o}</button>`).join("")+
  (puzzle.pick===null?"":`<div class="box" role="status"><b>${puzzle.pick===p[1]?"✓ ঠিক হয়েছে":"আরেকবার ভাবো"}</b>${puzzle.pick===p[1]?`<p>${p[4]}</p>`:""}</div>`)+
  `<button class="btn alt" data-act="nextpuzzle">পরের ধাঁধা ›</button>`;
},
review(){
  const due=dueCards(), c=due[0];
  if(!c) return home_+`<h1>মনে করে দেখো</h1><div class="box">🎉 আজকের সব কার্ড শেষ। কাল আবার এসো।</div>`;
  return home_+`<h1>মনে করে দেখো</h1><p class="muted">বাকি ${bn(due.length)}টি। আগে নিজে মনে করো, তারপর উত্তর দেখো।</p><div class="card flash"><h2>${c[1][0].split(" · ")[1]}</h2><p>কথাটির মানে কী? একটি উদাহরণ বলো।</p>${revealed?`<div class="box"><p><b>${c[1][1]}</b></p><p>${c[1][2]}</p></div>`:""}</div>`+
  (revealed?`<button class="btn" data-act="recall" data-id="1">মনে ছিল</button><button class="btn alt" data-act="recall" data-id="0">ভুলে গিয়েছিলাম</button>`:`<button class="btn" data-act="reveal">উত্তর দেখো</button>`);
},
memory:()=>home_+`<h1>স্মৃতির খেলা</h1><p class="muted">ঘরগুলো যে ক্রমে জ্বলে, সেই ক্রমে চাপো।</p><p id="msg" role="status">শুরু করতে চাপ দাও।</p><div class="pads">${COLORS.map((c,i)=>`<button class="pad" style="--p:${c[1]}" data-act="pad" data-id="${i}" aria-label="${c[0]}">${c[0]}</button>`).join("")}</div><button class="btn" data-act="memstart">শুরু করো</button>`,
focus(){
  const g=game&&game.type==="focus"?game:null;
  if(!g||g.n>=age().stroop) return home_+`<h1>মনোযোগের খেলা</h1><p class="muted">শব্দটি পড়ো না, যে রঙে লেখা সেই রঙ বেছে নাও। ${bn(age().stroop)}টি প্রশ্ন।</p>${g?`<div class="hero"><div class="big">${bn(g.score)}/${bn(age().stroop)}</div></div>`:""}<button class="btn" data-act="focusstart">শুরু করো</button>`;
  return home_+`<p class="muted">${bn(g.n+1)}/${bn(age().stroop)} · সঠিক ${bn(g.score)}</p><div class="stroop" style="color:${COLORS[g.ink][1]}">${COLORS[g.word][0]}</div><div class="grid">${COLORS.map((c,i)=>`<button class="opt" data-act="colour" data-id="${i}">${c[0]}</button>`).join("")}</div>`;
},
care:()=>home_+`<h1>মস্তিষ্কের যত্ন</h1>`+[["😴 ঘুম","৫–১৩ বছর: রাতে ৯–১১ ঘণ্টা। ১৪–১৭ বছর: ৮–১০ ঘণ্টা।"],["🏃 চলাফেরা","প্রতিদিন অন্তত ৬০ মিনিট খেলা, হাঁটা বা ব্যায়াম, যাতে হৃৎস্পন্দন বাড়ে।"],["🔁 পড়ার কৌশল","শুধু বারবার না পড়ে বই বন্ধ করে মনে করার চেষ্টা করো, কয়েক দিন পর আবার।"],["📖 গল্প ও আলাপ","গল্প পড়ে জিজ্ঞেস করো, চরিত্রটি কেমন বোধ করছে। পরিবারের সঙ্গে আলোচনা করো।"],["📵 বিরতি","ঘুমের আগে ফোন সরিয়ে রাখো। পড়ার ফাঁকে ছোট বিরতি নাও।"]].map(([t,d])=>`<div class="card"><h3>${t}</h3><p>${d}</p></div>`).join("")
};
/* memory game */
function flash(i){const b=document.querySelector(`.pad[data-id="${i}"]`);if(!b)return;b.classList.add("lit");setTimeout(()=>b.classList.remove("lit"),350)}
const say=t=>{const m=$("#msg");if(m)m.textContent=t};
function playRound(){
  const g=game;g.seq.push(rnd(4));g.pos=0;g.busy=true;say(`ধাপ ${bn(g.seq.length)}: দেখো…`);
  let n=0;clearInterval(gameTimer);
  gameTimer=setInterval(()=>{
    if(game!==g||route()[0]!=="memory"){clearInterval(gameTimer);return}
    if(n<g.seq.length) flash(g.seq[n++]);else{clearInterval(gameTimer);g.busy=false;say("এবার তোমার পালা।")}
  },age().speed);
}
const BRAIN_ACTS={
  choose(id){const[i,n]=id.split(":").map(Number);(S.story||(S.story={}))[i]=n;markToday();save();render(true)},
  solve(n){
    const p=nowPuzzle();puzzle.pick=[p[1],p[2],p[3]].sort((a,b)=>a.localeCompare(b,"bn"))[+n];
    if(puzzle.pick===p[1]){(S.solved||(S.solved={}))[mySet()[puzzle.i]]=1;markToday();save()}
    render(true);
  },
  nextpuzzle(){puzzle={i:(puzzle.i+1)%4,pick:null};render()},
  reveal(){revealed=true;render(true)},
  recall(ok){
    const c=dueCards()[0];if(!c)return;
    const box=S.box||(S.box={}), level=+ok?Math.min((box[c[0]]?box[c[0]].b:0)+1,GAPS.length-1):0;
    /* a forgotten card comes back tomorrow */
    box[c[0]]={b:level,due:shift(Math.max(1,GAPS[level]))};revealed=false;markToday();save();render(true);
  },
  memstart(){game={type:"memory",seq:[],pos:0,busy:true};playRound()},
  pad(i){
    const g=game;if(!g||g.type!=="memory"||g.busy||g.over)return;
    flash(+i);
    if(g.seq[g.pos]!==+i){g.over=true;return say(`শেষ! তুমি ${bn(g.seq.length-1)} ধাপ মনে রেখেছ।`)}
    if(++g.pos===g.seq.length){S.memBest=Math.max(S.memBest||0,g.seq.length);save();g.busy=true;say("ঠিক হয়েছে ✓");setTimeout(()=>{if(game===g&&route()[0]==="memory")playRound()},800)}
  },
  focusstart(){game={type:"focus",n:0,score:0,...stroop()};render(true)},
  colour(i){
    const g=game;if(!g||g.type!=="focus")return;
    if(+i===g.ink)g.score++;g.n++;Object.assign(g,stroop());
    if(g.n>=age().stroop){S.focusBest=Math.max(S.focusBest||0,g.score);markToday();save()}
    render(true);
  }
};

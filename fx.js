"use strict";
/* lesson pictures, 3D bar charts and gentle sound effects (all drawn/synthesised, no files) */

/* ---------- pictures: [sky, left mood, right mood, prop, caption] per lesson ---------- */
const SCENES={
values:[["a","sad","happy","🏺","ভেঙে গেলে সত্যি বলি"],["b","happy","happy","🤝","ভিন্ন মতেও সম্মান"],["c","happy","happy","📚","নিজের জায়গা নিজে গোছাই"],["d","happy","love","🌷","ধন্যবাদ জানাই"]],
manners:[["b","happy","happy","✏️","দয়া করে চাই"],["a","calm","happy","👂","মন দিয়ে শুনি"],["c","calm","happy","🚏","নিজের পালার অপেক্ষা"],["d","happy","happy","🍽️","গুছিয়ে খাই"]],
empathy:[["a","calm","sad","❓","তুমি কি ঠিক আছ?"],["b","calm","sad","👂","শেষ পর্যন্ত শুনি"],["d","love","happy","🥪","একা কাউকে ডাকি"],["c","calm","calm","👓","অন্যের চোখে দেখি"]],
emotions:[["c","angry","calm","💭","অনুভূতির নাম দিই"],["a","calm","calm","✋","থামি, শ্বাস নিই"],["d","angry","calm","🌬️","রাগ হলে বিরতি"],["b","sad","calm","💬","শান্তভাবে বলি"]],
growth:[["a","happy","happy","⏰","সময়মতো শুরু"],["b","happy","love","🙋","প্রশ্ন করতে ভয় নেই"],["c","calm","happy","📝","তিনটি কাজ লিখি"],["d","happy","happy","🌱","আমি শিখছি"]],
social:[["b","happy","love","🏆","বন্ধুর সাফল্যে খুশি"],["c","calm","calm","🛑","সীমা মেনে চলি"],["a","calm","calm","🕊️","কথা বলে মিটমাট"],["d","happy","happy","🧩","একসাথে কাজ"]],
digital:[["c","calm","happy","📱","পোস্টের আগে ভাবি"],["a","happy","happy","🔒","অনুমতি ছাড়া নয়"],["b","calm","calm","🔍","আগে যাচাই"],["d","sad","love","🛡️","আক্রান্তের পাশে থাকি"]]};
const SKIES={a:["#bae6fd","#e0f2fe"],b:["#fde68a","#fef9c3"],c:["#ddd6fe","#ede9fe"],d:["#fbcfe8","#fce7f3"]};
function kid(x,shirt,mood,flip){
  const mouth={happy:'<path d="M-9 8q9 10 18 0"/>',love:'<path d="M-10 7q10 13 20 0z" fill="#7f1d1d"/>',sad:'<path d="M-8 14q8-8 16 0"/>',calm:'<path d="M-7 11h14"/>',angry:'<path d="M-8 13q8-6 16 0"/>'}[mood];
  const brow=mood==="angry"?'<path d="M-14-10l9 4M14-10l-9 4"/>':mood==="sad"?'<path d="M-14-7l9-4M14-7l-9-4"/>':"";
  return `<g transform="translate(${x} 74)"><path d="M-30 74q0-44 30-44t30 44z" fill="${shirt}"/><path d="M${flip?-20:20} 44l${flip?-20:20} -12" stroke="#e8b48c" stroke-width="9" stroke-linecap="round"/>
  <circle r="28" fill="#f2c29b"/><path d="M-28-4q2-32 28-27t28 27q-14-6-24-18-12 16-32 18z" fill="#3b2417"/>
  <g stroke="#3b2417" stroke-width="2.5" fill="none" stroke-linecap="round">${mouth}${brow}</g><circle cx="-9" r="3.2" fill="#3b2417"/><circle cx="9" r="3.2" fill="#3b2417"/>
  <circle cx="-17" cy="8" r="4" fill="#fb7185" opacity=".45"/><circle cx="17" cy="8" r="4" fill="#fb7185" opacity=".45"/></g>`;
}
function scene(k,i){
  const s=(SCENES[k]||[])[i]; if(!s) return "";
  const [c1,c2]=SKIES[s[0]];
  return `<figure class="scene"><svg viewBox="0 0 320 170" role="img" aria-label="${s[4]}"><rect width="320" height="170" fill="${c1}"/><circle cx="276" cy="30" r="17" fill="#fbbf24"/>
  <ellipse cx="60" cy="34" rx="30" ry="11" fill="#fff" opacity=".8"/><path d="M0 132q80-22 160-4t160-6v48H0z" fill="#86efac"/>
  ${kid(72,"#2563eb",s[1])}${kid(248,"#f43f5e",s[2],true)}<circle cx="160" cy="78" r="36" fill="${c2}" stroke="#fff" stroke-width="4"/><text x="160" y="92" font-size="40" text-anchor="middle">${s[3]}</text></svg><figcaption>${s[4]}</figcaption></figure>`;
}

/* ---------- 3D bar chart: rows = [label, percent or null] ---------- */
function chart3d(title,rows){
  const HUES=["#38bdf8","#22d3ee","#34d399","#fbbf24","#a78bfa","#fb7185","#60a5fa"];
  const w=Math.max(rows.length,4)*48+24;
  const bars=rows.map(([label,v,colour],n)=>{
    const x=18+n*48+(w-24-rows.length*48)/2, h=Math.max(3,(v||0)*1.2), y=150-h, c=colour||HUES[n%7];
    return `<g class="bar3d" style="animation-delay:${n*70}ms"><path d="M${x} ${y}h24v${h}h-24z" fill="${c}"/><path d="M${x+24} ${y}l10-7v${h}l-10 7z" fill="${c}" style="filter:brightness(.6)"/><path d="M${x} ${y}l10-7h24l-10 7z" fill="${c}" style="filter:brightness(1.35)"/></g>
    <text x="${x+17}" y="${y-12}" class="v">${v===null?"–":bn(v)+"%"}</text><text x="${x+14}" y="170" class="l">${label}</text>`;
  }).join("");
  return `<div class="card chart"><h3>${title}</h3><svg viewBox="0 0 ${w} 178" style="max-width:${w*1.6}px" role="img" aria-label="${title}: ${rows.map(r=>r[0]+" "+(r[1]===null?"বাকি":bn(r[1])+"%")).join(", ")}"><path d="M8 150h${w-24}l10-7H18z" fill="#ffffff14"/>${bars}</svg></div>`;
}

/* ---------- sounds ---------- */
let soundOn=true, audio=null;
try{soundOn=localStorage.getItem("mhp-sound")!=="off"}catch(e){}
function tones(notes,type="sine",gap=.09,length=.16){
  if(!soundOn) return;
  try{
    audio=audio||new (window.AudioContext||window.webkitAudioContext)();
    if(audio.state==="suspended") audio.resume();
    notes.forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*gap;
      o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+length);
      o.connect(g).connect(audio.destination);o.start(t);o.stop(t+length+.02)});
  }catch(e){}
}
const SFX={tap:()=>tones([520],"sine",0,.07),good:()=>tones([660,880,1175]),oops:()=>tones([330,262],"triangle",.14,.22),cheer:()=>tones([523,659,784,1047,784,1047],"triangle",.11,.24)};
const soundButton=()=>`<button class="btn alt" data-sound aria-pressed="${soundOn}">${soundOn?"🔊 শব্দ চালু":"🔇 শব্দ বন্ধ"}</button>`;

/* registered before app.js, so this sees the state from before the action */
document.addEventListener("click",e=>{
  const b=e.target.closest("button"); if(!b||b.disabled) return;
  if(b.hasAttribute("data-sound")){
    soundOn=!soundOn;try{localStorage.setItem("mhp-sound",soundOn?"on":"off")}catch(x){}
    b.textContent=soundOn?"🔊 শব্দ চালু":"🔇 শব্দ বন্ধ";b.setAttribute("aria-pressed",soundOn);if(soundOn)SFX.good();return;
  }
  const a=b.dataset.act, id=b.dataset.id;
  if(!a){if(b.dataset.go)SFX.tap();return}
  const before={score:game&&game.score,done:ex&&!!ex.result,answered:ex&&!ex.result&&ex.ans[ex.i]!==undefined};
  if(a==="pad") return tones([[392,494,587,698][+id]],"triangle",0,.25);
  setTimeout(()=>{
    if(a==="deed") (b.classList.contains("on")?SFX.tap:SFX.good)();
    else if(a==="lesson"||a==="ch") (b.classList.contains("on")||b.classList.contains("done")||b.getAttribute("aria-pressed")==="true"?SFX.tap:SFX.good)();
    else if(a==="pick"){ /* exams stay neutral so the sound never gives the answer away */
      if(ex&&ex.practice&&!before.answered)(ex.ans[ex.i]===ex.qs[ex.i].right?SFX.good:SFX.oops)();else SFX.tap()}
    else if(a==="next"&&ex&&ex.result&&!before.done)(ex.result.score/ex.result.total>=.6?SFX.cheer:SFX.tap)();
    else if(a==="solve")(puzzle.pick===PUZZLES[puzzle.i][1]?SFX.good:SFX.oops)();
    else if(a==="colour")(game.score>before.score?SFX.good:SFX.oops)();
    else SFX.tap();
  },0);
});

"use strict";
/* lecture videos: the exam opens after 90% has actually been watched */
const myVideos=()=>VIDEOS.filter(v=>!v.level||v.level===myLevel());
const videoById=id=>VIDEOS.find(v=>v.id===id);
const youtubeId=s=>{const m=String(s).match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/);return m?m[1]:""};
let watchTimer=null, player=null;
const seen={}; /* id -> seconds played in this visit */
const VIDEO_VIEWS={
videos:()=>`<h1>লেকচার ভিডিও</h1><p class="muted">ভিডিও দেখো, তারপর সেই ভিডিওর ওপর পরীক্ষা দাও।</p>`+(myVideos().length?`<div class="topics">${myVideos().map((v,i)=>{const best=mastery(v.id),w=(S.watched||{})[v.id];return `<button class="card topic t${i%7+1}" data-go="video/${v.id}"><div class="top"><span class="icon">▶️</span><span class="num">${bn(i+1)}</span></div><h3>${esc(v.title)}</h3><div class="muted">${w?"✓ দেখা হয়েছে":"এখনো দেখা হয়নি"}${best===null?"":" · সেরা "+bn(best)+"%"}</div></button>`}).join("")}</div>`:`<div class="box">শিগগিরই ভিডিও যোগ হবে।</div>`),
video(id){
  const v=videoById(id); if(!v) return VIDEO_VIEWS.videos();
  const yt=youtubeId(v.src), ok=(S.watched||{})[id];
  return `<button class="back" data-go="videos">‹ সব ভিডিও</button><h1>${esc(v.title)}</h1><div class="player">${yt?`<div id="yt"></div>`:`<video id="mp4" src="${esc(v.src)}" controls playsinline preload="metadata"></video>`}</div>
  <p class="muted" id="watch" role="status">${ok?"✓ ভিডিও দেখা হয়েছে":"ভিডিওর অন্তত ৯০% দেখলে পরীক্ষা খুলবে।"}</p>
  <button class="btn" id="vexam" data-act="exam" data-id="${id}" ${ok?"":"disabled"}>পরীক্ষা দাও (${bn(v.questions.length)}টি প্রশ্ন)</button>`;
}};
function mountVideo(id){
  clearInterval(watchTimer); player=null;
  const v=id&&videoById(id); if(!v) return;
  const set=seen[id]||(seen[id]=new Set());
  const mark=(time,length)=>{
    if(!length||(S.watched||{})[id]) return;
    set.add(Math.floor(time));
    const p=Math.min(100,Math.round(set.size/Math.floor(length)*100));
    const t=$("#watch"); if(t) t.textContent=`দেখা হয়েছে ${bn(p)}% (৯০% লাগবে)`;
    if(p>=90){(S.watched||(S.watched={}))[id]=1;markToday();save();if(t)t.textContent="✓ ভিডিও দেখা হয়েছে";const b=$("#vexam");if(b)b.disabled=false}
  };
  const yt=youtubeId(v.src);
  if(!yt){const el=$("#mp4");watchTimer=setInterval(()=>{if(!el.paused)mark(el.currentTime,el.duration)},500);return}
  const make=()=>{if(!$("#yt"))return;player=new YT.Player("yt",{videoId:yt,host:"https://www.youtube-nocookie.com",playerVars:{rel:0,playsinline:1}});
    watchTimer=setInterval(()=>{if(player&&player.getPlayerState&&player.getPlayerState()===1)mark(player.getCurrentTime(),player.getDuration())},500)};
  if(window.YT&&YT.Player) return make();
  window.onYouTubeIframeAPIReady=()=>{const r=location.hash.split("/");if(r[0]==="#video")mountVideo(r[1])};
  if(!$("#ytapi")){const s=document.createElement("script");s.id="ytapi";s.src="https://www.youtube.com/iframe_api";
    s.onerror=()=>{s.remove();const t=$("#watch");if(t)t.textContent="ভিডিও দেখতে ইন্টারনেট সংযোগ দরকার।"};document.head.appendChild(s)}
}

"use strict";
/* listen instead of reading: reads the page aloud (lessons, questions, answer choices) */
const bnVoice=()=>{try{const all=speechSynthesis.getVoices().filter(v=>v.lang.startsWith("bn"));return all.find(v=>/natural|neural|online|google/i.test(v.name))||all[0]}catch(e){return null}};
const autoOn=()=>{try{return localStorage.getItem("mhp-auto")!=="off"}catch(e){return true}};
const NUM=["এক","দুই","তিন","চার"];
let reading=false, readKey="", readRun=0, readAudio=null;
function stopReading(){
  readRun++;reading=false;
  try{if(readAudio){readAudio.pause();readAudio=null}speechSynthesis.cancel()}catch(e){}
  paintListen();
}
function pageText(){
  const v=$("#view"), result=route()[0]==="exam"&&ex&&ex.result, out=[];
  let n=0;
  for(const el of v.querySelectorAll(result?"h1,.hero p":"h1,h2,h3,p,li,.opt")){
    if(el.closest(".screen,[hidden]")||(el.tagName!=="BUTTON"&&el.closest(".opt"))) continue;
    let t=el.textContent.replace(/\p{Extended_Pictographic}|[▶›‹✓✗⎋✎]/gu,"").trim();
    if(!t) continue;
    if(el.classList.contains("opt")) t=`${NUM[n++]} নম্বর উত্তর। ${t}`;
    out.push(/[।?!]$/.test(t)?t:t+"।");
  }
  return out.join(" ");
}
function readPage(byUser){
  stopReading();
  const [page,k,i]=route(), run=readRun;
  const done=()=>{if(run===readRun){reading=false;paintListen()}};
  const rec=page==="lesson"&&typeof VOICES!=="undefined"&&VOICES[`lesson${myLevel()>1?myLevel():""}.${k}.${i}`];
  if(rec){readAudio=new Audio(rec);reading=true;readAudio.onended=readAudio.onerror=done;readAudio.play().catch(done);return paintListen()}
  const voice=bnVoice();
  if(!voice){if(byUser) alert("এই ডিভাইসে বাংলা ভয়েস পাওয়া যায়নি। ফোনের Settings থেকে ‘Text-to-speech’ খুলে Google-এর বাংলা ভয়েস নামিয়ে নাও।");return}
  const parts=pageText().match(/[^।?!]+[।?!]*/g);if(!parts) return;
  reading=true;
  parts.forEach((p,x)=>{const u=new SpeechSynthesisUtterance(p.trim());u.voice=voice;u.lang=voice.lang;u.rate=myLevel()===1?.85:.95;u.pitch=1.05;
    if(x===parts.length-1)u.onend=u.onerror=done;speechSynthesis.speak(u)});
  paintListen();
}
function paintListen(){
  const b=$("#listen");if(!b)return;
  b.querySelector("#say").textContent=reading?"⏹ থামাও":"🔊 শোনো";
  b.querySelector("#auto").textContent=autoOn()?"নিজে পড়বে: চালু":"নিজে পড়বে: বন্ধ";
}
/* called after every render */
function afterRender(){
  let bar=$("#listen");
  if(!bar){bar=document.createElement("div");bar.id="listen";bar.innerHTML='<button id="auto"></button><button id="say"></button>';document.body.appendChild(bar);
    bar.addEventListener("click",e=>{e.stopPropagation();
      if(e.target.id==="say") return reading?stopReading():readPage(true);
      if(e.target.id==="auto"){try{localStorage.setItem("mhp-auto",autoOn()?"off":"on")}catch(x){}autoOn()?readPage(true):stopReading()}})}
  bar.hidden=needLogin();
  const [page,k,i]=route();
  const key=[page,k,i,page==="exam"&&ex?(ex.result?"r":ex.i):"",page==="puzzle"?puzzle.i:""].join("/");
  paintListen();
  if(key===readKey) return;
  readKey=key;stopReading();
  if(autoOn()&&!muted()&&["lesson","exam","story","puzzle"].includes(page)) setTimeout(()=>{if(key===readKey)readPage(false)},350);
}

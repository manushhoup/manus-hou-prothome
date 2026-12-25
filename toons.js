"use strict";
/* animated cartoon situations: how to behave with different people, plus a daily mission wheel */
const T=(id,title,who,place,bad,good,dos,donts,q)=>({id,title,who,place,bad,good,dos,donts,q});
/* line = [speaker (0 = child, 1 = other), words, mood of speaker, mood of the other] */
const TOONS=[
T("salam","দেখা হলেই আগে সালাম","uncle","road",
[[1,"এই যে, কেমন আছ?","happy","neutral"],[0,"হুম…","neutral","neutral"],[1,"(ছেলেটা ফোন থেকে চোখই তুলল না)","sad","neutral"]],
[[0,"আসসালামু আলাইকুম, চাচা!","happy","happy"],[1,"ওয়ালাইকুম আসসালাম! ভালো আছ, বাবা?","happy","happy"],[0,"জি, ভালো। আপনি কেমন আছেন?","happy","happy"],[1,"আলহামদুলিল্লাহ। তোমার ব্যবহারে মন ভরে গেল।","happy","happy"]],
["দেখা হলে সবার আগে নিজে সালাম দাও","মুখে হাসি রেখে চোখের দিকে তাকাও","ছোট-বড়, ধনী-গরিব সবাইকে সালাম দাও","অন্য ধর্মের মানুষকে আদাব বা তাঁর রীতিতে শুভেচ্ছা জানাও"],
["অন্যের সালামের অপেক্ষায় থাকা","ফোন দেখতে দেখতে উত্তর দেওয়া"],["বাড়িতে মেহমান এলেন। প্রথমে কী করবে?","সালাম দিয়ে বসতে বলবে","চুপচাপ নিজের ঘরে চলে যাবে","আগে জিজ্ঞেস করবে কী এনেছেন"]),
T("rickshaw","রিকশাওয়ালা মামা","rickshaw","road",
[[0,"ওই রিকশা! যাবি?","angry","neutral"],[1,"কোথায় যাবেন?","neutral","angry"],[0,"তাড়াতাড়ি চালা, দেরি হচ্ছে!","angry","sad"],[1,"(মনে খুব কষ্ট পেলাম)","sad","angry"]],
[[0,"আসসালামু আলাইকুম মামা। স্কুলের দিকে যাবেন?","happy","happy"],[1,"ওয়ালাইকুম আসসালাম। চলেন, যাই।","happy","happy"],[0,"ধীরে চালান মামা, রোদে কষ্ট হচ্ছে তো।","happy","happy"],[0,"এই নিন ভাড়া। ধন্যবাদ মামা, ভালো থাকবেন।","happy","happy"]],
["‘আপনি’ বলে ভদ্রভাবে ডাকো","ভাড়া আগে ঠিক করে পুরোটা দাও","চড়াই রাস্তা বা গরমে তাড়া দিও না","নামার সময় ধন্যবাদ দাও"],
["‘তুই-তোকারি’ করা বা ধমক দেওয়া","ভাড়া নিয়ে অপমান বা গায়ে হাত তোলা"],["রিকশাওয়ালা মামা ভুল গলিতে ঢুকে পড়লেন। কী করবে?","শান্তভাবে সঠিক রাস্তাটি বুঝিয়ে দেবে","রাস্তা চেনো না বলে বকবে","ভাড়া না দিয়ে নেমে যাবে"]),
T("khala","বাসায় সাহায্য করেন যে খালা","woman","home",
[[0,"খালা, পানি দাও! এখনই!","angry","neutral"],[1,"হাতে কাজ, একটু পরে দিই?","neutral","angry"],[0,"তোমার কাজই তো এটা!","angry","sad"]],
[[0,"খালা, আপনি ব্যস্ত? আমি নিজেই পানি নিচ্ছি।","happy","happy"],[1,"বাহ, কত লক্ষ্মী তুমি!","happy","happy"],[0,"আপনিও একটু বসে পানি খান।","happy","happy"]],
["নিজের ছোট কাজ নিজে করো","‘দয়া করে’ ও ‘ধন্যবাদ’ বলো","ঘরের সবার মতো তাঁকেও সম্মান করো"],
["হুকুমের সুরে কথা বলা","অতিথির সামনে ছোট করা"],["খালার হাত থেকে গ্লাস পড়ে ভেঙে গেল। কী করবে?","জিজ্ঞেস করবে তিনি ব্যথা পেলেন কি না","সবাইকে ডেকে দোষ দেবে","টাকা কেটে নিতে বলবে"]),
T("cleaner","পরিচ্ছন্নতাকর্মী","cleaner","road",
[[0,"(চিপসের প্যাকেট রাস্তায় ফেলল)","neutral","neutral"],[1,"বাবা, এইমাত্র ঝাড়ু দিলাম…","sad","neutral"],[0,"তাতে কী? আবার দাও!","angry","sad"]],
[[0,"প্যাকেটটা ডাস্টবিনেই ফেলি।","happy","neutral"],[0,"আপনার জন্যই রাস্তা পরিষ্কার থাকে। ধন্যবাদ!","happy","happy"],[1,"এমন কথা কেউ বলে না। খুব ভালো লাগল।","happy","happy"]],
["ময়লা সবসময় ডাস্টবিনে ফেলো","তাঁদের কাজকে সম্মান জানাও"],
["ঘৃণার চোখে দেখা বা নাক সিটকানো","ইচ্ছেমতো রাস্তায় ময়লা ফেলা"],["আশেপাশে ডাস্টবিন নেই। কী করবে?","ময়লা ব্যাগে রেখে পরে ফেলবে","ড্রেনে ফেলে দেবে","দেয়ালের পাশে রেখে যাবে"]),
T("shop","দোকানে কেনাকাটা","shop","shop",
[[0,"ওই, চকলেট দে!","angry","neutral"],[1,"লাইনে আরও মানুষ আছে।","neutral","angry"],[0,"আমি আগে নেব!","angry","sad"]],
[[0,"আসসালামু আলাইকুম। একটা খাতা দেবেন, দয়া করে?","happy","happy"],[1,"এই নাও। ভুল করে ১০ টাকা বেশি ফেরত দিলাম নাকি?","neutral","happy"],[0,"জি, বেশি দিয়েছেন। এই যে ফেরত।","happy","happy"],[1,"তোমার সততা দেখে মুগ্ধ হলাম!","happy","happy"]],
["লাইনে দাঁড়াও","বেশি টাকা ফেরত পেলে ফিরিয়ে দাও","‘দয়া করে’ দিয়ে চাও"],
["লাইন ভেঙে আগে যাওয়া","না বলে জিনিস খুলে ফেলা"],["দোকানি ভুল করে দুটি কলম দিলেন, দাম নিলেন একটির।","বাড়তি কলমটি ফেরত দেবে","ভাগ্য ভেবে রেখে দেবে","বন্ধুকে বিক্রি করে দেবে"]),
T("bus","বাসে বয়স্ক মানুষ","elder","bus",
[[1,"উফ, পা খুব ব্যথা করছে…","sad","neutral"],[0,"(জানালার দিকে মুখ ঘুরিয়ে বসে রইল)","neutral","sad"]],
[[0,"দাদু, আপনি এখানে বসুন।","happy","sad"],[1,"তোমার কষ্ট হবে না?","neutral","happy"],[0,"না দাদু, আমি দাঁড়াতে পারব।","happy","happy"],[1,"অনেক বড় হও, ভালো মানুষ হও।","happy","happy"]],
["বয়স্ক, অসুস্থ ও গর্ভবতীকে আসন দাও","রাস্তা পার হতে বা ব্যাগ তুলতে সাহায্য করো"],
["না দেখার ভান করা","তাঁদের ধীরগতি নিয়ে বিরক্ত হওয়া"],["একজন বয়স্ক মানুষ ভারী ব্যাগ তুলতে পারছেন না। তুমি ছোট।","নিজে যতটা পারো ধরবে বা বড় কাউকে ডাকবে","দাঁড়িয়ে দেখবে","বলবে এত ভারী আনলেন কেন"]),
T("parents","মা-বাবার সঙ্গে","woman","home",
[[1,"অনেক রাত হলো, ফোনটা রাখো।","neutral","neutral"],[0,"সবসময় শুধু বকো! যাও তো!","angry","sad"],[1,"(তোমার ভালোই তো চাই…)","sad","angry"]],
[[1,"অনেক রাত হলো, ফোনটা রাখো।","neutral","neutral"],[0,"জি মা, পাঁচ মিনিটে শেষ করছি।","happy","happy"],[1,"ঠিক আছে, বাবা।","happy","happy"],[0,"আজ আপনার দিন কেমন গেল, মা?","happy","happy"]],
["শান্ত গলায় উত্তর দাও","দ্বিমত থাকলে বুঝিয়ে বলো","ঘরের কাজে হাত লাগাও"],
["চিৎকার করা বা দরজা ধাক্কা দেওয়া","মিথ্যা বলা"],["মা-বাবা তোমার চাওয়া জিনিস কিনে দিলেন না।","কারণ শুনবে এবং নিজের কথা শান্তভাবে বলবে","না খেয়ে রাগ দেখাবে","অন্যের বাবা-মায়ের সঙ্গে তুলনা করবে"]),
T("teacher","শিক্ষকের সঙ্গে","teacher","class",
[[1,"আজ বাড়ির কাজ এনেছ?","neutral","neutral"],[0,"আপনি তো বলেনইনি!","angry","sad"],[1,"সত্যিটা বললে ভালো লাগত।","sad","neutral"]],
[[0,"আসসালামু আলাইকুম, স্যার।","happy","happy"],[1,"ওয়ালাইকুম আসসালাম। বাড়ির কাজ?","neutral","happy"],[0,"দুঃখিত স্যার, করা হয়নি। কাল অবশ্যই দেব।","neutral","neutral"],[1,"সত্যি বলার জন্য ধন্যবাদ।","happy","happy"]],
["সালাম দিয়ে কথা শুরু করো","ভুল হলে সত্যি বলো","প্রশ্ন করতে হাত তোলো"],
["অজুহাত বানানো","পেছনে ব্যঙ্গ করা"],["ক্লাসে কিছু বুঝতে পারোনি।","হাত তুলে ভদ্রভাবে আবার বুঝিয়ে দিতে বলবে","বুঝেছ এমন ভান করবে","পাশের জনের সঙ্গে গল্প করবে"]),
T("wheel","বিশেষভাবে সক্ষম বন্ধু","chair","class",
[[0,"তুমি তো খেলতে পারবে না, সরো!","angry","sad"],[1,"(আমিও তো দলে থাকতে চাই…)","sad","angry"]],
[[0,"চলো খেলি! তুমি কী করতে ভালোবাসো?","happy","neutral"],[1,"আমি স্কোর রাখতে আর কৌশল ঠিক করতে পারি!","happy","happy"],[0,"দারুণ! তুমি আমাদের দলের কোচ।","happy","happy"]],
["সাহায্যের আগে জিজ্ঞেস করো লাগবে কি না","দলে ও আড্ডায় সঙ্গে নাও"],
["করুণা বা ঠাট্টা করা","না জিজ্ঞেস করে হুইলচেয়ার ঠেলা"],["দৃষ্টিহীন একজন রাস্তা পার হবেন।","আগে জিজ্ঞেস করে, তিনি চাইলে হাত ধরতে দেবে","হঠাৎ টেনে নিয়ে যাবে","দূর থেকে তাকিয়ে থাকবে"]),
T("newkid","ক্লাসে নতুন বন্ধু","kid","class",
[[1,"আমি আজ নতুন এসেছি…","sad","neutral"],[0,"তোমার কথা এমন কেন? হা হা!","happy","sad"]],
[[0,"হাই! আমার পাশে বসো।","happy","sad"],[1,"সত্যি? ধন্যবাদ!","happy","happy"],[0,"টিফিনে আমাদের সঙ্গে খাবে।","happy","happy"]],
["নিজে থেকে পরিচিত হও","উচ্চারণ, চেহারা বা পোশাক নিয়ে মজা কোরো না"],
["একা ফেলে রাখা","নতুন নামে খ্যাপানো"],["বন্ধুরা একজনকে খ্যাপাচ্ছে।","থামতে বলবে, না থামলে শিক্ষককে জানাবে","সবার সঙ্গে হাসবে","ভিডিও করবে"]),
T("guard","দারোয়ান চাচা","guard","home",
[[1,"বাবা, খাতায় নামটা লিখবে?","neutral","neutral"],[0,"আমাকে চেনেন না? গেট খুলুন!","angry","sad"]],
[[0,"আসসালামু আলাইকুম চাচা। খেয়েছেন?","happy","happy"],[1,"ওয়ালাইকুম আসসালাম। খেয়েছি, বাবা।","happy","happy"],[0,"নিয়ম তো সবার জন্য, নাম লিখে দিচ্ছি।","happy","happy"]],
["যাওয়া-আসার পথে সালাম ও কুশল","তাঁর দায়িত্ব পালনে সহযোগিতা করো"],
["নাম ধরে ডাকা বা হুকুম করা","নিয়ম মানতে বললে রাগ করা"],["দারোয়ান চাচা রোদে দাঁড়িয়ে আছেন।","বড়দের জানিয়ে পানি দেবে","ঠাট্টা করবে","খেয়াল করবে না"])
];
const MISSIONS=["আজ অন্তত ৩ জনকে আগে সালাম দাও","একজন রিকশাওয়ালা, দারোয়ান বা কর্মীকে ধন্যবাদ বলো","মা বা বাবাকে একটি ঘরের কাজে সাহায্য করো","দাদা-দাদি বা কোনো বড়র সঙ্গে ১০ মিনিট গল্প করো","একজন বন্ধুর একটি ভালো গুণ তাকে বলো","নিজের বিছানা ও পড়ার টেবিল গুছাও","১ ঘণ্টা ফোন ছাড়া থাকো","রাস্তায় বা ক্লাসে পড়ে থাকা ময়লা ডাস্টবিনে ফেলো","কারও কথা মাঝে না থামিয়ে পুরো শোনো","পুরোনো কোনো ভুলের জন্য ‘দুঃখিত’ বলো","একটি গাছে পানি দাও বা কোনো প্রাণীকে খাবার দাও","ক্লাসে একা থাকা কারও পাশে বসো"];
const WHO={kid:["#2f80ed","#3b2417"],uncle:["#1f9d6b","#2b2b2b"],rickshaw:["#e8883a","#3b2a1a"],woman:["#c2569b","#1f1410"],cleaner:["#e6b325","#2b2b2b"],shop:["#7c5cd6","#4a3526"],elder:["#8a95a8","#e8e8e8"],teacher:["#34495e","#2b1d12"],chair:["#e0525e","#3b2417"],guard:["#3f6b4a","#1f1f1f"]};
/* soft-shaded ("3D look") cartoon person */
function person(x,kind,mood,talking,big){
  const [c,hair]=WHO[kind], k=big?1:.84, g="g"+kind+(big?"b":"a");
  const mouth=talking?`<ellipse class="mouth" cx="0" cy="-92" rx="8" ry="7" fill="#7a2b22"/>`:mood==="happy"?`<path d="M-11 -95Q0 -83 11 -95" stroke="#7a2b22" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:mood==="sad"?`<path d="M-10 -88Q0 -97 10 -88" stroke="#7a2b22" stroke-width="3.5" fill="none" stroke-linecap="round"/>`:`<path d="M-9 -91H9" stroke="#7a2b22" stroke-width="3.5" stroke-linecap="round"/>`;
  const brow=mood==="angry"?"M-19 -121l13 6M19 -121l-13 6":mood==="sad"?"M-19 -115l13 -6M19 -115l-13 -6":"M-19 -119h12M19 -119h-12";
  const extra={elder:`<path d="M-16 -88q16 34 32 0q-16 8-32 0" fill="#eee"/>`,woman:`<path d="M-36 -110q0 -52 36 -52t36 52l8 60q-14-6-16-46q-28 8-56 0q-2 40-16 46z" fill="${c}" opacity=".92"/>`,rickshaw:`<path d="M-30 -70q30 22 60 0l-6 26q-24 8-48 0z" fill="#d33b3b"/>`,guard:`<path d="M-30 -130q30-30 60 0z" fill="#24402c"/><rect x="-32" y="-132" width="64" height="7" rx="3" fill="#24402c"/>`,teacher:`<g fill="none" stroke="#222" stroke-width="2.5"><circle cx="-12" cy="-108" r="9"/><circle cx="12" cy="-108" r="9"/><path d="M-3 -108h6"/></g>`,uncle:`<path d="M-27 -128q27-26 54 0z" fill="#f4f4f4"/>`}[kind]||"";
  return `<g transform="translate(${x} 232) scale(${k})"><ellipse cx="0" cy="4" rx="46" ry="9" fill="#0004"/><g class="${talking?"bob":"idle"}">
  <defs><radialGradient id="${g}" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs>
  ${kind==="chair"?`<g fill="none" stroke="#333" stroke-width="7"><circle cx="-24" cy="-18" r="24"/><circle cx="24" cy="-18" r="24"/></g>`:`<rect x="-20" y="-22" width="16" height="26" rx="7" fill="#2c3550"/><rect x="4" y="-22" width="16" height="26" rx="7" fill="#2c3550"/>`}
  <path d="M-34 -18Q-38 -80 0 -80Q38 -80 34 -18Z" fill="${c}"/><path d="M-34 -18Q-38 -80 0 -80Q38 -80 34 -18Z" fill="url(#${g})"/>
  <circle cx="-36" cy="-42" r="9" fill="#e9ae80"/><circle cx="36" cy="-42" r="9" fill="#e9ae80"/>
  <circle cx="0" cy="-108" r="34" fill="url(#skin)"/><path d="M-34 -112q2-36 34-34t34 34q-14-20-34-18t-34 18z" fill="${hair}"/>
  <g class="eyes"><ellipse cx="-12" cy="-107" rx="4" ry="5.5" fill="#1c1c28"/><ellipse cx="12" cy="-107" rx="4" ry="5.5" fill="#1c1c28"/><circle cx="-10.5" cy="-109" r="1.5" fill="#fff"/><circle cx="13.5" cy="-109" r="1.5" fill="#fff"/></g>
  <path d="${brow}" stroke="#3b2417" stroke-width="3" stroke-linecap="round"/><circle cx="-21" cy="-97" r="5" fill="#f4846f" opacity=".45"/><circle cx="21" cy="-97" r="5" fill="#f4846f" opacity=".45"/>${mouth}${extra}</g></g>`;
}
const PLACE={
road:`<rect y="196" width="360" height="64" fill="#8d94a3"/><path d="M0 232h360" stroke="#fff" stroke-width="4" stroke-dasharray="22 18"/><rect x="14" y="110" width="56" height="86" fill="#f2b880"/><rect x="290" y="90" width="54" height="106" fill="#9fc3f0"/><circle cx="185" cy="160" r="26" fill="#57b36a"/><rect x="181" y="174" width="8" height="24" fill="#7a5233"/>`,
home:`<rect y="196" width="360" height="64" fill="#c99a6b"/><rect x="138" y="62" width="84" height="66" rx="6" fill="#bfe6ff" stroke="#fff" stroke-width="7"/><path d="M180 62v66M138 95h84" stroke="#fff" stroke-width="4"/>`,
shop:`<rect y="196" width="360" height="64" fill="#b9a58c"/><rect x="88" y="58" width="184" height="80" rx="6" fill="#8a5a36"/><g fill="#ffd166"><rect x="102" y="70" width="22" height="24"/><rect x="134" y="70" width="22" height="24" fill="#ef6f6c"/><rect x="166" y="70" width="22" height="24" fill="#4ecdc4"/><rect x="198" y="70" width="22" height="24"/><rect x="230" y="70" width="22" height="24" fill="#ef6f6c"/></g>`,
bus:`<rect y="196" width="360" height="64" fill="#6c7486"/><rect x="12" y="44" width="336" height="90" rx="14" fill="#e85d4a"/><g fill="#cfefff"><rect x="28" y="58" width="92" height="60" rx="8"/><rect x="134" y="58" width="92" height="60" rx="8"/><rect x="240" y="58" width="92" height="60" rx="8"/></g>`,
class:`<rect y="196" width="360" height="64" fill="#c8a27a"/><rect x="92" y="54" width="176" height="86" rx="6" fill="#2f5d50" stroke="#8a5a36" stroke-width="8"/><text x="180" y="102" fill="#fff" font-size="18" text-anchor="middle">মানুষ হও প্রথমে</text>`};
const stage=(t,line)=>{const [who,,mine,other]=line||[-1,"","happy","happy"];
  return `<svg viewBox="0 0 360 260" role="img" aria-label="${t.title}"><defs><radialGradient id="skin" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe2c4"/><stop offset="1" stop-color="#d9925f"/></radialGradient></defs><rect width="360" height="260" fill="#aee0ff"/>${PLACE[t.place]}${person(88,"kid",who===0?mine:other,who===0)}${person(272,t.who,who===1?mine:other,who===1,t.who!=="kid")}</svg>`};
let toon={id:"",act:0,n:-1,timer:0,pick:null};
const toonById=id=>TOONS.find(t=>t.id===id);
const toonLines=()=>toon.act?toonById(toon.id).good:toonById(toon.id).bad;
function drawToon(){
  const el=$("#toon");if(!el)return;
  const t=toonById(toon.id), L=toonLines(), line=L[toon.n];
  el.innerHTML=stage(t,line)+(line?`<div class="bubble ${line[0]?"r":"l"} ${line[2]}">${line[1]}</div><span class="feel ${line[0]?"r":"l"}">${FACE[line[2]]}</span>`:`<button class="play" data-act="toonplay" data-id="${toon.act}" aria-label="ভিডিও চালাও"><i>▶</i><span>ভিডিও চালাতে ▶ চিহ্নে ক্লিক করো</span></button>`);
}
const FACE={happy:"😊",sad:"😢",angry:"😠",neutral:"😐"};
const PITCH={kid:1.45,woman:1.2,teacher:.9,elder:.7,uncle:.8,rickshaw:.85,guard:.75,cleaner:.9,shop:.95,chair:1.3};
const FEEL={happy:{rate:1.02,pitch:.12,gap:450},sad:{rate:.74,pitch:-.18,gap:900},angry:{rate:1.2,pitch:-.05,gap:350},neutral:{rate:.92,pitch:0,gap:550}};
let voiceNow=null;
const muted=()=>{try{return localStorage.getItem("mhp-sound")==="off"}catch(e){return false}};
function hush(){clearTimeout(toon.timer);if(typeof stopReading==="function")stopReading();try{if(voiceNow){voiceNow.onended=null;voiceNow.pause();voiceNow=null}speechSynthesis.cancel()}catch(e){}}
/* plays a recorded human voice when there is one, else the device voice shaped by character and mood; calls done once */
function speakLine(key,line,who,done){
  const [,text,mood]=line, feel=FEEL[mood], started=Date.now(), wait=2000+text.length*60;
  let over=false;
  const finish=ms=>{if(over)return;over=true;clearTimeout(toon.timer);toon.timer=setTimeout(done,ms)};
  const silent=()=>finish(Math.max(0,wait-(Date.now()-started)));
  if(muted()) return silent();
  const rec=LANG==="bn"&&typeof VOICES!=="undefined"&&VOICES[key];
  if(rec){voiceNow=new Audio(rec);voiceNow.onended=()=>finish(feel.gap);voiceNow.onerror=silent;voiceNow.play().catch(silent);toon.timer=setTimeout(()=>finish(0),20000);return}
  try{
    const all=speechSynthesis.getVoices().filter(v=>v.lang.startsWith(LANG)), v=all.find(v=>/natural|neural|online|google/i.test(v.name))||all[0];
    if(!v) return silent();
    const parts=tr(text).replace(/[()]/g,"").match(/[^,।?!…]+[,।?!…]*/g)||[tr(text)];
    parts.forEach((part,i)=>{const u=new SpeechSynthesisUtterance(part.trim());u.voice=v;u.lang=v.lang;
      u.pitch=Math.min(2,Math.max(.1,PITCH[who]+feel.pitch+(/[?]/.test(part)?.12:0)));u.rate=feel.rate;
      if(i===parts.length-1){u.onend=()=>finish(feel.gap);u.onerror=silent}speechSynthesis.speak(u)});
    toon.timer=setTimeout(()=>finish(0),wait+6000);
  }catch(e){silent()}
}
function stepToon(){
  if(!$("#toon")||route()[1]!==toon.id)return;
  const L=toonLines(), t=toonById(toon.id);
  if(toon.n+1>=L.length)return;
  toon.n++;drawToon();
  speakLine(`${toon.id}.${toon.act}.${toon.n}`,L[toon.n],L[toon.n][0]?t.who:"kid",stepToon);
}
const TOON_VIEWS={
toons:()=>`<button class="back" data-go="home">‹ হোম</button><h1>🎬 কার্টুন গল্প</h1><p class="muted">কার সঙ্গে কেমন ব্যবহার করবে, দেখে শেখো।</p><div class="topics">${TOONS.map((t,i)=>`<button class="card thumb" data-go="toon/${t.id}">${stage(t,t.good[0])}<span class="row"><b class="grow">${bn(i+1)}. ${t.title}</b><span class="tag">${(S.toons||{})[t.id]?"✓ শেষ":"▶"}</span></span></button>`).join("")}</div>`,
toon:id=>{
  const t=toonById(id);if(!t)throw 0;
  if(toon.id!==id){hush();toon={id,act:0,n:-1,timer:0,pick:null}}
  setTimeout(drawToon);
  const opts=[...t.q.slice(1)].sort((a,b)=>a.localeCompare(b,"bn")), right=t.q[1], next=TOONS[(TOONS.indexOf(t)+1)%TOONS.length];
  return `<button class="back" data-go="toons">‹ সব গল্প</button><h1>${t.title}</h1>
  <div class="acts"><button class="act no ${toon.act?"":"on"}" data-act="toonplay" data-id="0">✗ এভাবে কথা বলো না</button><button class="act yes ${toon.act?"on":""}" data-act="toonplay" data-id="1">✓ এভাবে কথা বলো</button></div>
  <div class="screen" id="toon"></div>
  <div class="card"><h3>✅ কী করবে</h3><ul>${t.dos.map(x=>`<li>${x}</li>`).join("")}</ul><h3>🚫 কী করবে না</h3><ul>${t.donts.map(x=>`<li>${x}</li>`).join("")}</ul></div>
  <h2>তুমি হলে কী করতে?</h2><div class="card"><p><b>${t.q[0]}</b></p>${opts.map((o,i)=>`<button class="opt ${toon.pick===null?"":o===right?"right":o===toon.pick?"wrong":""}" data-act="toonpick" data-id="${i}">${o}</button>`).join("")}${toon.pick===null?"":`<p>${toon.pick===right?"দারুণ! ঠিক বলেছ 🌟":"আবার চেষ্টা করো।"}</p>`}</div>
  <button class="btn" data-go="toon/${next.id}">পরের গল্প: ${next.title} ›</button>`},
wheel:()=>{
  const m=S.mission&&S.mission.d===day()?S.mission:null;
  return `<button class="back" data-go="home">‹ হোম</button><h1>🎡 মিশন চাকা</h1><p class="muted">দিনে একটি মিশন। চাকা ঘোরাও, কাজটি সত্যিই করো।</p><div class="wheelbox"><i>▼</i><div class="wheel" id="wheel"><span>⭐</span></div></div>`+
  (m?`<div class="card"><h3>আজকের মিশন</h3><p class="note">${MISSIONS[m.i]}</p>${m.done?`<p>✓ মিশন সফল! কাল আবার এসো।</p>`:`<button class="btn" data-act="missiondone">আমি করেছি ✓</button>`}</div>`:`<button class="btn" data-act="spin">চাকা ঘোরাও</button>`)+`<p class="muted">মোট সফল মিশন: ${bn(S.missions||0)}</p>`}
};
const TOON_ACTS={
  toonplay(a){hush();toon.act=+a;toon.n=-1;document.querySelectorAll(".act").forEach((b,i)=>b.classList.toggle("on",i===toon.act));stepToon()},
  toonpick(i){const t=toonById(toon.id);toon.pick=[...t.q.slice(1)].sort((a,b)=>a.localeCompare(b,"bn"))[+i];
    if(toon.pick===t.q[1]){(S.toons||(S.toons={}))[t.id]=1;save();SFX.cheer()}else SFX.oops();render(true)},
  spin(){const w=$("#wheel");if(!w||w.dataset.busy)return;w.dataset.busy=1;w.style.transform=`rotate(${1440+Math.random()*360}deg)`;
    const d=day();setTimeout(()=>{S.mission={d,i:Math.floor(Math.random()*MISSIONS.length),done:false};save();SFX.cheer();if(route()[0]==="wheel")render(true)},2300)},
  missiondone(){if(!S.mission||S.mission.done||S.mission.d!==day())return render(true);S.mission.done=true;S.missions=(S.missions||0)+1;save();render(true)}
};

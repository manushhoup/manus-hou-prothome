"use strict";
/* email + password accounts through the Firebase Auth REST API (no SDK needed) */
const SESSION="mhp-session";
let user=null, authMode="login";
const needLogin=()=>!!FIREBASE_API_KEY&&!user;
const store={
  async get(key){try{return P.Preferences?(await P.Preferences.get({key})).value:localStorage.getItem(key)}catch(e){return null}},
  async set(key,value){try{if(P.Preferences)await P.Preferences.set({key,value});else localStorage.setItem(key,value)}catch(e){}},
  async remove(key){try{if(P.Preferences)await P.Preferences.remove({key});else localStorage.removeItem(key)}catch(e){}}
};
const ERRORS={EMAIL_EXISTS:"এই ইমেইলে আগে থেকেই অ্যাকাউন্ট আছে।",INVALID_LOGIN_CREDENTIALS:"ইমেইল বা পাসওয়ার্ড সঠিক নয়।",EMAIL_NOT_FOUND:"ইমেইল বা পাসওয়ার্ড সঠিক নয়।",INVALID_PASSWORD:"ইমেইল বা পাসওয়ার্ড সঠিক নয়।",INVALID_EMAIL:"সঠিক ইমেইল দাও।",WEAK_PASSWORD:"পাসওয়ার্ড অন্তত ৬ অক্ষরের দাও।",USER_DISABLED:"এই অ্যাকাউন্ট বন্ধ করা হয়েছে।",TOO_MANY_ATTEMPTS_TRY_LATER:"অনেকবার চেষ্টা হয়েছে। কিছুক্ষণ পরে আবার চেষ্টা করো।"};
async function api(action,body){
  let res,data;
  try{res=await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${action}?key=${FIREBASE_API_KEY}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});data=await res.json()}
  catch(e){throw new Error("ইন্টারনেট সংযোগ পরীক্ষা করো।")}
  if(!res.ok){const code=String(data.error&&data.error.message).split(" ")[0];throw new Error(ERRORS[code]||"কাজটি করা যায়নি। পরে আবার চেষ্টা করো।")}
  return data;
}
function authView(){
  const reg=authMode==="register", reset=authMode==="reset";
  return `<div class="auth"><img src="logo.png" alt="লোগো"><h1>মানুষ হও প্রথমে</h1><p class="muted">${reg?"নতুন অ্যাকাউন্ট খোলো":reset?"পাসওয়ার্ড বদলানোর লিংক পাও":"চালিয়ে যেতে লগইন করো"}</p>
  <form class="card" id="auth">${reg?`<label><b>তোমার নাম</b><input type="text" name="name" required maxlength="40" autocomplete="name"></label>`:""}
  <label><b>ইমেইল</b><input type="email" name="email" required autocomplete="email"></label>
  ${reset?"":`<label><b>পাসওয়ার্ড</b><input type="password" name="password" required minlength="6" autocomplete="${reg?"new-password":"current-password"}"></label>`}
  <button class="btn" type="submit">${reg?"অ্যাকাউন্ট খোলো":reset?"লিংক পাঠাও":"লগইন"}</button><p class="muted" id="msg" role="status"></p></form>
  <button class="btn alt" data-act="authmode" data-id="${reg||reset?"login":"register"}">${reg||reset?"লগইনে ফিরে যাও":"নতুন অ্যাকাউন্ট খোলো"}</button>
  ${reg||reset?"":`<button class="back" data-act="authmode" data-id="reset">পাসওয়ার্ড ভুলে গেছ?</button>`}
  <p><a class="muted" href="privacy-policy.html">গোপনীয়তা নীতি</a></p></div>`;
}
const accountCard=()=>!user?"":`<h2>অ্যাকাউন্ট</h2><div class="card"><p>${esc(user.email)}</p><button class="btn alt" data-act="logout">লগআউট</button>
<details><summary class="muted">অ্যাকাউন্ট মুছে ফেলতে চাই</summary><input type="password" id="delpass" placeholder="পাসওয়ার্ড দাও" aria-label="পাসওয়ার্ড" autocomplete="current-password"><button class="btn danger" data-act="delaccount">অ্যাকাউন্ট স্থায়ীভাবে মুছো</button><p class="muted" id="delmsg" role="status"></p></details></div>`;
async function signOut(){
  if(S.reminder&&P.LocalNotifications){try{await P.LocalNotifications.cancel({notifications:[{id:1}]})}catch(e){}S.reminder="";save()}
  await store.remove(SESSION);user=null;S=blank();ex=null;authMode="login";location.hash="";render();
}
const logoutButton=()=>user?`<button class="logout" data-act="logout">লগআউট ⎋</button>`:"";
const AUTH_ACTS={
  authmode(m){authMode=m;render()},
  async logout(){if(confirm("লগআউট করবে?"))await signOut()},
  async delaccount(){
    const say=t=>{const m=$("#delmsg");if(m)m.textContent=t}, password=$("#delpass").value;
    if(!password) return say("পাসওয়ার্ড দাও।");
    if(!confirm("অ্যাকাউন্ট এবং এই ডিভাইসের সব অগ্রগতি মুছে যাবে। নিশ্চিত?")) return;
    try{const r=await api("signInWithPassword",{email:user.email,password,returnSecureToken:true});await api("delete",{idToken:r.idToken});
      const key=storeKey();await signOut();await store.remove(key)}catch(e){say(e.message)}
  }
};
document.addEventListener("submit",async e=>{
  if(e.target.id!=="auth") return;
  e.preventDefault();
  const f=new FormData(e.target), email=String(f.get("email")).trim(), password=f.get("password"), name=String(f.get("name")||"").trim();
  const button=e.target.querySelector("button"), say=t=>{const m=$("#msg");if(m)m.textContent=t};
  button.disabled=true;say("অপেক্ষা করো…");
  try{
    if(authMode==="reset"){await api("sendOobCode",{requestType:"PASSWORD_RESET",email});say("অ্যাকাউন্ট থাকলে ইমেইলে লিংক যাবে।")}
    else{
      const r=await api(authMode==="register"?"signUp":"signInWithPassword",{email,password,returnSecureToken:true});
      let shown=r.displayName||name;
      if(authMode==="register"&&name){try{await api("update",{idToken:r.idToken,displayName:name})}catch(x){}}
      user={uid:r.localId,email:r.email,name:shown};
      await store.set(SESSION,JSON.stringify(user));await load();location.hash="lang";render();
    }
  }catch(err){say(err.message)}
  button.disabled=false;
});

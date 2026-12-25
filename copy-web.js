// Capacitor needs the web files in www/ and icon sources in assets/
const fs=require("fs");
const copy=(dir,files)=>{fs.mkdirSync(dir,{recursive:true});for(const f of files)fs.copyFileSync(f,`${dir}/${f}`)};
copy("www",["index.html","styles.css","app.js","data.js","levels.js","en.js","more.js","more2.js","fx.js","brain.js","grow.js","auth.js","firebase-config.js","privacy-policy.html","videos.js","video.js","toons.js","listen.js","voices.js","logo.png","manifest.webmanifest","icon-192.png","icon-512.png"]);
if(fs.existsSync("banner.jpg"))copy("www",["banner.jpg"]);
copy("assets",["icon-only.png","icon-foreground.png","icon-background.png","splash.png","splash-dark.png"]);

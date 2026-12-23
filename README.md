# মানুষ হও প্রথমে: Android + iOS (Capacitor 9)

## যা লাগবে
- Node.js 24+
- Android: Android Studio 2026.1.4+
- iOS: Mac + Xcode 27+
- Google Play Developer account ($25, একবার), Apple Developer Program ($99/বছর)

## চালানো
    npm install
    npx cap add android
    npx cap add ios          # শুধু Mac-এ
    npm run assets           # icon ও splash তৈরি
    npm run android          # বা: npm run ios

`www/` বদলালে আবার `npx cap sync` চালান।
ব্রাউজারে দেখতে `www/index.html` খুলুন (রিমাইন্ডার শুধু ফোনে কাজ করে)।

## প্রকাশের আগে
1. `capacitor.config.json`-এর appId (`com.manushhou.prothome`) ঠিক করুন। প্রকাশের পর বদলানো যায় না।
2. `store/privacy-policy.html`-এ নাম, ইমেইল, তারিখ দিয়ে অনলাইনে রাখুন (যেমন GitHub Pages)। দুই স্টোরেই লিংক লাগবে।
3. আসল ফোনে পরীক্ষা করুন: রিমাইন্ডার, Android back বাটন, notch/status bar, অ্যাপ বন্ধ করে খুললে অগ্রগতি থাকে কি না।

## Google Play
1. Android Studio > Build > Generate Signed Bundle (AAB)। keystore ও password নিরাপদে রাখুন।
2. target API 36 বা তার বেশি আছে কি না দেখুন (`android/variables.gradle`)।
3. নতুন personal account হলে: অন্তত ১২ জন tester নিয়ে টানা ১৪ দিন closed test, তারপর production আবেদন।
4. Data safety ফর্ম: কোনো data collect বা share হয় না।

## App Store
1. Xcode-এ Signing Team বাছুন, Product > Archive > Distribute।
2. App Privacy: "Data Not Collected"।
3. Screenshot দিন, তারপর Review-তে পাঠান। খুব সাধারণ অ্যাপ Guideline 4.2-এ বাতিল হতে পারে, তাই পাঠ ও কুইজ আরও বাড়ানো ভালো।

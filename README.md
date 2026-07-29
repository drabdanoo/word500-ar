# كلمة٥٠٠ (Word500 بالعربية)

نسخة عربية من لعبة [Word500](https://word500.com): خمّن الكلمة السرية المكوّنة من
٥ أحرف خلال ٨ محاولات. بعد كل محاولة تظهر ثلاث خانات ملوّنة بعدّادات فقط
(دون تحديد الأحرف نفسها):

- 🟩 أحرف صحيحة في مكانها الصحيح
- 🟨 أحرف موجودة في الكلمة لكن في مكان خاطئ
- 🟥 أحرف غير موجودة إطلاقاً

An Arabic clone of the Word500 game, built with Expo / React Native (TypeScript).

## التشغيل

```bash
npm install
npm start          # expo start — ثم امسح QR بتطبيق Expo Go
npm run android    # أو شغّل مباشرة على محاكي أندرويد
npm test           # اختبارات الوحدة (jest)
npm run typecheck  # فحص الأنواع (tsc)
```

الاتجاه RTL مطبَّق عبر التنسيق مباشرة (`row-reverse` ومحاذاة يمين)،
فلا حاجة لتفعيل `I18nManager` أو إعادة بناء التطبيق.

## قواعد الحروف (التطبيع)

لتسهيل اللعب تُوحَّد الحروف المتشابهة قبل المقارنة (في قائمة الكلمات والإدخال معاً):

- أ إ آ ٱ ← ا
- ى ← ي ، ة ← ه ، ئ ← ي ، ؤ ← و
- يُتجاهل التشكيل والتطويل (ـ) تماماً

لذلك كلمة مثل «شاطئ» تُحسب «شاطي» (٤ أحرف) ولا تدخل قائمة الخمسة أحرف.

## قوائم الكلمات

- `assets/words/answers.json` — ٣١٢ كلمة شائعة منتقاة يدوياً (مجموعة الحلول اليومية والتدريب)
- `assets/words/allowed.json` — ‎٥٠٢٬٦٥١‎ كلمة مسموح تخمينها

قائمة الحلول منتقاة يدوياً وتبقى كما هي. أما قائمة التخمينات المسموحة فهي
الكلمات المنتقاة + قائمتان مفتوحتا المصدر محفوظتان في `scripts/vendor/`:

- `arabic.txt` من [kkrypt0nn/wordlists](https://github.com/kkrypt0nn/wordlists/blob/main/wordlists/languages/arabic.txt)
- `arabic-words-full.txt` من [MustafaLinux/arabic-words-list](https://github.com/MustafaLinux/arabic-words-list) (MIT)

ملفات المصدر كبيرة (~٥٤ ميغابايت) لذا فهي مستثناة من git. لإعادة تنزيلها:

```bash
curl -L -o scripts/vendor/arabic.txt https://raw.githubusercontent.com/kkrypt0nn/wordlists/main/wordlists/languages/arabic.txt
curl -L -o scripts/vendor/arabic-words-full.txt https://raw.githubusercontent.com/MustafaLinux/arabic-words-list/main/arabic-words.txt
```

بعد التطبيع واستبعاد ما ليس من ٥ أحرف. القوائم المفتوحة متساهلة (تشمل صيغ
تصريف وكلمات نادرة)، وهذا مقصود: الأفضل قبول تخمين غريب على رفض كلمة صحيحة.
حجم `allowed.json` نحو ٨ ميغابايت — مقبول للتجميع والتحميل، لكن إن أردت تخفيفه
احذف `arabic-words-full.txt` من مصفوفة `vendorFiles` في السكربت وأعد التوليد.

الملفات المولّدة لا تُحرَّر يدوياً. لتعديل الكلمات المنتقاة، حرّر المصفوفات
الخام في `scripts/build-wordlist.mjs` ثم شغّل:

```bash
npm run build:words
```

السكربت يطبّق التطبيع نفسه، ويستبعد أي كلمة ليست من ٥ أحرف بعد التطبيع،
ويزيل التكرارات، ويطبع المستبعد للمراجعة.

## بنية المشروع

```
App.tsx                 نقطة الدخول وإدارة حالة اللعبة
src/engine/             منطق اللعبة الصرف (بدون واجهة) + اختباراته
  normalize.ts          توحيد الحروف العربية
  score.ts              حساب عدّادات الأخضر/الأصفر/الأحمر (خوارزمية Wordle)
  daily.ts              اختيار الكلمة اليومية بشكل حتمي من التاريخ
  game.ts               حالة اللعبة: ٨ صفوف، إدخال، فوز/خسارة
src/components/         Board / Keyboard / Header / HelpModal / ResultBanner
src/words.ts            تحميل قوائم الكلمات والتحقق من التخمينات
assets/words/           قوائم الكلمات المولّدة (JSON)
scripts/build-wordlist.mjs
```

## ملاحظات / خارج النطاق (v1)

- لا يوجد حفظ لتقدّم اللعبة عند إغلاق التطبيق (لا AsyncStorage بعد)
- لا يوجد خادم أو حسابات أو تحليلات — اللعبة تعمل دون اتصال بالكامل
- الكلمة اليومية تُشتق محلياً من تاريخ الجهاز

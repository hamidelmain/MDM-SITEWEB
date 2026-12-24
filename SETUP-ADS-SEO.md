# موقع MDM — دليل النشر والإعلانات وSEO

## 1. ما يجب ملؤه أولاً (في `config.js` فقط)
- `PRICE_MONTHLY` و`PRICE_LIFETIME`: الأثمنة الحقيقية (فارغ = «اتصل بنا للثمن»).
- `WHATSAPP_NUMBER`: رقمك الدولي بدون + (مثال 2126XXXXXXXX).
- `CONTACT_EMAIL` و`CONTACT_PHONE_DISPLAY`.
- `DEMO_DOWNLOAD_URL`: رابط دائم لملف الديمو (استضفه بنفسك؛ الروابط المؤقتة تنتهي).
- `PAYMENT_INSTRUCTIONS`: طريقة الدفع التي تفضلها.
- `ADSENSE_SLOTS`: أرقام الوحدات الإعلانية بعد إنشائها في حسابك (معرف الناشر `ADSENSE_CLIENT` مضبوط مسبقاً، انظر أسفل).

## 2. الدومين والنشر
1. اشترِ الدومين (مثلاً paraaman.ma أو .com) من مسجل موثوق.
2. انشر المجلد مجاناً على Cloudflare Pages أو Netlify: اسحب مجلد الموقع كاملاً، ثم اربط الدومين من إعدادات المشروع (Custom domain) واتبع تعليمات DNS.
3. بعد ربط الدومين، استبدل `https://mdm-native.web.app` بدومينك في: `index.html` و`demo.html` و`acheter.html` (canonical وOpen Graph) و`sitemap.xml` و`robots.txt` و`config.js` (`SITE_URL`). بحث واستبدال واحد يكفي.

## 3. SEO — ما هو مضمّن وما عليك فعله
مضمّن: عناوين ووصف عربي مستهدف (برنامج تسيير المحلات، نقطة البيع المغرب، gestion commerciale Maroc)، Open Graph وTwitter Cards، بيانات منظمة JSON-LD (SoftwareApplication + FAQ)، sitemap.xml وrobots.txt، HTML دلالي، صور مضغوطة مع تحميل كسول ونص بديل.
عليك:
1. أنشئ حساب Google Search Console، أضف دومينك، وأرسل `sitemap.xml`.
2. أضف الموقع إلى Bing Webmaster Tools أيضاً.
3. انشر محتوى مفيداً بانتظام (نصائح تسيير محل، شرح ميزات) واربطه من فيسبوك وإنستغرام.
4. اجمع روابط من أدلة مغربية ومواقع شركاء حقيقية؛ تجنب شراء الروابط.

## 4. إعلانات AdSense
معرف الناشر مضبوط مسبقاً (2026-12-24): سكريبت AdSense الرسمي موجود في `<head>` الصفحات الثلاث، و`ADSENSE_CLIENT` في `config.js` يحمل معرفك الحقيقي، و`ads.txt` في جذر الموقع محدّث بسطرك الحقيقي. باقي الخطوات لظهور الإعلانات فعلاً:
1. انشر الموقع على دومينك الخاص (القسم 2) — AdSense لا يقبل المواقع بلا دومين خاص ومحتوى أصلي كافٍ.
2. في حسابك https://adsense.google.com أضف موقعك (دومينك) واطلب المراجعة، وانتظر قبول Google للموقع.
3. بعد القبول: أنشئ وحدات إعلانية (إعلان مصوّر متجاوب) في «الإعلانات ← حسب الوحدة الإعلانية»، وضع رقم كل وحدة في `ADSENSE_SLOTS` في `config.js` بدل `0000000000` (hero/content/footer/demo). قبل ذلك تبقى الأماكن نصاً مؤقتاً ولا يظهر إعلان.
4. بعد النشر، تحقق أن `https://دومينك/ads.txt` يفتح ويعرض سطر الناشر، وأن حالة الموقع في AdSense «جاهز».
5. لا تنقر إعلاناتك بنفسك أبداً، ولا تطلب من الزوار النقر — هذا يعرّض حسابك للإغلاق.

## 5. تحديث الديمو
ارفع ملف الديمو الجديد إلى استضافتك الدائمة، وحدّث `DEMO_DOWNLOAD_URL` و`DEMO_VERSION` في `config.js` فقط.

---
# Guide rapide (FR)
Remplissez `config.js` (prix, WhatsApp, lien démo permanent), publiez le dossier sur Cloudflare Pages ou Netlify, branchez votre domaine, remplacez `example.com` partout, envoyez le sitemap à Google Search Console. AdSense : l'identifiant éditeur, le script dans le `<head>` et `ads.txt` sont déjà configurés ; il reste à faire approuver le site sur votre domaine, créer les blocs d'annonces et coller leurs numéros dans `ADSENSE_SLOTS`, puis vérifier `https://votre-domaine/ads.txt`. Ne cliquez jamais vos propres annonces.

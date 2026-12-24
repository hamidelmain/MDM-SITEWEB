/* ============================================================
   MDM — ملف الإعدادات الوحيد / Fichier de configuration unique
   عدّل القيم هنا فقط، والموقع كامل يتحدّث تلقائياً.
   Modifiez uniquement ces valeurs : tout le site se met à jour.
   ============================================================ */
window.MDM_CONFIG = {
  /* الدومين الرسمي بعد شرائه — مثال: "https://paraaman.ma"
     Domaine officiel après achat — ex. "https://paraaman.ma" */
  SITE_URL: "https://mdm-native.web.app",

  /* عدّل الثمن هنا / Modifiez les prix ici
     اتركه فارغاً "" ليظهر «اتصل بنا للثمن» بدل رقم.
     Laissez "" pour afficher « Contactez-nous pour le prix ». */
  PRICE_MONTHLY: "",        // مثال: "199 درهم / شهر"
  PRICE_LIFETIME: "",       // مثال: "2 490 درهم — مرة واحدة"
  PRICE_DEMO: "مجاني",     // النسخة التجريبية

  /* واتساب بصيغة دولية بدون + وبدون مسافات — مثال: "2126XXXXXXXX"
     WhatsApp au format international sans + ni espaces. */
  WHATSAPP_NUMBER: "",
  CONTACT_EMAIL: "",        // مثال: "contact@paraaman.ma"
  CONTACT_PHONE_DISPLAY: "",// الرقم كما يظهر للزوار

  /* رابط تحميل النسخة التجريبية الدائم (استضفه بنفسك: موقعك،
     Google Drive، GitHub Releases...). لا تستعمل رابطاً مؤقتاً.
     Lien permanent de téléchargement de la démo. */
  DEMO_DOWNLOAD_URL: "#",
  DEMO_VERSION: "1.7.0",
  DEMO_SIZE: "68 MB تقريباً",

  /* حدود النسخة التجريبية — عدّلها حسب ما تقرره
     Limites de la version démo — à ajuster selon votre choix. */
  DEMO_LIMITS: [
    "وضع تجريبي مدمج في البرنامج ببيانات نموذجية للاكتشاف",
    "جميع الشاشات الأساسية متاحة: المبيعات، المخزون، التقارير",
    "للاستعمال اليومي الحقيقي في محلك، اطلب النسخة الرسمية"
  ],

  /* تعليمات الدفع — املأها بنفسك (تحويل بنكي، الدفع عند الاستلام...)
     Instructions de paiement — à remplir vous-même. */
  PAYMENT_INSTRUCTIONS: "عدّل هنا تعليمات الدفع: التحويل البنكي، الدفع عند الاستلام، أو أي طريقة تفضلها. تواصل معنا عبر واتساب لإتمام الطلب.",

  /* Google AdSense — معرف الناشر الحقيقي مضبوط (2026-12-24)،
     وسكريبت AdSense موجود في <head> كل صفحة.
     باقي: أنشئ وحدات إعلانية في حسابك وضع أرقامها في ADSENSE_SLOTS
     بدل "0000000000"، فتظهر الإعلانات بعد قبول الموقع ونشره على دومينك.
     Identifiant éditeur réel déjà configuré ; il reste à créer les
     blocs d'annonces et à coller leurs numéros dans ADSENSE_SLOTS. */
  ADSENSE_CLIENT: "ca-pub-4021373542843721",
  ADSENSE_SLOTS: {
    hero: "0000000000",      // تحت الواجهة الرئيسية
    content: "0000000000",   // داخل المحتوى
    footer: "0000000000",    // أسفل الصفحة
    demo: "0000000000"       // صفحة التحميل
  },

  SOCIAL: {
    facebook: "",
    instagram: "",
    youtube: ""
  }
};

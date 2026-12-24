(function () {
  "use strict";
  var C = window.MDM_CONFIG || {};
  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* الأسعار / Prix — فارغ يعني «اتصل بنا للثمن» */
  $all("[data-price]").forEach(function (el) {
    var v = C[el.getAttribute("data-price")];
    el.textContent = v ? v : "اتصل بنا للثمن";
  });

  /* روابط واتساب والبريد / Liens WhatsApp et e-mail */
  var waMsg = encodeURIComponent("السلام، بغيت معلومات على برنامج MDM لتسيير المحل.");
  $all("[data-wa]").forEach(function (el) {
    if (C.WHATSAPP_NUMBER) {
      el.href = "https://wa.me/" + C.WHATSAPP_NUMBER + "?text=" + waMsg;
      el.style.display = "";
    } else if (el.classList.contains("wa-float")) {
      el.style.display = "none";
    }
  });
  $all("[data-email]").forEach(function (el) {
    if (C.CONTACT_EMAIL) { el.href = "mailto:" + C.CONTACT_EMAIL; el.textContent = C.CONTACT_EMAIL; }
  });
  $all("[data-phone]").forEach(function (el) {
    if (C.CONTACT_PHONE_DISPLAY) el.textContent = C.CONTACT_PHONE_DISPLAY;
  });

  /* صفحة الديمو / Page démo */
  var demoBtn = $("#demo-download");
  if (demoBtn) {
    if (C.DEMO_DOWNLOAD_URL && C.DEMO_DOWNLOAD_URL !== "#") {
      demoBtn.href = C.DEMO_DOWNLOAD_URL;
    } else {
      demoBtn.addEventListener("click", function (e) {
        e.preventDefault();
        alert("رابط التحميل سيُفعَّل قريباً. تواصل معنا عبر واتساب للحصول على النسخة التجريبية.");
      });
    }
  }
  $all("[data-demo-version]").forEach(function (el) { el.textContent = C.DEMO_VERSION || ""; });
  $all("[data-demo-size]").forEach(function (el) { el.textContent = C.DEMO_SIZE || ""; });
  var limits = $("#demo-limits");
  if (limits && C.DEMO_LIMITS) {
    limits.innerHTML = C.DEMO_LIMITS.map(function (t) {
      var li = document.createElement("li"); li.textContent = t; return li.outerHTML;
    }).join("");
  }
  var pay = $("#payment-instructions");
  if (pay && C.PAYMENT_INSTRUCTIONS) pay.textContent = C.PAYMENT_INSTRUCTIONS;

  /* نموذج الطلب: واتساب أو بريد، بدون خادم / Formulaire sans backend */
  var form = $("#order-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#f-name").value.trim(), phone = $("#f-phone").value.trim(),
          email = $("#f-email").value.trim(), plan = $("#f-plan").value,
          msg = $("#f-message").value.trim();
      var text = "طلب برنامج MDM\nالاسم: " + name + "\nالهاتف: " + phone +
        (email ? "\nالبريد: " + email : "") + "\nالعرض: " + plan +
        (msg ? "\nرسالة: " + msg : "");
      if (C.WHATSAPP_NUMBER) {
        window.open("https://wa.me/" + C.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
      } else if (C.CONTACT_EMAIL) {
        window.location.href = "mailto:" + C.CONTACT_EMAIL +
          "?subject=" + encodeURIComponent("طلب برنامج MDM") + "&body=" + encodeURIComponent(text);
      } else {
        alert("وسيلة التواصل لم تُضبط بعد في config.js (واتساب أو بريد).");
      }
    });
  }

  /* AdSense: السكريبت الرسمي موجود مرة واحدة في <head> كل صفحة،
     وهنا نفعّل فقط الوحدات ذات أرقام حقيقية في config.js.
     Le script officiel est déjà dans le <head> (une seule fois) ;
     ici on n'active que les blocs avec un vrai numéro de slot. */
  var client = C.ADSENSE_CLIENT || "";
  var adsReady = /^ca-pub-\d{10,}$/.test(client);
  $all(".ad-box").forEach(function (box) {
    var key = box.getAttribute("data-ad");
    var slot = (C.ADSENSE_SLOTS || {})[key] || "";
    if (adsReady && /^\d{6,}$/.test(slot) && slot !== "0000000000") {
      box.innerHTML = "";
      var ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.setAttribute("data-ad-client", client);
      ins.setAttribute("data-ad-slot", slot);
      ins.setAttribute("data-ad-format", "auto");
      ins.setAttribute("data-full-width-responsive", "true");
      box.appendChild(ins);
    } else {
      box.textContent = "مساحة إعلانية — تُفعَّل بعد ضبط AdSense في config.js";
    }
  });
  /* لا نحمّل السكريبت هنا حتى لا يتكرر: هو في <head> الصفحة.
     On ne recharge pas le script ici (déjà dans le <head>). */
  if (adsReady) {
    $all("ins.adsbygoogle").forEach(function () {
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (err) {}
    });
  }

  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();

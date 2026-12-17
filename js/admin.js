// صفحة الإدارة: تجهيز بيانات المحل + معاينة + نسخ الملف

(function () {
  // أنواع الأزرار المتاحة
  var TYPES = [
    { type: "whatsapp", label: "واتساب", url: "https://wa.me/201000000000" },
    { type: "instagram", label: "إنستغرام", url: "https://instagram.com/" },
    { type: "facebook", label: "فيسبوك", url: "https://facebook.com/" },
    { type: "tiktok", label: "تيك توك", url: "https://tiktok.com/" },
    { type: "maps", label: "الموقع على الخريطة", url: "https://maps.google.com/" },
    { type: "phone", label: "اتصل بنا", url: "tel:+201000000000" },
    { type: "menu", label: "المنيو", url: "https://example.com/menu" },
    { type: "website", label: "الموقع", url: "https://example.com" },
    {
      type: "payment",
      label: "الدفع",
      image: "assets/payment-cafe-nour.svg",
      number: "01000000000"
    }
  ];

  var list = document.getElementById("buttons-list");
  var statusEl = document.getElementById("status");
  var preview = document.getElementById("preview");
  var qrLink = document.getElementById("qr-link");

  // رسم خيارات الأزرار
  function buildButtonFields() {
    list.innerHTML = TYPES.map(function (item, i) {
      var extra =
        item.type === "payment"
          ? '<label>مسار صورة الدفع<input data-field="image" data-i="' +
            i +
            '" type="text" value="' +
            item.image +
            '"></label>' +
            '<label>رقم للنسخ (اختياري)<input data-field="number" data-i="' +
            i +
            '" type="text" value="' +
            (item.number || "") +
            '"></label>'
          : '<label>الرابط<input data-field="url" data-i="' +
            i +
            '" type="text" value="' +
            (item.url || "") +
            '"></label>';

      return (
        '<div class="button-item" data-type="' +
        item.type +
        '">' +
        '<div class="top">' +
        '<label class="check"><input type="checkbox" data-field="enabled" data-i="' +
        i +
        '" checked> تفعيل</label>' +
        "<strong>" +
        item.label +
        "</strong>" +
        "</div>" +
        '<label>النص على الزر<input data-field="label" data-i="' +
        i +
        '" type="text" value="' +
        item.label +
        '"></label>' +
        extra +
        "</div>"
      );
    }).join("");
  }

  function val(id) {
    return document.getElementById(id).value.trim();
  }

  // جمع البيانات الحالية من النموذج
  function collectShop() {
    var buttons = [];
    TYPES.forEach(function (item, i) {
      var enabled = list.querySelector('[data-field="enabled"][data-i="' + i + '"]').checked;
      if (!enabled) return;

      var labelInput = list.querySelector('[data-field="label"][data-i="' + i + '"]');
      var btn = {
        type: item.type,
        label: labelInput.value.trim() || item.label
      };

      if (item.type === "payment") {
        btn.image = list.querySelector('[data-field="image"][data-i="' + i + '"]').value.trim();
        var number = list.querySelector('[data-field="number"][data-i="' + i + '"]').value.trim();
        if (number) btn.number = number;
      } else {
        btn.url = list.querySelector('[data-field="url"][data-i="' + i + '"]').value.trim();
      }
      buttons.push(btn);
    });

    return {
      name: val("shop-name"),
      tagline: val("shop-tagline"),
      logo: val("shop-logo"),
      footerLink: val("footer-link") || "https://alfaiq.systems",
      colors: {
        background: val("color-bg") || "#f4f7f5",
        button: val("color-btn") || "#2f5d50",
        text: val("color-text") || "#1a2e28"
      },
      buttons: buttons
    };
  }

  // تحويل كائن المحل إلى نص ملف JS
  function toShopFile(shopId, shop) {
    return (
      "// بيانات محل: " +
      shop.name +
      "\nwindow.SHOP = " +
      JSON.stringify(shop, null, 2) +
      ";\n"
    );
  }

  function updateQrLink() {
    var id = val("shop-id") || "shop-id";
    var url = new URL("index.html", window.location.href);
    url.searchParams.set("shop", id);
    qrLink.href = url.href;
    qrLink.textContent = url.href;
  }

  // تحويل مسار نسبي إلى رابط كامل لتعمل المعاينة
  function absUrl(path) {
    try {
      return new URL(path, window.location.href).href;
    } catch (e) {
      return path;
    }
  }

  // معاينة داخل iframe بدون الحاجة لملف shops مؤقت
  function updatePreview() {
    var shop = collectShop();
    // نسخ مع مسارات كاملة للصور داخل المعاينة
    var previewShop = JSON.parse(JSON.stringify(shop));
    if (previewShop.logo) previewShop.logo = absUrl(previewShop.logo);
    (previewShop.buttons || []).forEach(function (btn) {
      if (btn.image) btn.image = absUrl(btn.image);
    });

    var html =
      "<!DOCTYPE html><html lang='ar' dir='rtl'><head>" +
      '<meta charset="UTF-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
      '<base href="' +
      absUrl("./") +
      '">' +
      '<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">' +
      '<link rel="stylesheet" href="' +
      absUrl("css/style.css") +
      '">' +
      "</head><body><div id='app'></div>" +
      '<script src="' +
      absUrl("js/icons.js") +
      '"><\/script>' +
      "<script>window.SHOP = " +
      JSON.stringify(previewShop) +
      ";<\/script>" +
      "<script>" +
      // نسخة مصغّرة من منطق العرض للمعاينة
      "(function(){" +
      "var shop=window.SHOP;" +
      "var root=document.getElementById('app');" +
      "document.documentElement.style.setProperty('--bg', shop.colors.background);" +
      "document.documentElement.style.setProperty('--btn', shop.colors.button);" +
      "document.documentElement.style.setProperty('--text', shop.colors.text);" +
      "function icon(t){return (window.SHOP_ICONS&&window.SHOP_ICONS[t])||window.SHOP_ICONS.website;}" +
      "function norm(b){if(b.type==='phone'){return 'tel:'+(b.url||'').replace(/^tel:/i,'').trim();}if(b.type==='whatsapp'){var r=(b.url||'').trim();if(/^https?:\\/\\//i.test(r))return r;return 'https://wa.me/'+r.replace(/\\D/g,'');}return b.url||'#';}" +
      "var buttons=(shop.buttons||[]).map(function(btn,i){var label=btn.label||btn.type;if(btn.type==='payment'){return '<button type=\"button\" class=\"link-btn\" data-i=\"'+i+'\">'+icon(btn.type)+'<span>'+label+'</span></button>';}return '<a class=\"link-btn\" href=\"'+norm(btn)+'\" target=\"_blank\" rel=\"noopener\">'+icon(btn.type)+'<span>'+label+'</span></a>';}).join('');" +
      "root.innerHTML='<div class=\"page\"><header class=\"header\">'+(shop.logo?'<img class=\"logo\" src=\"'+shop.logo+'\" alt=\"\">':'')+'<h1 class=\"shop-name\">'+shop.name+'</h1><p class=\"tagline\">'+shop.tagline+'</p></header><main class=\"buttons\">'+buttons+'</main><footer class=\"footer\">تصميم <a href=\"'+(shop.footerLink||'#')+'\" target=\"_blank\" rel=\"noopener\">ALFAIQ SYSTEMS</a></footer></div>'+" +
      "'<div id=\"payment-modal\" class=\"modal-backdrop\"><div class=\"modal\"><h2>الدفع</h2><img id=\"payment-image\" src=\"\" alt=\"\"><p id=\"payment-number\"></p><div class=\"modal-actions\"><button type=\"button\" class=\"btn-copy\" id=\"copy-number\">نسخ الرقم</button><button type=\"button\" class=\"btn-close\" id=\"close-payment\">إغلاق</button></div><div class=\"copy-toast\" id=\"copy-toast\"></div></div></div>';" +
      "root.querySelectorAll('[data-i]').forEach(function(el){el.onclick=function(){var b=shop.buttons[Number(el.getAttribute('data-i'))];var m=document.getElementById('payment-modal');document.getElementById('payment-image').src=b.image||'';var n=document.getElementById('payment-number');var c=document.getElementById('copy-number');if(b.number){n.textContent=b.number;n.classList.remove('hidden');c.classList.remove('hidden');c.onclick=function(){navigator.clipboard.writeText(b.number);document.getElementById('copy-toast').textContent='تم نسخ الرقم';};}else{n.classList.add('hidden');c.classList.add('hidden');}m.classList.add('open');};});" +
      "document.getElementById('close-payment').onclick=function(){document.getElementById('payment-modal').classList.remove('open');};" +
      "document.getElementById('payment-modal').onclick=function(e){if(e.target.id==='payment-modal')e.currentTarget.classList.remove('open');};" +
      "})();" +
      "<\/script></body></html>";

    preview.srcdoc = html;
    updateQrLink();
  }

  async function copyShopFile() {
    var shopId = val("shop-id");
    if (!shopId || !/^[a-z0-9_-]+$/i.test(shopId)) {
      statusEl.textContent = "معرّف المحل غير صالح. استخدم حروفًا وأرقامًا و - أو _ فقط.";
      return;
    }
    var text = toShopFile(shopId, collectShop());
    try {
      await navigator.clipboard.writeText(text);
      statusEl.textContent = "تم النسخ! الصق المحتوى في shops/" + shopId + ".js";
    } catch (e) {
      // إن فشل النسخ نعرض النص للاختيار اليدوي
      window.prompt("انسخ النص يدويًا:", text);
      statusEl.textContent = "انسخ النص من النافذة ثم احفظه في shops/" + shopId + ".js";
    }
    updatePreview();
  }

  buildButtonFields();
  updatePreview();

  // تحديث المعاينة عند أي تغيير
  document.querySelector(".panel").addEventListener("input", function () {
    updatePreview();
  });
  document.getElementById("copy-file").addEventListener("click", copyShopFile);
  document.getElementById("refresh-preview").addEventListener("click", updatePreview);
})();

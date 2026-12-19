// صفحة الإدارة: أزرار غير محدودة + شكل + أيقونة + فيديو + معاينة

(function () {
  var TYPE_OPTIONS = [
    { type: "whatsapp", name: "واتساب" },
    { type: "instagram", name: "إنستغرام" },
    { type: "facebook", name: "فيسبوك" },
    { type: "tiktok", name: "تيك توك" },
    { type: "maps", name: "خريطة" },
    { type: "phone", name: "هاتف" },
    { type: "menu", name: "منيو" },
    { type: "website", name: "موقع" },
    { type: "payment", name: "دفع" },
    { type: "link", name: "رابط عام" }
  ];

  // أزرار البداية (يمكن تعديلها أو حذفها)
  var buttons = [
    { type: "whatsapp", label: "واتساب", url: "https://wa.me/201000000000", visible: true },
    { type: "instagram", label: "إنستغرام", url: "https://instagram.com/", visible: true },
    { type: "facebook", label: "فيسبوك", url: "https://facebook.com/", visible: true },
    { type: "tiktok", label: "تيك توك", url: "https://tiktok.com/", visible: true },
    { type: "maps", label: "الموقع على الخريطة", url: "https://maps.google.com/", visible: true },
    { type: "phone", label: "اتصل بنا", url: "tel:+201000000000", visible: true },
    { type: "menu", label: "المنيو", url: "https://example.com/menu", visible: true },
    {
      type: "payment",
      label: "الدفع",
      image: "assets/payment-cafe-nour.svg",
      number: "01000000000",
      visible: true
    }
  ];

  var list = document.getElementById("buttons-list");
  var statusEl = document.getElementById("status");
  var preview = document.getElementById("preview");
  var qrLink = document.getElementById("qr-link");

  function val(id) {
    return document.getElementById(id).value.trim();
  }

  function typeOptionsHtml(selected) {
    return TYPE_OPTIONS.map(function (item) {
      return (
        '<option value="' +
        item.type +
        '"' +
        (item.type === selected ? " selected" : "") +
        ">" +
        item.name +
        "</option>"
      );
    }).join("");
  }

  function iconOptionsHtml(selected) {
    return (window.SHOP_ICON_LIST || [])
      .map(function (item) {
        return (
          '<option value="' +
          item.id +
          '"' +
          (item.id === selected ? " selected" : "") +
          ">" +
          item.name +
          "</option>"
        );
      })
      .join("");
  }

  function defaultIcon(type) {
    return (window.SHOP_DEFAULT_ICONS && window.SHOP_DEFAULT_ICONS[type]) || "link";
  }

  // رسم قائمة الأزرار من المصفوفة
  function renderButtonFields() {
    list.innerHTML = buttons
      .map(function (item, i) {
        var extra =
          item.type === "payment"
            ? '<label>مسار صورة الدفع<input data-field="image" data-i="' +
              i +
              '" type="text" value="' +
              (item.image || "") +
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
          '<div class="button-item" data-i="' +
          i +
          '">' +
          '<div class="top">' +
          '<label class="check"><input type="checkbox" data-field="visible" data-i="' +
          i +
          '"' +
          (item.visible === false ? "" : " checked") +
          "> ظاهر</label>" +
          '<div class="mini-actions">' +
          '<button type="button" class="tiny" data-move="up" data-i="' +
          i +
          '">أعلى</button>' +
          '<button type="button" class="tiny" data-move="down" data-i="' +
          i +
          '">أسفل</button>' +
          '<button type="button" class="tiny danger" data-remove="' +
          i +
          '">حذف</button>' +
          "</div>" +
          "</div>" +
          '<label>نوع الزر<select data-field="type" data-i="' +
          i +
          '">' +
          typeOptionsHtml(item.type) +
          "</select></label>" +
          '<label>النص على الزر<input data-field="label" data-i="' +
          i +
          '" type="text" value="' +
          (item.label || "") +
          '"></label>' +
          extra +
          '<label>الأيقونة<select data-field="icon" data-i="' +
          i +
          '">' +
          iconOptionsHtml(item.icon || defaultIcon(item.type)) +
          "</select></label>" +
          '<label>صورة أيقونة مخصصة (اختياري)<input data-field="iconImage" data-i="' +
          i +
          '" type="text" value="' +
          (item.iconImage || "") +
          '" placeholder="assets/my-icon.png"></label>' +
          "</div>"
        );
      })
      .join("");
  }

  // قراءة قيم النموذج الحالية إلى المصفوفة قبل أي إعادة رسم
  function syncButtonsFromForm() {
    buttons.forEach(function (item, i) {
      var vis = list.querySelector('[data-field="visible"][data-i="' + i + '"]');
      if (!vis) return;
      item.visible = vis.checked;
      item.type = list.querySelector('[data-field="type"][data-i="' + i + '"]').value;
      item.label = list.querySelector('[data-field="label"][data-i="' + i + '"]').value.trim();
      item.icon = list.querySelector('[data-field="icon"][data-i="' + i + '"]').value;
      item.iconImage = list.querySelector('[data-field="iconImage"][data-i="' + i + '"]').value.trim();
      if (item.type === "payment") {
        item.image = (list.querySelector('[data-field="image"][data-i="' + i + '"]') || {}).value || "";
        item.number = (list.querySelector('[data-field="number"][data-i="' + i + '"]') || {}).value || "";
      } else {
        var urlEl = list.querySelector('[data-field="url"][data-i="' + i + '"]');
        item.url = urlEl ? urlEl.value.trim() : "";
      }
    });
  }

  function collectShop() {
    syncButtonsFromForm();
    var outButtons = buttons.map(function (item) {
      var btn = {
        type: item.type,
        label: item.label || item.type,
        visible: item.visible !== false
      };
      if (item.icon && item.icon !== defaultIcon(item.type)) btn.icon = item.icon;
      if (item.iconImage) btn.iconImage = item.iconImage;
      if (item.type === "payment") {
        btn.image = (item.image || "").trim();
        if ((item.number || "").trim()) btn.number = item.number.trim();
      } else {
        btn.url = item.url || "";
      }
      return btn;
    });

    var shop = {
      name: val("shop-name"),
      tagline: val("shop-tagline"),
      logo: val("shop-logo"),
      footerLink: val("footer-link") || "https://alfaiq.systems",
      buttonStyle: val("button-style") || "soft",
      buttonSize: val("button-size") || "medium",
      colors: {
        background: val("color-bg") || "#f4f7f5",
        button: val("color-btn") || "#2f5d50",
        text: val("color-text") || "#1a2e28"
      },
      buttons: outButtons
    };
    var video = val("shop-video");
    if (video) shop.video = video;
    return shop;
  }

  function toShopFile(shop) {
    return "// بيانات محل: " + shop.name + "\nwindow.SHOP = " + JSON.stringify(shop, null, 2) + ";\n";
  }

  function updateQrLink() {
    var id = val("shop-id") || "shop-id";
    var url = new URL("index.html", window.location.href);
    url.searchParams.set("shop", id);
    qrLink.href = url.href;
    qrLink.textContent = url.href;
  }

  function absUrl(path) {
    try {
      return new URL(path, window.location.href).href;
    } catch (e) {
      return path;
    }
  }

  // المعاينة تستخدم نفس ملفات الصفحة عبر iframe
  function updatePreview() {
    var shop = collectShop();
    var previewShop = JSON.parse(JSON.stringify(shop));
    if (previewShop.logo) previewShop.logo = absUrl(previewShop.logo);
    if (typeof previewShop.video === "string") previewShop.video = absUrl(previewShop.video);
    (previewShop.buttons || []).forEach(function (btn) {
      if (btn.image) btn.image = absUrl(btn.image);
      if (btn.iconImage) btn.iconImage = absUrl(btn.iconImage);
    });

    preview.srcdoc =
      "<!DOCTYPE html><html lang='ar' dir='rtl'><head>" +
      '<meta charset="UTF-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
      '<meta name="theme-color" content="' +
      (previewShop.colors.button || "#2f5d50") +
      '">' +
      '<base href="' +
      absUrl("./") +
      '">' +
      '<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet">' +
      '<link rel="stylesheet" href="' +
      absUrl("css/style.css") +
      '">' +
      "</head><body>" +
      '<div id="app"></div>' +
      "<script>window.SHOP_PREVIEW=true;window.SHOP=" +
      JSON.stringify(previewShop) +
      ";<\/script>" +
      '<script src="' +
      absUrl("js/icons.js") +
      '"><\/script>' +
      '<script src="' +
      absUrl("js/app.js") +
      '"><\/script>' +
      "</body></html>";
    updateQrLink();
  }

  async function copyShopFile() {
    var shopId = val("shop-id");
    if (!shopId || !/^[a-z0-9_-]+$/i.test(shopId)) {
      statusEl.textContent = "معرّف المحل غير صالح. استخدم حروفًا وأرقامًا و - أو _ فقط.";
      return;
    }
    var text = toShopFile(collectShop());
    try {
      await navigator.clipboard.writeText(text);
      statusEl.textContent = "تم النسخ! الصق المحتوى في shops/" + shopId + ".js";
    } catch (e) {
      window.prompt("انسخ النص يدويًا:", text);
      statusEl.textContent = "انسخ النص من النافذة ثم احفظه في shops/" + shopId + ".js";
    }
    updatePreview();
  }

  function fillFormFromShop(shop) {
    document.getElementById("shop-name").value = shop.name || "";
    document.getElementById("shop-tagline").value = shop.tagline || "";
    document.getElementById("shop-logo").value = shop.logo || "";
    document.getElementById("footer-link").value = shop.footerLink || "https://alfaiq.systems";
    document.getElementById("color-bg").value = (shop.colors && shop.colors.background) || "#f4f7f5";
    document.getElementById("color-btn").value = (shop.colors && shop.colors.button) || "#2f5d50";
    document.getElementById("color-text").value = (shop.colors && shop.colors.text) || "#1a2e28";
    document.getElementById("button-style").value = shop.buttonStyle || "soft";
    document.getElementById("button-size").value = shop.buttonSize || "medium";
    var video = "";
    if (typeof shop.video === "string") video = shop.video;
    else if (shop.video && shop.video.src) video = shop.video.src;
    document.getElementById("shop-video").value = video;
    buttons = (shop.buttons || []).map(function (btn) {
      return {
        type: btn.type || "link",
        label: btn.label || "",
        url: btn.url || "",
        image: btn.image || "",
        number: btn.number || "",
        icon: btn.icon || defaultIcon(btn.type),
        iconImage: btn.iconImage || "",
        visible: btn.visible !== false
      };
    });
    renderButtonFields();
    updatePreview();
  }

  function loadExistingShop() {
    var id = val("shop-id");
    if (!id || !/^[a-z0-9_-]+$/i.test(id)) {
      statusEl.textContent = "معرّف المحل غير صالح.";
      return;
    }
    window.SHOP = null;
    var script = document.createElement("script");
    script.src = "shops/" + id + ".js?t=" + Date.now();
    script.onload = function () {
      if (!window.SHOP) {
        statusEl.textContent = "الملف موجود لكن البيانات غير مكتملة.";
        return;
      }
      fillFormFromShop(window.SHOP);
      statusEl.textContent = "تم تحميل shops/" + id + ".js";
    };
    script.onerror = function () {
      statusEl.textContent = "لم نجد الملف shops/" + id + ".js";
    };
    document.head.appendChild(script);
  }

  renderButtonFields();
  // تحميل بيانات مقهى نور عند الفتح حتى تطابق الملف التجريبي
  loadExistingShop();

  list.addEventListener("input", function () {
    updatePreview();
  });
  list.addEventListener("change", function (e) {
    // عند تغيير النوع نحدّث الحقول (رابط أو دفع)
    if (e.target.getAttribute("data-field") === "type") {
      syncButtonsFromForm();
      var i = Number(e.target.getAttribute("data-i"));
      buttons[i].icon = defaultIcon(buttons[i].type);
      renderButtonFields();
    }
    updatePreview();
  });
  list.addEventListener("click", function (e) {
    var remove = e.target.getAttribute("data-remove");
    var move = e.target.getAttribute("data-move");
    if (remove != null) {
      syncButtonsFromForm();
      buttons.splice(Number(remove), 1);
      renderButtonFields();
      updatePreview();
    }
    if (move) {
      syncButtonsFromForm();
      var i = Number(e.target.getAttribute("data-i"));
      var j = move === "up" ? i - 1 : i + 1;
      if (j < 0 || j >= buttons.length) return;
      var tmp = buttons[i];
      buttons[i] = buttons[j];
      buttons[j] = tmp;
      renderButtonFields();
      updatePreview();
    }
  });

  document.getElementById("add-button").addEventListener("click", function () {
    syncButtonsFromForm();
    buttons.push({
      type: "link",
      label: "رابط جديد",
      url: "https://",
      visible: true,
      icon: "link"
    });
    renderButtonFields();
    updatePreview();
  });

  document.querySelector(".panel").addEventListener("input", function (e) {
    if (e.target.closest("#buttons-list")) return;
    updatePreview();
  });
  document.getElementById("button-style").addEventListener("change", updatePreview);
  document.getElementById("button-size").addEventListener("change", updatePreview);
  document.getElementById("copy-file").addEventListener("click", copyShopFile);
  document.getElementById("refresh-preview").addEventListener("click", updatePreview);
  document.getElementById("load-shop").addEventListener("click", loadExistingShop);
})();

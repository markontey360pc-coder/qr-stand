// بناء صفحة روابط المحل بعد تحميل ملف shops/<id>.js

(function () {
  var root = document.getElementById("app");

  // قراءة اسم المحل من الرابط: ?shop=cafe-nour
  function getShopId() {
    var params = new URLSearchParams(window.location.search);
    return (params.get("shop") || "").trim();
  }

  // رسالة خطأ ودية بالعربية
  function showError(title, message) {
    document.title = title;
    root.innerHTML =
      '<div class="page">' +
      '<div class="error-box">' +
      "<h1>" +
      title +
      "</h1>" +
      "<p>" +
      message +
      "</p>" +
      "</div>" +
      '<footer class="footer">تصميم <a href="https://alfaiq.systems" target="_blank" rel="noopener">ALFAIQ SYSTEMS</a></footer>' +
      "</div>";
  }

  // تحويل رقم الهاتف لرابط واتساب إن لزم
  function normalizeUrl(btn) {
    if (btn.type === "phone") {
      var phone = (btn.url || "").replace(/^tel:/i, "").trim();
      return "tel:" + phone;
    }
    if (btn.type === "whatsapp") {
      var raw = (btn.url || "").trim();
      if (/^https?:\/\//i.test(raw)) return raw;
      var digits = raw.replace(/\D/g, "");
      return "https://wa.me/" + digits;
    }
    return btn.url || "#";
  }

  // فتح نافذة الدفع
  function openPaymentModal(btn) {
    var backdrop = document.getElementById("payment-modal");
    var img = document.getElementById("payment-image");
    var numberEl = document.getElementById("payment-number");
    var copyBtn = document.getElementById("copy-number");
    var toast = document.getElementById("copy-toast");

    img.src = btn.image || "";
    img.alt = btn.label || "صورة الدفع";

    if (btn.number) {
      numberEl.textContent = btn.number;
      numberEl.classList.remove("hidden");
      copyBtn.classList.remove("hidden");
      copyBtn.onclick = function () {
        // نسخ الرقم للحافظة
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(btn.number).then(function () {
            toast.textContent = "تم نسخ الرقم";
          });
        } else {
          // بديل بسيط للمتصفحات القديمة
          var temp = document.createElement("input");
          temp.value = btn.number;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
          toast.textContent = "تم نسخ الرقم";
        }
      };
    } else {
      numberEl.classList.add("hidden");
      copyBtn.classList.add("hidden");
    }

    toast.textContent = "";
    backdrop.classList.add("open");
  }

  function closePaymentModal() {
    var backdrop = document.getElementById("payment-modal");
    backdrop.classList.remove("open");
  }

  // رسم الصفحة من window.SHOP
  function renderShop(shop) {
    var colors = shop.colors || {};
    document.documentElement.style.setProperty("--bg", colors.background || "#f4f7f5");
    document.documentElement.style.setProperty("--btn", colors.button || "#2f5d50");
    document.documentElement.style.setProperty("--text", colors.text || "#1a2e28");

    document.title = shop.name || "روابط المحل";
    var theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.setAttribute("content", colors.button || "#2f5d50");

    var buttonsHtml = (shop.buttons || [])
      .map(function (btn, index) {
        var icon = (window.SHOP_ICONS && window.SHOP_ICONS[btn.type]) || window.SHOP_ICONS.website;
        var label = btn.label || btn.type;
        if (btn.type === "payment") {
          return (
            '<button type="button" class="link-btn" data-payment-index="' +
            index +
            '">' +
            icon +
            "<span>" +
            label +
            "</span></button>"
          );
        }
        return (
          '<a class="link-btn" href="' +
          normalizeUrl(btn) +
          '" target="_blank" rel="noopener">' +
          icon +
          "<span>" +
          label +
          "</span></a>"
        );
      })
      .join("");

    var footerLink = shop.footerLink || "https://alfaiq.systems";
    var logo = shop.logo
      ? '<img class="logo" src="' + shop.logo + '" alt="شعار ' + (shop.name || "") + '">'
      : "";

    root.innerHTML =
      '<div class="page">' +
      '<header class="header">' +
      logo +
      '<h1 class="shop-name">' +
      (shop.name || "") +
      "</h1>" +
      '<p class="tagline">' +
      (shop.tagline || "") +
      "</p>" +
      "</header>" +
      '<main class="buttons">' +
      buttonsHtml +
      "</main>" +
      '<footer class="footer">تصميم <a href="' +
      footerLink +
      '" target="_blank" rel="noopener">ALFAIQ SYSTEMS</a></footer>' +
      "</div>" +
      '<div id="payment-modal" class="modal-backdrop" role="dialog" aria-modal="true">' +
      '<div class="modal">' +
      "<h2>الدفع</h2>" +
      '<img id="payment-image" src="" alt="صورة الدفع">' +
      '<p id="payment-number"></p>' +
      '<div class="modal-actions">' +
      '<button type="button" class="btn-copy" id="copy-number">نسخ الرقم</button>' +
      '<button type="button" class="btn-close" id="close-payment">إغلاق</button>' +
      "</div>" +
      '<div class="copy-toast" id="copy-toast"></div>' +
      "</div>" +
      "</div>";

    // ربط أزرار الدفع
    root.querySelectorAll("[data-payment-index]").forEach(function (el) {
      el.addEventListener("click", function () {
        var i = Number(el.getAttribute("data-payment-index"));
        openPaymentModal(shop.buttons[i]);
      });
    });

    document.getElementById("close-payment").addEventListener("click", closePaymentModal);
    document.getElementById("payment-modal").addEventListener("click", function (e) {
      if (e.target.id === "payment-modal") closePaymentModal();
    });
  }

  // البداية: تحميل ملف المحل عبر وسم script (بدون fetch)
  var shopId = getShopId();
  if (!shopId) {
    showError(
      "لم يتم تحديد المحل",
      "أضف اسم المحل في الرابط مثل: index.html?shop=cafe-nour"
    );
    return;
  }

  // حماية بسيطة من مسارات غير متوقعة
  if (!/^[a-z0-9_-]+$/i.test(shopId)) {
    showError("رابط غير صالح", "اسم المحل يحتوي على رموز غير مسموحة.");
    return;
  }

  var script = document.createElement("script");
  script.src = "shops/" + shopId + ".js";
  script.onload = function () {
    if (!window.SHOP) {
      showError("تعذر تحميل المحل", "الملف موجود لكن بيانات المحل غير مكتملة.");
      return;
    }
    renderShop(window.SHOP);
  };
  script.onerror = function () {
    showError(
      "المحلة غير موجودة",
      "لم نجد ملف المحل: shops/" + shopId + ".js — تأكد من الاسم أو أنشئ الملف من صفحة الإدارة."
    );
  };
  document.head.appendChild(script);
})();

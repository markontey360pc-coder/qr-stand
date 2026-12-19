// بناء صفحة روابط المحل بعد تحميل ملف shops/<id>.js

(function () {
  var root = document.getElementById("app");

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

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
      escapeHtml(title) +
      "</h1>" +
      "<p>" +
      escapeHtml(message) +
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

  // الزر يظهر ما لم يُخفَ صراحة
  function isVisible(btn) {
    return btn && btn.visible !== false;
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
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(btn.number).then(function () {
            toast.textContent = "تم نسخ الرقم";
          });
        } else {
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
    if (backdrop) backdrop.classList.remove("open");
  }

  // فيديو إعلان عند فتح الصفحة (اختياري)
  function showAdVideo(src) {
    if (!src) return;

    var overlay = document.createElement("div");
    overlay.className = "ad-overlay";
    overlay.id = "ad-overlay";
    overlay.innerHTML =
      '<video id="ad-video" playsinline muted autoplay></video>' +
      '<div class="ad-controls">' +
      '<button type="button" id="ad-unmute">تشغيل الصوت</button>' +
      '<button type="button" id="ad-skip">تخطي</button>' +
      "</div>";
    document.body.appendChild(overlay);

    var video = document.getElementById("ad-video");
    video.src = src;
    video.muted = true;
    video.setAttribute("playsinline", "");
    var playPromise = video.play();
    if (playPromise && playPromise.catch) {
      playPromise.catch(function () {
        // إن منع المتصفح التشغيل ننتقل للروابط
        closeAd();
      });
    }

    function closeAd() {
      try {
        video.pause();
      } catch (e) {}
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }

    document.getElementById("ad-unmute").onclick = function () {
      video.muted = false;
      video.play();
      this.textContent = "الصوت يعمل";
    };
    document.getElementById("ad-skip").onclick = closeAd;
    video.addEventListener("ended", closeAd);
  }

  // رسم الصفحة من window.SHOP
  function renderShop(shop) {
    var colors = shop.colors || {};
    document.documentElement.style.setProperty("--bg", colors.background || "#f4f7f5");
    document.documentElement.style.setProperty("--btn", colors.button || "#2f5d50");
    document.documentElement.style.setProperty("--text", colors.text || "#1a2e28");

    // شكل الأزرار: soft / outline / flat / square — والقديم يبقى soft
    var styleName = shop.buttonStyle || "soft";
    if (styleName !== "outline" && styleName !== "flat" && styleName !== "square") {
      styleName = "soft";
    }
    // حجم الأزرار: small / medium / large — والقديم يبقى medium
    var sizeName = shop.buttonSize || "medium";
    if (sizeName !== "small" && sizeName !== "large") sizeName = "medium";
    document.body.className = "btn-style-" + styleName + " btn-size-" + sizeName;

    document.title = shop.name || "روابط المحل";
    var theme = document.querySelector('meta[name="theme-color"]');
    if (theme) theme.setAttribute("content", colors.button || "#2f5d50");

    var buttonsHtml = (shop.buttons || [])
      .map(function (btn, index) {
        if (!isVisible(btn)) return "";
        var icon = window.shopIconHtml ? window.shopIconHtml(btn) : "";
        var label = escapeHtml(btn.label || btn.type);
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
          escapeHtml(normalizeUrl(btn)) +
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
      ? '<img class="logo" src="' + escapeHtml(shop.logo) + '" alt="شعار ' + escapeHtml(shop.name || "") + '">'
      : "";

    root.innerHTML =
      '<div class="page">' +
      '<header class="header">' +
      logo +
      '<h1 class="shop-name">' +
      escapeHtml(shop.name || "") +
      "</h1>" +
      '<p class="tagline">' +
      escapeHtml(shop.tagline || "") +
      "</p>" +
      "</header>" +
      '<main class="buttons">' +
      buttonsHtml +
      "</main>" +
      '<footer class="footer">تصميم <a href="' +
      escapeHtml(footerLink) +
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

    // الفيديو بعد بناء الصفحة — في المعاينة نتخطاه حتى لا يعيد التشغيل مع كل تعديل
    if (!window.SHOP_PREVIEW) {
      var videoSrc = "";
      if (typeof shop.video === "string") videoSrc = shop.video;
      else if (shop.video && shop.video.src) videoSrc = shop.video.src;
      if (videoSrc) showAdVideo(videoSrc);
    }
  }

  function afterLoad() {
    if (!window.SHOP) {
      showError("تعذر تحميل المحل", "الملف موجود لكن بيانات المحل غير مكتملة.");
      return;
    }
    renderShop(window.SHOP);
  }

  // معاينة الإدارة: البيانات جاهزة مسبقًا
  if (window.SHOP_PREVIEW && window.SHOP) {
    afterLoad();
    return;
  }

  var shopId = getShopId();
  if (!shopId) {
    showError(
      "لم يتم تحديد المحل",
      "أضف اسم المحل في الرابط مثل: index.html?shop=cafe-nour"
    );
    return;
  }

  if (!/^[a-z0-9_-]+$/i.test(shopId)) {
    showError("رابط غير صالح", "اسم المحل يحتوي على رموز غير مسموحة.");
    return;
  }

  var script = document.createElement("script");
  script.src = "shops/" + shopId + ".js";
  script.onload = afterLoad;
  script.onerror = function () {
    showError(
      "المحلة غير موجودة",
      "لم نجد ملف المحل: shops/" + shopId + ".js — تأكد من الاسم أو أنشئ الملف من صفحة الإدارة."
    );
  };
  document.head.appendChild(script);
})();

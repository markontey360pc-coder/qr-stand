// أيقونات SVG يمكن اختيارها لكل زر
window.SHOP_ICONS = {
  facebook:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1z"/></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm5.2-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1zM12 9.5A2.5 2.5 0 1 1 9.5 12 2.5 2.5 0 0 1 12 9.5z"/></svg>',
  tiktok:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 3c.4 2.2 1.8 3.8 4 4.2v2.6c-1.5-.1-2.8-.6-4-1.4v5.8a5.4 5.4 0 1 1-5.4-5.4c.3 0 .6 0 .9.1v2.7a2.7 2.7 0 1 0 1.8 2.6V3h2.7z"/></svg>',
  whatsapp:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3zm0 2a7 7 0 0 1 5.8 10.9l-.3.4.5 1.9-2-.5-.4.2A7 7 0 1 1 12 5zm3.8 9.5c-.2-.1-1.2-.6-1.4-.7s-.3-.1-.5.1-.5.7-.7.8-.4.2-.7 0a5.7 5.7 0 0 1-1.7-1.1 6.3 6.3 0 0 1-1.2-1.5c-.1-.3 0-.4.1-.6l.3-.4.1-.3a.6.6 0 0 0 0-.5c0-.1-.5-1.2-.7-1.6s-.4-.4-.5-.4h-.4a.8.8 0 0 0-.6.3 2.4 2.4 0 0 0-.8 1.8 4.2 4.2 0 0 0 .9 2.2 9.6 9.6 0 0 0 3.7 3.3 4.4 4.4 0 0 0 2.4.6 2.1 2.1 0 0 0 1.4-.9 1.7 1.7 0 0 0 .1-.9c-.1-.1-.2-.2-.4-.3z"/></svg>',
  maps:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a7 7 0 0 0-7 7c0 5.2 7 11 7 11s7-5.8 7-11a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 10 2.5 2.5 0 0 1 12 12.5z"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l1 5-2 1a12 12 0 0 0 5 5l1-2 5 1v3a2 2 0 0 1-2 2A14 14 0 0 1 5 5a2 2 0 0 1 2-2z"/></svg>',
  menu:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h14v2H5V5zm0 6h14v2H5v-2zm0 6h14v2H5v-2z"/></svg>',
  website:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 2a7 7 0 0 1 6.7 5H14a18 18 0 0 0-1.3-4.4A7 7 0 0 1 12 5zm-1.2.6A16 16 0 0 0 9.5 10H5.3a7 7 0 0 1 5.5-4.4zM5.3 12h4.2a18 18 0 0 0 .4 4H5.7A7 7 0 0 1 5.3 12zm1.7 5.7H9.5a16 16 0 0 0 1.3 3.7A7 7 0 0 1 7 17.7zM12 19a18 18 0 0 1 1.3-4h3.4A7 7 0 0 1 12 19zm4.7-5h-3.4a18 18 0 0 0-.4-4h4.2a7 7 0 0 1-.4 4zm.6-5H14.5A16 16 0 0 0 13.2 5.6 7 7 0 0 1 17.3 9z"/></svg>',
  payment:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zm2 0v2h14V7H5zm0 5v5h14v-5H5z"/></svg>',
  link:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.6 13.4a4 4 0 0 1 0-5.6l2.1-2.1a4 4 0 1 1 5.6 5.6l-1.2 1.2-1.4-1.4 1.2-1.2a2 2 0 1 0-2.8-2.8l-2.1 2.1a2 2 0 0 0 0 2.8l-1.4 1.4zm2.8-2.8a4 4 0 0 1 0 5.6l-2.1 2.1a4 4 0 1 1-5.6-5.6l1.2-1.2 1.4 1.4-1.2 1.2a2 2 0 1 0 2.8 2.8l2.1-2.1a2 2 0 0 0 0-2.8l1.4-1.4z"/></svg>',
  star:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.9 7.2 18.5l.9-5.4L4.2 9.3l5.4-.8L12 3.6z"/></svg>',
  clock:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm1 9.4V7h-2v6.2l4.2 2.5 1-1.7L13 12.4z"/></svg>',
  mail:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 3.2V17h16V8.2l-8 5-8-5zM5.2 7l6.8 4.2L18.8 7H5.2z"/></svg>',
  home:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l9 8h-3v8h-5v-5H11v5H6v-8H3l9-8z"/></svg>',
  cart:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h14l-1.6 8H9.2L7 6zm0 0L6 3H3v2h2l2.4 11H19v-2H8.8L8.4 12H20L22 6H7zm3 13a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>',
  info:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm1 13h-2v-6h2v6zm0-8h-2V6h2v2z"/></svg>',
  camera:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l1.2-2h3.6L15 6h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4zm3 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4z"/></svg>'
};

// أسماء عربية لاختيار الأيقونة في صفحة الإدارة
window.SHOP_ICON_LIST = [
  { id: "whatsapp", name: "واتساب" },
  { id: "instagram", name: "إنستغرام" },
  { id: "facebook", name: "فيسبوك" },
  { id: "tiktok", name: "تيك توك" },
  { id: "maps", name: "خريطة" },
  { id: "phone", name: "هاتف" },
  { id: "menu", name: "منيو" },
  { id: "website", name: "موقع" },
  { id: "payment", name: "دفع" },
  { id: "link", name: "رابط" },
  { id: "star", name: "نجمة" },
  { id: "clock", name: "ساعة" },
  { id: "mail", name: "بريد" },
  { id: "home", name: "منزل" },
  { id: "cart", name: "سلة" },
  { id: "info", name: "معلومة" },
  { id: "camera", name: "كاميرا" }
];

// الأيقونة الافتراضية حسب نوع الزر
window.SHOP_DEFAULT_ICONS = {
  facebook: "facebook",
  instagram: "instagram",
  tiktok: "tiktok",
  whatsapp: "whatsapp",
  maps: "maps",
  phone: "phone",
  menu: "menu",
  website: "website",
  payment: "payment",
  link: "link"
};

// جلب شكل الأيقونة: صورة مخصصة أو SVG
window.shopIconHtml = function (btn) {
  if (btn && btn.iconImage) {
    return '<img class="btn-icon-img" src="' + String(btn.iconImage).replace(/"/g, "") + '" alt="">';
  }
  var key =
    (btn && btn.icon) ||
    (window.SHOP_DEFAULT_ICONS && window.SHOP_DEFAULT_ICONS[btn && btn.type]) ||
    "link";
  return (window.SHOP_ICONS && window.SHOP_ICONS[key]) || window.SHOP_ICONS.link;
};

// بيانات محل تجريبي: مقهى نور
// الحقول الجديدة اختيارية — الملف القديم يعمل كما هو
window.SHOP = {
  name: "مقهى نور",
  tagline: "قهوة طازجة وأجواء هادئة",
  logo: "assets/logo-cafe-nour.svg",
  footerLink: "https://alfaiq.systems",
  // شكل الأزرار: soft أو outline أو flat أو square
  buttonStyle: "soft",
  // حجم الأزرار: small أو medium أو large
  buttonSize: "medium",
  // فيديو إعلان قصير عند فتح الصفحة (احذفه إن لم ترد)
  video: "assets/ad-cafe-nour.mp4",
  colors: {
    background: "#f4f7f5",
    button: "#2f5d50",
    text: "#1a2e28"
  },
  buttons: [
    {
      type: "whatsapp",
      label: "واتساب",
      url: "https://wa.me/201000000000"
    },
    {
      type: "instagram",
      label: "إنستغرام",
      url: "https://instagram.com/"
    },
    {
      type: "facebook",
      label: "فيسبوك",
      url: "https://facebook.com/",
      // إخفاء الزر دون حذفه
      visible: false
    },
    {
      type: "tiktok",
      label: "تيك توك",
      url: "https://tiktok.com/"
    },
    {
      type: "maps",
      label: "الموقع على الخريطة",
      url: "https://maps.google.com/"
    },
    {
      type: "phone",
      label: "اتصل بنا",
      url: "tel:+201000000000"
    },
    {
      type: "menu",
      label: "المنيو",
      url: "https://example.com/menu",
      // أيقونة مختلفة عن الافتراضي
      icon: "star"
    },
    {
      type: "link",
      label: "عروض اليوم",
      url: "https://example.com/offers",
      icon: "cart"
    },
    {
      type: "payment",
      label: "الدفع",
      image: "assets/payment-cafe-nour.svg",
      number: "01000000000"
    }
  ]
};

// ============================================================
// إعدادات الموقع الافتراضية
// بعد ربط Supabase، صاحبة الموقع تقدر تعدّل الاسم ورقم الواتساب
// وطرق الدفع والأسعار كلها من لوحة التحكم، من غير ما تلمس الملف ده.
// ============================================================
window.STORE_CONFIG = {
  storeName: "دينا ستور",
  storeTagline: "الشحن شغال جميع الألعاب أونلاين — ببجي وفري فاير وفيفا وروبلوكس وغيرهم كتير، وخدمات السوشيال ميديا كمان.",
  whatsappNumber: "201096824033",
  telegramUrl: "https://t.me/Dina_store8",
  facebookUrl: "https://www.facebook.com/dina.m.hamed.359116",
  tiktokUrl: "https://www.tiktok.com/@dinaahmedofficial",

  // المطور (بيظهر في آخر الموقع)
  developerName: "Eng. Mohamed Mustafa",
  developerWhatsapp: "201020689237",
  paymentMethods: ["فودافون كاش", "إنستاباي", "أورانج كاش", "اتصالات كاش"],

  // شريط إعلان العروض (بيتعدّل من لوحة التحكم)
  announcement: {
    enabled: true,
    title: "💜 الشحن شغال جميع الألعاب أونلاين ⚡",
    text: "فري فاير وببجي وفيفا وبيس وروبلوكس وكلاش وعملات تيك توك وخدمات سوشيال ميديا — وأي لعبة أو تطبيق حابب تشحنه متاح بإذن الله.",
    buttonText: "شوف العروض",
    endsAt: ""   // تاريخ انتهاء العرض اختياري، مثال: 2027-01-07T23:59
  },

  // الألعاب اللي الموقع بيشحنها (بتتعدّل من لوحة التحكم)
  defaultGames: [
    { id: "pubg-global", name: "ببجي موبايل العالمية", icon: "🎮", active: true, sort_order: 1 },
    { id: "pubg-korean", name: "ببجي الكورية", icon: "🇰🇷", active: true, sort_order: 2 },
    { id: "free-fire", name: "فري فاير", icon: "🔥", active: true, sort_order: 3 },
    { id: "pubg-lite", name: "ببجي لايت", icon: "🪂", active: true, sort_order: 4 },
    { id: "fifa", name: "فيفا", icon: "⚽", active: true, sort_order: 5 },
    { id: "pes", name: "بيس", icon: "🏟️", active: true, sort_order: 6 },
    { id: "roblox", name: "روبلوكس", icon: "🧱", active: true, sort_order: 7 },
    { id: "stumble-guys", name: "ستامبل جايز", icon: "🏃", active: true, sort_order: 8 },
    { id: "clash-of-clans", name: "كلاش أوف كلانس", icon: "🏰", active: true, sort_order: 9 },
    { id: "clash-royale", name: "كلاش رويال", icon: "👑", active: true, sort_order: 10 },
    { id: "dream-league", name: "دريم ليجا", icon: "🥅", active: true, sort_order: 11 },
    { id: "intiqam-alsalatin", name: "انتقام السلاطين", icon: "⚔️", active: true, sort_order: 12 },
    { id: "tahadi-almolouk", name: "تحدي الملوك", icon: "♟️", active: true, sort_order: 13 },
    { id: "lords-mobile", name: "لوردس موبايل", icon: "🛡️", active: true, sort_order: 14 },
    { id: "apex-legends", name: "أبيكس ليجندز", icon: "🎯", active: true, sort_order: 15 },
    { id: "almudarib-alafdal", name: "المدرب الأفضل", icon: "📋", active: true, sort_order: 16 },
    { id: "tiktok-coins", name: "عملات تيك توك", icon: "🎵", active: true, sort_order: 17 },
    { id: "yalla-ludo", name: "يلا لودو", icon: "🎲", active: true, sort_order: 18 },
    { id: "social-services", name: "خدمات السوشيال ميديا", icon: "📱", active: true, sort_order: 19 },
    { id: "mobile-legends", name: "موبايل ليجند", icon: "💎", active: true, sort_order: 20 },
    { id: "other-games", name: "لعبة أو تطبيق تاني", icon: "✨", active: true, sort_order: 21 }
  ],

  categories: [
    { id: "uc", label: "شدات UC" },
    { id: "prime", label: "عروض البرايم" },
    { id: "prosperity", label: "عروض الازدهار" },
    { id: "prize-path", label: "طريق الجائزة" },
    { id: "special", label: "عروض خاصة" },
    { id: "diamonds", label: "جواهر" },
    { id: "robux", label: "روبوكس" },
    { id: "subscriptions", label: "اشتراكات" }
  ],
  methods: [
    { id: "id", label: "بالـ ID" },
    { id: "qr", label: "بالأكونت QR" },
    { id: "account", label: "بالأكونت" },
    { id: "username", label: "باسم المستخدم" },
    { id: "gift", label: "إرسال للعميل" }
  ],

  // ----------------------------------------------------------
  // ربط Supabase (لوحة التحكم الحقيقية)
  // سيبهم فاضيين والموقع هيشتغل في وضع تجريبي. أول ما تحط
  // القيم دي، لوحة التحكم هتبقى حقيقية والتعديلات هتوصل
  // لكل الزوار. القيم من Supabase: Project Settings > API
  // ----------------------------------------------------------
  supabaseUrl: "https://pxtmmnxnfuujyatuojap.supabase.co",
  supabaseAnonKey: "sb_publishable_rgDoipoG0WS9xlh2fkTPaA_vpQrzmSr",

  // أسعار دينا ستور الحالية (بتظهر قبل ربط Supabase)
  defaultOffers: [
    {"id": "id-60", "game": "pubg-global", "category": "uc", "method": "id", "title": "60 شدة", "details": "", "uc": 60, "bonus": 0, "price": 60, "old_price": null, "badge": "", "active": true, "sort_order": 1},
    {"id": "id-120", "game": "pubg-global", "category": "uc", "method": "id", "title": "120 شدة", "details": "", "uc": 120, "bonus": 0, "price": 120, "old_price": null, "badge": "", "active": true, "sort_order": 2},
    {"id": "id-325", "game": "pubg-global", "category": "uc", "method": "id", "title": "325 شدة", "details": "", "uc": 325, "bonus": 0, "price": 270, "old_price": null, "badge": "الأكثر مبيعًا", "active": true, "sort_order": 3},
    {"id": "id-385", "game": "pubg-global", "category": "uc", "method": "id", "title": "385 شدة", "details": "", "uc": 385, "bonus": 0, "price": 330, "old_price": null, "badge": "", "active": true, "sort_order": 4},
    {"id": "id-660", "game": "pubg-global", "category": "uc", "method": "id", "title": "660 شدة", "details": "", "uc": 660, "bonus": 0, "price": 520, "old_price": null, "badge": "", "active": true, "sort_order": 5},
    {"id": "id-720", "game": "pubg-global", "category": "uc", "method": "id", "title": "720 شدة", "details": "", "uc": 720, "bonus": 0, "price": 580, "old_price": null, "badge": "", "active": true, "sort_order": 6},
    {"id": "id-985", "game": "pubg-global", "category": "uc", "method": "id", "title": "985 شدة", "details": "", "uc": 985, "bonus": 0, "price": 790, "old_price": null, "badge": "", "active": true, "sort_order": 7},
    {"id": "id-1800", "game": "pubg-global", "category": "uc", "method": "id", "title": "1800 شدة", "details": "", "uc": 1800, "bonus": 0, "price": 1280, "old_price": null, "badge": "", "active": true, "sort_order": 8},
    {"id": "id-3850", "game": "pubg-global", "category": "uc", "method": "id", "title": "3850 شدة", "details": "", "uc": 3850, "bonus": 0, "price": 2550, "old_price": null, "badge": "", "active": true, "sort_order": 9},
    {"id": "id-8100", "game": "pubg-global", "category": "uc", "method": "id", "title": "8100 شدة", "details": "", "uc": 8100, "bonus": 0, "price": 5150, "old_price": null, "badge": "أفضل سعر للشدة", "active": true, "sort_order": 10},
    {"id": "qr-325", "game": "pubg-global", "category": "uc", "method": "qr", "title": "325 يوسي", "details": "", "uc": 325, "bonus": 0, "price": 245, "old_price": 270, "badge": "خصم", "active": true, "sort_order": 11},
    {"id": "qr-385", "game": "pubg-global", "category": "uc", "method": "qr", "title": "385 يوسي", "details": "", "uc": 385, "bonus": 0, "price": 295, "old_price": 330, "badge": "", "active": true, "sort_order": 12},
    {"id": "qr-660", "game": "pubg-global", "category": "uc", "method": "qr", "title": "660 يوسي", "details": "", "uc": 660, "bonus": 0, "price": 475, "old_price": 520, "badge": "", "active": true, "sort_order": 13},
    {"id": "qr-720", "game": "pubg-global", "category": "uc", "method": "qr", "title": "720 يوسي", "details": "", "uc": 720, "bonus": 0, "price": 550, "old_price": 580, "badge": "", "active": true, "sort_order": 14},
    {"id": "qr-985", "game": "pubg-global", "category": "uc", "method": "qr", "title": "985 يوسي", "details": "", "uc": 985, "bonus": 0, "price": 740, "old_price": 790, "badge": "", "active": true, "sort_order": 15},
    {"id": "qr-1320", "game": "pubg-global", "category": "uc", "method": "qr", "title": "1320 يوسي", "details": "", "uc": 1320, "bonus": 0, "price": 970, "old_price": null, "badge": "", "active": true, "sort_order": 16},
    {"id": "qr-1800", "game": "pubg-global", "category": "uc", "method": "qr", "title": "1800 يوسي", "details": "", "uc": 1800, "bonus": 0, "price": 1250, "old_price": 1280, "badge": "", "active": true, "sort_order": 17},
    {"id": "qr-3850", "game": "pubg-global", "category": "uc", "method": "qr", "title": "3850 يوسي", "details": "", "uc": 3850, "bonus": 0, "price": 2350, "old_price": 2550, "badge": "", "active": true, "sort_order": 18},
    {"id": "qr-8100", "game": "pubg-global", "category": "uc", "method": "qr", "title": "8100 يوسي", "details": "", "uc": 8100, "bonus": 0, "price": 4750, "old_price": 5150, "badge": "أكبر خصم", "active": true, "sort_order": 19},
    {"id": "prime-plus", "game": "pubg-global", "category": "prime", "method": "id", "title": "البرايم بلس", "details": "", "uc": 0, "bonus": 0, "price": 490, "old_price": null, "badge": "", "active": true, "sort_order": 20},
    {"id": "prime-normal", "game": "pubg-global", "category": "prime", "method": "id", "title": "البرايم العادي", "details": "", "uc": 0, "bonus": 0, "price": 70, "old_price": null, "badge": "", "active": true, "sort_order": 21},
    {"id": "prime-both", "game": "pubg-global", "category": "prime", "method": "id", "title": "البرايم بلس + العادي", "details": "", "uc": 0, "bonus": 0, "price": 540, "old_price": 560, "badge": "وفّر 20 جنيه", "active": true, "sort_order": 22},
    {"id": "pros-id-1", "game": "pubg-global", "category": "prosperity", "method": "id", "title": "300 شدة + 79 قطعة كريستالة", "details": "", "uc": 300, "bonus": 0, "price": 280, "old_price": null, "badge": "", "active": true, "sort_order": 23},
    {"id": "pros-id-2", "game": "pubg-global", "category": "prosperity", "method": "id", "title": "180 شدة + 9 قطع ماتريال", "details": "", "uc": 180, "bonus": 0, "price": 185, "old_price": null, "badge": "", "active": true, "sort_order": 24},
    {"id": "pros-id-3", "game": "pubg-global", "category": "prosperity", "method": "id", "title": "170 شدة + عملات G", "details": "", "uc": 170, "bonus": 0, "price": 65, "old_price": null, "badge": "", "active": true, "sort_order": 25},
    {"id": "pros-id-4", "game": "pubg-global", "category": "prosperity", "method": "id", "title": "كريستالة مثك", "details": "", "uc": 0, "bonus": 0, "price": 185, "old_price": null, "badge": "", "active": true, "sort_order": 26},
    {"id": "pros-qr-1", "game": "pubg-global", "category": "prosperity", "method": "qr", "title": "300 شدة + 79 قطعة كريستالة", "details": "", "uc": 300, "bonus": 0, "price": 250, "old_price": 280, "badge": "خصم", "active": true, "sort_order": 27},
    {"id": "pros-qr-2", "game": "pubg-global", "category": "prosperity", "method": "qr", "title": "180 شدة + 9 قطع ماتريال", "details": "", "uc": 180, "bonus": 0, "price": 170, "old_price": 185, "badge": "", "active": true, "sort_order": 28},
    {"id": "pros-qr-3", "game": "pubg-global", "category": "prosperity", "method": "qr", "title": "170 شدة + عملات G", "details": "", "uc": 170, "bonus": 0, "price": 65, "old_price": null, "badge": "", "active": true, "sort_order": 29},
    {"id": "pros-qr-4", "game": "pubg-global", "category": "prosperity", "method": "qr", "title": "كريستالة مثك", "details": "", "uc": 0, "bonus": 0, "price": 170, "old_price": 185, "badge": "", "active": true, "sort_order": 30},
    {"id": "prize-path-1", "game": "pubg-global", "category": "prize-path", "method": "gift", "title": "طريق الجائزة", "details": "بيتوفر كل فترة وبيتبعت للعميل — السعر ممكن يتغير حسب الفترة", "uc": 0, "bonus": 0, "price": 270, "old_price": null, "badge": "لفترة محدودة", "active": true, "sort_order": 31},
    {"id": "kr-id-60", "game": "pubg-korean", "category": "uc", "method": "id", "title": "60 شدة", "details": "", "uc": 60, "bonus": 0, "price": 70, "old_price": null, "badge": "", "active": true, "sort_order": 101},
    {"id": "kr-id-120", "game": "pubg-korean", "category": "uc", "method": "id", "title": "120 شدة", "details": "", "uc": 120, "bonus": 0, "price": 140, "old_price": null, "badge": "", "active": true, "sort_order": 102},
    {"id": "kr-id-195", "game": "pubg-korean", "category": "uc", "method": "id", "title": "195 شدة", "details": "", "uc": 195, "bonus": 0, "price": 185, "old_price": null, "badge": "", "active": true, "sort_order": 103},
    {"id": "kr-id-390", "game": "pubg-korean", "category": "uc", "method": "id", "title": "390 شدة", "details": "", "uc": 390, "bonus": 0, "price": 365, "old_price": null, "badge": "", "active": true, "sort_order": 104},
    {"id": "kr-id-680", "game": "pubg-korean", "category": "uc", "method": "id", "title": "680 شدة", "details": "", "uc": 680, "bonus": 0, "price": 550, "old_price": null, "badge": "", "active": true, "sort_order": 105},
    {"id": "kr-id-1850", "game": "pubg-korean", "category": "uc", "method": "id", "title": "1850 شدة", "details": "", "uc": 1850, "bonus": 0, "price": 1350, "old_price": null, "badge": "", "active": true, "sort_order": 106},
    {"id": "kr-id-3950", "game": "pubg-korean", "category": "uc", "method": "id", "title": "3950 شدة", "details": "", "uc": 3950, "bonus": 0, "price": 2600, "old_price": null, "badge": "", "active": true, "sort_order": 107},
    {"id": "kr-id-8300", "game": "pubg-korean", "category": "uc", "method": "id", "title": "8300 شدة", "details": "", "uc": 8300, "bonus": 0, "price": 5000, "old_price": null, "badge": "", "active": true, "sort_order": 108},
    {"id": "kr-pros-1", "game": "pubg-korean", "category": "prosperity", "method": "account", "title": "الازدهار الأول", "details": "شحن عن طريق الأكونت (جوجل / فيسبوك / تويتر)", "uc": 0, "bonus": 0, "price": 70, "old_price": null, "badge": "", "active": true, "sort_order": 111},
    {"id": "kr-pros-2", "game": "pubg-korean", "category": "prosperity", "method": "account", "title": "الازدهار الثاني", "details": "شحن عن طريق الأكونت (جوجل / فيسبوك / تويتر)", "uc": 0, "bonus": 0, "price": 190, "old_price": null, "badge": "", "active": true, "sort_order": 112},
    {"id": "kr-pros-3", "game": "pubg-korean", "category": "prosperity", "method": "account", "title": "الازدهار الثالث", "details": "شحن عن طريق الأكونت (جوجل / فيسبوك / تويتر)", "uc": 0, "bonus": 0, "price": 270, "old_price": null, "badge": "", "active": true, "sort_order": 113},
    {"id": "special-370-650", "game": "pubg-global", "category": "special", "method": "account", "title": "من 370 إلى 650 يوسي", "details": "الشحنات بتتحسب في عرض الشراء 300 / 600. اليوسي الزيادة حسب حظ الأكونت، وملوش علاقة بيوسي عرض الشراء. متاح التكرار شحنة كل يوم، ومتكنش شاحن لنفسك قبلها بـ24 ساعة عشان تستفيد بالزيادة. ممنوع الاستعجال.", "uc": 0, "bonus": 0, "price": 280, "old_price": null, "badge": "عرض خاص 🔥", "active": true, "sort_order": -10},
    {"id": "special-750-1100", "game": "pubg-global", "category": "special", "method": "account", "title": "من 750 إلى 1100 يوسي", "details": "الشحنات بتتحسب في عرض الشراء 300 / 600. اليوسي الزيادة حسب حظ الأكونت، وملوش علاقة بيوسي عرض الشراء. متاح التكرار شحنة كل يوم، ومتكنش شاحن لنفسك قبلها بـ24 ساعة عشان تستفيد بالزيادة. ممنوع الاستعجال.", "uc": 0, "bonus": 0, "price": 520, "old_price": null, "badge": "عرض خاص 🔥", "active": true, "sort_order": -9},
    {"id": "special-2000-3000", "game": "pubg-global", "category": "special", "method": "account", "title": "من 2000 إلى 3000 يوسي", "details": "الشحنات بتتحسب في عرض الشراء 1500 / 3000 / 6000 / 12000 / 18000. اليوسي الزيادة حسب حظ الأكونت، وملوش علاقة بيوسي عرض الشراء. متاح التكرار شحنة كل يوم، ومتكنش شاحن لنفسك قبلها بـ24 ساعة عشان تستفيد بالزيادة. ممنوع الاستعجال.", "uc": 0, "bonus": 0, "price": 1400, "old_price": null, "badge": "عرض خاص 🔥", "active": true, "sort_order": -8},
    {"id": "special-4300-6000", "game": "pubg-global", "category": "special", "method": "account", "title": "من 4300 إلى 6000 يوسي", "details": "الشحنات بتتحسب في عرض الشراء 1500 / 3000 / 6000 / 12000 / 18000. اليوسي الزيادة حسب حظ الأكونت، وملوش علاقة بيوسي عرض الشراء. متاح التكرار شحنة كل يوم، ومتكنش شاحن لنفسك قبلها بـ24 ساعة عشان تستفيد بالزيادة. ممنوع الاستعجال.", "uc": 0, "bonus": 0, "price": 2550, "old_price": null, "badge": "عرض خاص 🔥", "active": true, "sort_order": -7},
    {"id": "special-9000-13000", "game": "pubg-global", "category": "special", "method": "account", "title": "من 9000 إلى 13000 يوسي", "details": "الشحنات بتتحسب في عرض الشراء 1500 / 3000 / 6000 / 12000 / 18000. اليوسي الزيادة حسب حظ الأكونت، وملوش علاقة بيوسي عرض الشراء. متاح التكرار شحنة كل يوم، ومتكنش شاحن لنفسك قبلها بـ24 ساعة عشان تستفيد بالزيادة. ممنوع الاستعجال.", "uc": 0, "bonus": 0, "price": 5100, "old_price": null, "badge": "عرض خاص 🔥", "active": true, "sort_order": -6},
    {"id": "special-17000-20000", "game": "pubg-global", "category": "special", "method": "account", "title": "من 17000 إلى 20000 يوسي", "details": "الشحنات بتتحسب في عرض الشراء 1500 / 3000 / 6000 / 12000 / 18000. اليوسي الزيادة حسب حظ الأكونت، وملوش علاقة بيوسي عرض الشراء. متاح التكرار شحنة كل يوم، ومتكنش شاحن لنفسك قبلها بـ24 ساعة عشان تستفيد بالزيادة. ممنوع الاستعجال.", "uc": 0, "bonus": 0, "price": 10200, "old_price": null, "badge": "عرض خاص 🔥", "active": true, "sort_order": -5},
    {"id": "special-25000-27000", "game": "pubg-global", "category": "special", "method": "account", "title": "من 25000 إلى 27000 يوسي", "details": "الشحنات بتتحسب في عرض الشراء 1500 / 3000 / 6000 / 12000 / 18000. اليوسي الزيادة حسب حظ الأكونت، وملوش علاقة بيوسي عرض الشراء. متاح التكرار شحنة كل يوم، ومتكنش شاحن لنفسك قبلها بـ24 ساعة عشان تستفيد بالزيادة. ممنوع الاستعجال.", "uc": 0, "bonus": 0, "price": 15100, "old_price": null, "badge": "عرض خاص 🔥", "active": true, "sort_order": -4},
    {"id": "gift-325", "game": "pubg-global", "category": "special", "method": "account", "title": "325 يوسي — هدايا الشراء", "details": "بمناسبة إن هدايا الشراء قربت تخلص، الحقوا العرض قبل ما يفوتكم. ممنوع الاستعجال.", "uc": 325, "bonus": 0, "price": 220, "old_price": null, "badge": "قرب يخلص ⏰", "active": true, "sort_order": -3},
    {"id": "gift-660", "game": "pubg-global", "category": "special", "method": "account", "title": "660 يوسي — هدايا الشراء", "details": "بمناسبة إن هدايا الشراء قربت تخلص، الحقوا العرض قبل ما يفوتكم. ممنوع الاستعجال.", "uc": 660, "bonus": 0, "price": 435, "old_price": null, "badge": "قرب يخلص ⏰", "active": true, "sort_order": -2},
    {"id": "gift-975", "game": "pubg-global", "category": "special", "method": "account", "title": "975 يوسي — هدايا الشراء", "details": "بمناسبة إن هدايا الشراء قربت تخلص، الحقوا العرض قبل ما يفوتكم. ممنوع الاستعجال.", "uc": 975, "bonus": 0, "price": 645, "old_price": null, "badge": "قرب يخلص ⏰", "active": true, "sort_order": -1},
    {"id": "ff-100", "game": "free-fire", "category": "diamonds", "method": "id", "title": "100 جوهرة 💎", "details": "", "uc": 0, "bonus": 0, "price": 70, "old_price": null, "badge": "", "active": true, "sort_order": 201},
    {"id": "ff-210", "game": "free-fire", "category": "diamonds", "method": "id", "title": "210 جوهرة 💎", "details": "", "uc": 0, "bonus": 0, "price": 150, "old_price": null, "badge": "", "active": true, "sort_order": 202},
    {"id": "ff-530", "game": "free-fire", "category": "diamonds", "method": "id", "title": "530 جوهرة 💎", "details": "", "uc": 0, "bonus": 0, "price": 320, "old_price": null, "badge": "", "active": true, "sort_order": 203},
    {"id": "ff-1080", "game": "free-fire", "category": "diamonds", "method": "id", "title": "1080 جوهرة 💎", "details": "", "uc": 0, "bonus": 0, "price": 650, "old_price": null, "badge": "", "active": true, "sort_order": 204},
    {"id": "ff-2200", "game": "free-fire", "category": "diamonds", "method": "id", "title": "2200 جوهرة 💎", "details": "", "uc": 0, "bonus": 0, "price": 1220, "old_price": null, "badge": "", "active": true, "sort_order": 205},
    {"id": "ml-56", "game": "mobile-legends", "category": "diamonds", "method": "id", "title": "56 جوهرة 💎", "details": "ابعت الـ ID والسيرفر على واتساب", "uc": 0, "bonus": 0, "price": 70, "old_price": null, "badge": "", "active": true, "sort_order": 211},
    {"id": "ml-275", "game": "mobile-legends", "category": "diamonds", "method": "id", "title": "275 جوهرة 💎", "details": "ابعت الـ ID والسيرفر على واتساب", "uc": 0, "bonus": 0, "price": 320, "old_price": null, "badge": "", "active": true, "sort_order": 212},
    {"id": "ml-571", "game": "mobile-legends", "category": "diamonds", "method": "id", "title": "571 جوهرة 💎", "details": "ابعت الـ ID والسيرفر على واتساب", "uc": 0, "bonus": 0, "price": 600, "old_price": null, "badge": "", "active": true, "sort_order": 213},
    {"id": "ml-1167", "game": "mobile-legends", "category": "diamonds", "method": "id", "title": "1167 جوهرة 💎", "details": "ابعت الـ ID والسيرفر على واتساب", "uc": 0, "bonus": 0, "price": 1250, "old_price": null, "badge": "", "active": true, "sort_order": 214},
    {"id": "ml-1783", "game": "mobile-legends", "category": "diamonds", "method": "id", "title": "1783 جوهرة 💎", "details": "ابعت الـ ID والسيرفر على واتساب", "uc": 0, "bonus": 0, "price": 1750, "old_price": null, "badge": "", "active": true, "sort_order": 215},
    {"id": "ml-3005", "game": "mobile-legends", "category": "diamonds", "method": "id", "title": "3005 جوهرة 💎", "details": "ابعت الـ ID والسيرفر على واتساب", "uc": 0, "bonus": 0, "price": 2840, "old_price": null, "badge": "", "active": true, "sort_order": 216},
    {"id": "ml-4007", "game": "mobile-legends", "category": "diamonds", "method": "id", "title": "4007 جوهرة 💎", "details": "ابعت الـ ID والسيرفر على واتساب", "uc": 0, "bonus": 0, "price": 4520, "old_price": null, "badge": "", "active": true, "sort_order": 217},
    {"id": "rbx-40", "game": "roblox", "category": "robux", "method": "username", "title": "40 روبوكس", "details": "ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 35, "old_price": null, "badge": "", "active": true, "sort_order": 221},
    {"id": "rbx-80", "game": "roblox", "category": "robux", "method": "username", "title": "80 روبوكس", "details": "ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 65, "old_price": null, "badge": "", "active": true, "sort_order": 222},
    {"id": "rbx-200", "game": "roblox", "category": "robux", "method": "username", "title": "200 روبوكس", "details": "ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 160, "old_price": null, "badge": "", "active": true, "sort_order": 223},
    {"id": "rbx-400", "game": "roblox", "category": "robux", "method": "username", "title": "400 روبوكس", "details": "ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 300, "old_price": null, "badge": "", "active": true, "sort_order": 224},
    {"id": "rbx-1000", "game": "roblox", "category": "robux", "method": "username", "title": "1000 روبوكس", "details": "ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 550, "old_price": null, "badge": "", "active": true, "sort_order": 225},
    {"id": "rbx-1700", "game": "roblox", "category": "robux", "method": "username", "title": "1700 روبوكس", "details": "ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 1250, "old_price": null, "badge": "", "active": true, "sort_order": 226},
    {"id": "rbx-3150", "game": "roblox", "category": "robux", "method": "username", "title": "3150 روبوكس", "details": "ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 1920, "old_price": null, "badge": "", "active": true, "sort_order": 227},
    {"id": "rbx-4500", "game": "roblox", "category": "robux", "method": "username", "title": "4500 روبوكس", "details": "ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 2720, "old_price": null, "badge": "", "active": true, "sort_order": 228},
    {"id": "rbx-10000", "game": "roblox", "category": "robux", "method": "username", "title": "10000 روبوكس", "details": "ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 5100, "old_price": null, "badge": "", "active": true, "sort_order": 229},
    {"id": "rbx-premium-5", "game": "roblox", "category": "subscriptions", "method": "username", "title": "اشتراك بلس 5 دولار 👑", "details": "Roblox Premium — ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 320, "old_price": null, "badge": "بريميوم 👑", "active": true, "sort_order": 231},
    {"id": "rbx-premium-10", "game": "roblox", "category": "subscriptions", "method": "username", "title": "اشتراك بلس 10 دولار 👑", "details": "Roblox Premium — ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 620, "old_price": null, "badge": "بريميوم 👑", "active": true, "sort_order": 232},
    {"id": "rbx-premium-16", "game": "roblox", "category": "subscriptions", "method": "username", "title": "اشتراك بلس 16 دولار 👑", "details": "Roblox Premium — ابعت اسم المستخدم على واتساب", "uc": 0, "bonus": 0, "price": 1000, "old_price": null, "badge": "بريميوم 👑", "active": true, "sort_order": 233}
  ]
};

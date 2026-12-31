(function () {
  const cfg = window.STORE_CONFIG;
  const banner = document.getElementById("mode-banner");
  const loginBox = document.getElementById("login-box");
  const adminArea = document.getElementById("admin-area");
  const logoutLink = document.getElementById("logout-link");
  const list = document.getElementById("offers-list");
  const empty = document.getElementById("admin-empty");
  const form = document.getElementById("offer-form");
  const formStatus = document.getElementById("form-status");
  const fmt = (n) => Number(n || 0).toLocaleString("ar-EG");
  const categoryLabel = (id) => (cfg.categories.find((c) => c.id === id) || {}).label || id || "";
  const methodLabel = (id) => (cfg.methods.find((m) => m.id === id) || {}).label || id || "";
  let editingId = null;
  let editingGameId = null;
  let offers = [];
  let games = [];
  const gameName = (id) => (games.find((g) => g.id === id) || {}).name || id || "";

  if (window.StoreData.isReal) {
    banner.className = "banner real";
    banner.innerHTML = "✅ <b>الوضع الحقيقي شغال.</b> أي تعديل هنا هيظهر لكل زوار الموقع على طول.";
  } else {
    banner.innerHTML =
      "🧪 <b>ده وضع تجريبي.</b> التعديلات بتتحفظ في متصفحك انت بس عشان تجرّب الشكل، " +
      "ومش هتوصل للزوار. عشان لوحة التحكم تبقى حقيقية، اربط Supabase من ملف <b>config.js</b> " +
      "باتباع خطوات ملف README.";
    document.getElementById("reset-demo-btn").hidden = false;
  }

  function setStatus(el, msg, ok) {
    el.textContent = msg;
    el.className = "status " + (ok ? "ok" : "err");
  }

  async function showAdmin() {
    loginBox.hidden = true;
    adminArea.hidden = false;
    logoutLink.hidden = !window.StoreData.isReal;
    await loadSettings();
    await loadPromos();
    await loadReviews();
    await loadGames();
    await render();
  }

  async function init() {
    if (!window.StoreData.isReal) { showAdmin(); return; }
    const { data } = await window.StoreData.client.auth.getSession();
    if (data.session) showAdmin();
    else { loginBox.hidden = false; adminArea.hidden = true; }
  }

  document.getElementById("login-btn").addEventListener("click", async () => {
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const status = document.getElementById("login-status");
    const { error } = await window.StoreData.client.auth.signInWithPassword({ email, password });
    if (error) setStatus(status, "الدخول فشل: اتأكدي من الإيميل وكلمة السر.", false);
    else showAdmin();
  });

  logoutLink.addEventListener("click", async (e) => {
    e.preventDefault();
    await window.StoreData.client.auth.signOut();
    location.reload();
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    if (confirm("استرجاع الأسعار والإعدادات الأصلية؟ تعديلاتك التجريبية هتتمسح.")) {
      window.StoreData.resetDemo();
      loadSettings();
      render();
    }
  });

  // ---------- إعدادات الموقع ----------
  async function loadSettings() {
    const s = await window.StoreData.getSettings();
    document.getElementById("s-name").value = s.storeName;
    document.getElementById("s-tagline").value = s.tagline;
    document.getElementById("s-whatsapp").value = s.whatsappNumber;
    document.getElementById("s-telegram").value = s.telegramUrl || "";
    document.getElementById("s-facebook").value = s.facebookUrl || "";
    document.getElementById("s-tiktok").value = s.tiktokUrl || "";
    document.getElementById("s-shipping-open").checked = s.shippingOpen !== false;
    document.getElementById("s-shipping-note").value = s.shippingNote || "";
    document.getElementById("s-reviews-enabled").checked = s.reviewsEnabled !== false;
    document.getElementById("s-payments").value = s.paymentMethods.join("\n");
    const a = s.announcement || {};
    document.getElementById("s-ann-enabled").checked = Boolean(a.enabled);
    document.getElementById("s-ann-title").value = a.title || "";
    document.getElementById("s-ann-text").value = a.text || "";
    document.getElementById("s-ann-button").value = a.buttonText || "";
    document.getElementById("s-ann-ends").value = a.endsAt ? String(a.endsAt).slice(0, 16) : "";
  }

  document.getElementById("settings-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("settings-status");
    const whatsapp = document.getElementById("s-whatsapp").value.replace(/[^\d]/g, "");
    if (!/^\d{10,15}$/.test(whatsapp)) {
      setStatus(status, "رقم الواتساب لازم يكون أرقام بصيغة دولية، مثال: 2010xxxxxxxx", false);
      return;
    }
    const payments = document.getElementById("s-payments").value
      .split("\n").map((x) => x.trim()).filter(Boolean);
    try {
      await window.StoreData.saveSettings({
        storeName: document.getElementById("s-name").value.trim() || cfg.storeName,
        tagline: document.getElementById("s-tagline").value.trim(),
        whatsappNumber: whatsapp,
        telegramUrl: document.getElementById("s-telegram").value.trim(),
        facebookUrl: document.getElementById("s-facebook").value.trim(),
        tiktokUrl: document.getElementById("s-tiktok").value.trim(),
        shippingOpen: document.getElementById("s-shipping-open").checked,
        shippingNote: document.getElementById("s-shipping-note").value.trim(),
        reviewsEnabled: document.getElementById("s-reviews-enabled").checked,
        paymentMethods: payments.length ? payments : [...cfg.paymentMethods],
        announcement: {
          enabled: document.getElementById("s-ann-enabled").checked,
          title: document.getElementById("s-ann-title").value.trim(),
          text: document.getElementById("s-ann-text").value.trim(),
          buttonText: document.getElementById("s-ann-button").value.trim() || "شوف العروض",
          endsAt: document.getElementById("s-ann-ends").value || ""
        }
      });
      setStatus(status, "اتحفظت الإعدادات ✅", true);
    } catch (err) {
      console.error(err);
      setStatus(status, "الحفظ فشل. اتأكدي إنك مسجلة دخول وصلاحيات الجدول مضبوطة.", false);
    }
  });

  // ---------- الألعاب ----------

  // ---------- صور العروض ----------
  let promos = [];
  async function loadPromos() {
    try { promos = await window.StoreData.listPromoImages(); } catch (e) { promos = []; }
    const box = document.getElementById("promos-list");
    if (!box) return;
    box.innerHTML = promos.length ? "" : '<p class="hint">لسه مفيش صور عروض مرفوعة.</p>';
    promos.forEach((promo) => {
      const el = document.createElement("div");
      el.className = "offer-row" + (promo.active ? "" : " hidden-offer");
      el.innerHTML = `<img class="promo-thumb" alt="">
        <div class="offer-info"><b></b><span></span></div>
        <div class="offer-actions">
          <button class="btn btn-ghost btn-small" data-act="edit" type="button">تعديل</button>
          <button class="btn btn-ghost btn-small" data-act="toggle" type="button"></button>
          <button class="btn btn-red btn-small" data-act="delete" type="button">حذف</button>
        </div>`;
      el.querySelector(".promo-thumb").src = promo.image_url;
      el.querySelector("b").textContent = promo.title || "صورة عرض";
      const expired = promo.ends_at && new Date(promo.ends_at).getTime() <= Date.now();
      el.querySelector("span").textContent =
        (promo.active ? "ظاهرة في الموقع" : "مخفية") +
        (promo.ends_at ? " · بتنتهي " + new Date(promo.ends_at).toLocaleString("ar-EG") + (expired ? " (انتهت)" : "") : " · من غير انتهاء");
      const toggle = el.querySelector('[data-act="toggle"]');
      toggle.textContent = promo.active ? "إخفاء" : "إظهار";
      el.querySelector('[data-act="edit"]').addEventListener("click", () => startEditPromo(promo));
      toggle.addEventListener("click", async () => {
        await window.StoreData.updatePromoImage({ ...promo, active: !promo.active });
        loadPromos();
      });
      el.querySelector('[data-act="delete"]').addEventListener("click", async () => {
        if (!confirm("حذف صورة العرض دي نهائيًا؟")) return;
        await window.StoreData.deletePromoImage(promo);
        loadPromos();
      });
      box.appendChild(el);
    });
  }


  // تعديل صورة عرض موجودة (العنوان والانتهاء) من غير إعادة رفع
  let editingPromo = null;
  function startEditPromo(promo) {
    editingPromo = promo;
    document.getElementById("p-title").value = promo.title || "";
    const expiryOn = Boolean(promo.ends_at);
    document.getElementById("p-expiry-enabled").checked = expiryOn;
    document.getElementById("p-expiry-wrap").hidden = !expiryOn;
    document.getElementById("p-ends").value = promo.ends_at ? String(promo.ends_at).slice(0, 16) : "";
    document.getElementById("promo-upload-btn").textContent = "حفظ تعديل الصورة";
    setStatus(document.getElementById("promo-status"),
      "بتعدّلي صورة: " + (promo.title || "صورة عرض") + " — غيّري العنوان أو الانتهاء ودوسي حفظ. اختيار صورة جديدة اختياري وهيبدّل الصورة.", true);
    document.getElementById("promo-panel").scrollIntoView({ behavior: "smooth" });
  }
  function stopEditPromo() {
    editingPromo = null;
    document.getElementById("promo-upload-btn").textContent = "رفع الصورة ونشرها";
    document.getElementById("p-title").value = "";
    document.getElementById("p-expiry-enabled").checked = false;
    document.getElementById("p-expiry-wrap").hidden = true;
    document.getElementById("p-ends").value = "";
    document.getElementById("p-file").value = "";
  }

  document.getElementById("p-expiry-enabled")?.addEventListener("change", (e) => {
    document.getElementById("p-expiry-wrap").hidden = !e.target.checked;
  });

  document.getElementById("promo-upload-btn")?.addEventListener("click", async () => {
    const fileInput = document.getElementById("p-file");
    const title = document.getElementById("p-title").value.trim();
    const status = document.getElementById("promo-status");
    const file = fileInput.files && fileInput.files[0];
    if (!file && !editingPromo) { setStatus(status, "اختاري صورة الأول.", false); return; }
    const endsAt = document.getElementById("p-expiry-enabled").checked
      ? (document.getElementById("p-ends").value || null) : null;
    if (document.getElementById("p-expiry-enabled").checked && !endsAt) {
      setStatus(status, "فعّلتي الانتهاء التلقائي، اختاري تاريخ الانتهاء الأول.", false); return;
    }
    setStatus(status, editingPromo ? "جاري حفظ التعديل..." : "جاري رفع الصورة...", true);
    try {
      if (editingPromo && file) {
        const old = editingPromo;
        await window.StoreData.uploadPromoImage(file, title, endsAt);
        await window.StoreData.deletePromoImage(old);
        setStatus(status, "اتبدّلت الصورة واتحفظ التعديل ✅", true);
      } else if (editingPromo) {
        await window.StoreData.updatePromoImage({ ...editingPromo, title, ends_at: endsAt });
        setStatus(status, "اتحفظ تعديل الصورة ✅", true);
      } else {
        await window.StoreData.uploadPromoImage(file, title, endsAt);
        setStatus(status, "اترفعت الصورة وظهرت في الموقع ✅", true);
      }
      stopEditPromo();
      loadPromos();
    } catch (err) {
      console.error(err);
      setStatus(status, "الرفع فشل. لو دي أول مرة، اتأكدي إن ملف إعداد صور العروض اتشغّل في Supabase.", false);
    }
  });


  // ---------- التقييمات وسكرينات التنفيذ ----------
  let reviews = [];
  async function loadReviews() {
    try { reviews = await window.StoreData.listReviews(); } catch (e) { reviews = []; }
    const box = document.getElementById("reviews-list");
    if (!box) return;
    box.innerHTML = reviews.length ? "" : '<p class="hint">لسه مفيش سكرينات تنفيذ مرفوعة.</p>';
    reviews.forEach((review) => {
      const el = document.createElement("div");
      el.className = "offer-row" + (review.active ? "" : " hidden-offer");
      el.innerHTML = `<img class="promo-thumb" alt="">
        <div class="offer-info"><b></b><span></span></div>
        <div class="offer-actions">
          <button class="btn btn-ghost btn-small" data-act="toggle" type="button"></button>
          <button class="btn btn-red btn-small" data-act="delete" type="button">حذف</button>
        </div>`;
      el.querySelector(".promo-thumb").src = review.image_url;
      el.querySelector("b").textContent = review.customer_name || "سكرين تنفيذ";
      el.querySelector("span").textContent = (review.text || "") + (review.active ? " · ظاهر" : " · مخفي");
      const toggle = el.querySelector('[data-act="toggle"]');
      toggle.textContent = review.active ? "إخفاء" : "إظهار";
      toggle.addEventListener("click", async () => {
        await window.StoreData.updateReview({ ...review, active: !review.active });
        loadReviews();
      });
      el.querySelector('[data-act="delete"]').addEventListener("click", async () => {
        if (!confirm("حذف السكرين ده نهائيًا؟")) return;
        await window.StoreData.deleteReview(review);
        loadReviews();
      });
      box.appendChild(el);
    });
  }

  document.getElementById("review-upload-btn")?.addEventListener("click", async () => {
    const fileInput = document.getElementById("r-file");
    const status = document.getElementById("review-status");
    const file = fileInput.files && fileInput.files[0];
    if (!file) { setStatus(status, "اختاري سكرين الأول.", false); return; }
    setStatus(status, "جاري رفع السكرين...", true);
    try {
      await window.StoreData.uploadReview(file,
        document.getElementById("r-name").value.trim(),
        document.getElementById("r-text").value.trim());
      fileInput.value = "";
      document.getElementById("r-name").value = "";
      document.getElementById("r-text").value = "";
      setStatus(status, "اترفع السكرين وظهر في الموقع ✅", true);
      loadReviews();
    } catch (err) {
      console.error(err);
      setStatus(status, "الرفع فشل. لو دي أول مرة، اتأكدي إن ملف إعداد المميزات اتشغّل في Supabase.", false);
    }
  });

  async function loadGames() {
    try {
      games = await window.StoreData.listGames();
    } catch (err) {
      console.error(err);
      games = cfg.defaultGames;
    }
    const select = document.getElementById("f-game");
    const current = select.value;
    select.innerHTML = "";
    games.forEach((g) => {
      const opt = document.createElement("option");
      opt.value = g.id;
      opt.textContent = (g.icon ? g.icon + " " : "") + g.name;
      select.appendChild(opt);
    });
    if (current) select.value = current;
    renderGamesList();
  }

  function renderGamesList() {
    const box = document.getElementById("games-list");
    box.innerHTML = "";
    games.forEach((game) => {
      const count = offers.filter((o) => (o.game || "pubg-global") === game.id).length;
      const el = document.createElement("div");
      el.className = "offer-row" + (game.active ? "" : " hidden-offer");
      el.innerHTML = `
        <div class="offer-info">
          <b></b>
          <span>${count} عرض · ${game.active ? "ظاهرة في الموقع" : "مخفية من الموقع"} · الترتيب: ${game.sort_order ?? 0}</span>
        </div>
        <div class="offer-actions">
          <button class="btn btn-ghost btn-small" data-act="edit" type="button">تعديل</button>
          <button class="btn btn-ghost btn-small" data-act="toggle" type="button">${game.active ? "إخفاء" : "إظهار"}</button>
          <button class="btn btn-red btn-small" data-act="delete" type="button">حذف</button>
        </div>`;
      el.querySelector(".offer-info b").textContent = (game.icon ? game.icon + " " : "") + game.name;
      el.querySelector('[data-act="edit"]').addEventListener("click", () => {
        editingGameId = game.id;
        document.getElementById("game-form-title").textContent = "تعديل لعبة: " + game.name;
        document.getElementById("g-name").value = game.name;
        document.getElementById("g-icon").value = game.icon || "";
        document.getElementById("g-sort").value = game.sort_order ?? 1;
        document.getElementById("g-active").checked = Boolean(game.active);
        document.getElementById("cancel-game-edit-btn").hidden = false;
        document.getElementById("game-form").scrollIntoView({ behavior: "smooth" });
      });
      el.querySelector('[data-act="toggle"]').addEventListener("click", async () => {
        await window.StoreData.upsertGame({ ...game, active: !game.active });
        await loadGames();
      });
      el.querySelector('[data-act="delete"]').addEventListener("click", async () => {
        if (count > 0) { alert("اللعبة دي عليها عروض، اخفيها بدل ما تحذفيها أو انقلي عروضها الأول."); return; }
        if (!confirm(`حذف لعبة «${game.name}» نهائيًا؟`)) return;
        await window.StoreData.deleteGame(game.id);
        await loadGames();
      });
      box.appendChild(el);
    });
  }

  function cancelGameEdit() {
    editingGameId = null;
    document.getElementById("game-form").reset();
    document.getElementById("g-sort").value = games.length + 1;
    document.getElementById("g-active").checked = true;
    document.getElementById("game-form-title").textContent = "الألعاب";
    document.getElementById("cancel-game-edit-btn").hidden = true;
  }

  document.getElementById("cancel-game-edit-btn").addEventListener("click", cancelGameEdit);

  document.getElementById("game-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = document.getElementById("game-status");
    const game = {
      id: editingGameId || ("game-" + Date.now()),
      name: document.getElementById("g-name").value.trim(),
      icon: document.getElementById("g-icon").value.trim() || "🎮",
      sort_order: Number(document.getElementById("g-sort").value || 1),
      active: document.getElementById("g-active").checked
    };
    try {
      await window.StoreData.upsertGame(game);
      setStatus(status, editingGameId ? "اتحفظ تعديل اللعبة ✅" : "اتضافت اللعبة ✅ دلوقتي ضيفي عروضها من تحت.", true);
      cancelGameEdit();
      await loadGames();
    } catch (err) {
      console.error(err);
      setStatus(status, "الحفظ فشل. اتأكدي إنك مسجلة دخول وصلاحيات الجدول مضبوطة.", false);
    }
  });

  // ---------- العروض ----------
  async function render() {
    try {
      offers = await window.StoreData.listOffers();
    } catch (err) {
      console.error(err);
      list.innerHTML = "";
      empty.hidden = false;
      empty.textContent = "حصلت مشكلة في جلب العروض. اتأكدي من ربط Supabase وإعدادات الجدول.";
      return;
    }
    renderGamesList();
    const filterSel = document.getElementById("offers-game-filter");
    if (filterSel && filterSel.options.length <= 1) {
      games.forEach((g) => {
        const opt = document.createElement("option");
        opt.value = g.id; opt.textContent = g.name;
        filterSel.appendChild(opt);
      });
    }
    const query = (document.getElementById("offers-search")?.value || "").trim();
    const gameFilter = filterSel?.value || "";
    const visible = offers.filter((o) =>
      (!gameFilter || (o.game || "pubg-global") === gameFilter) &&
      (!query || (o.title || "").includes(query) || String(o.price).includes(query)));
    list.innerHTML = "";
    empty.hidden = visible.length > 0;
    if (!visible.length && offers.length) empty.textContent = "مفيش عروض مطابقة للبحث ده.";
    const countEl = document.getElementById("offers-count");
    if (countEl) countEl.textContent = "ظاهر " + visible.length + " من " + offers.length + " عرض";
    visible.forEach((offer) => list.appendChild(row(offer)));
  }

  document.getElementById("offers-search")?.addEventListener("input", render);
  document.getElementById("offers-game-filter")?.addEventListener("change", render);

  function row(offer) {
    const el = document.createElement("div");
    el.className = "offer-row" + (offer.active ? "" : " hidden-offer");
    const total = Number(offer.uc || 0) + Number(offer.bonus || 0);
    el.innerHTML = `
      <div class="offer-info">
        <b></b>
        <span>${gameName(offer.game || "pubg-global")} · ${categoryLabel(offer.category)} ${methodLabel(offer.method)}${total ? " · " + fmt(total) + " UC" : ""} — ${fmt(offer.price)} جنيه${offer.old_price ? " (قبل الخصم " + fmt(offer.old_price) + ")" : ""}${offer.badge ? " · " + offer.badge : ""}</span>
        <span>${offer.active ? "ظاهر في الموقع" : "مخفي من الموقع"} · الترتيب: ${offer.sort_order ?? 0}</span>
      </div>
      <div class="offer-actions">
        <button class="btn btn-small" data-act="price" type="button">💰 تعديل السعر</button>
        <button class="btn btn-ghost btn-small" data-act="edit" type="button">تعديل</button>
        <button class="btn btn-ghost btn-small" data-act="duplicate" type="button">نسخ</button>
        <button class="btn btn-ghost btn-small" data-act="toggle" type="button">${offer.active ? "إخفاء" : "إظهار"}</button>
        <button class="btn btn-red btn-small" data-act="delete" type="button">حذف</button>
      </div>`;
    el.querySelector(".offer-info b").textContent = offer.title || "عرض بدون اسم";
    el.querySelector('[data-act="edit"]').addEventListener("click", () => startEdit(offer));
    el.querySelector('[data-act="price"]').addEventListener("click", async () => {
      const value = prompt("السعر الجديد لعرض «" + offer.title + "» بالجنيه (0 يعني اسأل عن السعر):", offer.price);
      if (value === null) return;
      const price = Number(String(value).replace(/[^\d.]/g, ""));
      if (Number.isNaN(price) || price < 0) { alert("اكتبي السعر أرقام بس."); return; }
      await window.StoreData.upsertOffer({ ...offer, price });
      render();
    });
    el.querySelector('[data-act="duplicate"]').addEventListener("click", async () => {
      const copy = { ...offer, title: offer.title + " (نسخة)", active: false };
      delete copy.id; delete copy.created_at;
      await window.StoreData.upsertOffer(copy);
      render();
      alert("اتنسخ العرض وهو مخفي، عدّليه وبعدين اظهريه.");
    });
    el.querySelector('[data-act="toggle"]').addEventListener("click", async () => {
      await window.StoreData.upsertOffer({ ...offer, active: !offer.active });
      render();
    });
    el.querySelector('[data-act="delete"]').addEventListener("click", async () => {
      if (!confirm(`حذف عرض «${offer.title}» نهائيًا؟`)) return;
      await window.StoreData.deleteOffer(offer.id);
      if (editingId === offer.id) cancelEdit();
      render();
    });
    return el;
  }

  function startEdit(offer) {
    editingId = offer.id;
    document.getElementById("form-title").textContent = "تعديل عرض: " + (offer.title || "");
    document.getElementById("f-game").value = offer.game || "pubg-global";
    document.getElementById("f-title").value = offer.title || "";
    document.getElementById("f-category").value = offer.category || "uc";
    document.getElementById("f-method").value = offer.method || "id";
    document.getElementById("f-details").value = offer.details || "";
    document.getElementById("f-uc").value = offer.uc ?? "";
    document.getElementById("f-bonus").value = offer.bonus ?? 0;
    document.getElementById("f-price").value = offer.price ?? "";
    document.getElementById("f-old-price").value = offer.old_price ?? "";
    document.getElementById("f-badge").value = offer.badge || "";
    document.getElementById("f-sort").value = offer.sort_order ?? 1;
    document.getElementById("f-active").checked = Boolean(offer.active);
    document.getElementById("cancel-edit-btn").hidden = false;
    form.scrollIntoView({ behavior: "smooth" });
  }

  function cancelEdit() {
    editingId = null;
    form.reset();
    document.getElementById("f-bonus").value = 0;
    document.getElementById("f-sort").value = offers.length + 1;
    document.getElementById("f-active").checked = true;
    document.getElementById("form-title").textContent = "إضافة عرض جديد";
    document.getElementById("cancel-edit-btn").hidden = true;
  }

  document.getElementById("cancel-edit-btn").addEventListener("click", cancelEdit);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const oldPrice = document.getElementById("f-old-price").value;
    const offer = {
      id: editingId || ("demo-" + Date.now()),
      game: document.getElementById("f-game").value,
      title: document.getElementById("f-title").value.trim(),
      category: document.getElementById("f-category").value,
      method: document.getElementById("f-method").value,
      details: document.getElementById("f-details").value.trim(),
      uc: Number(document.getElementById("f-uc").value || 0),
      bonus: Number(document.getElementById("f-bonus").value || 0),
      price: Number(document.getElementById("f-price").value),
      old_price: oldPrice === "" ? null : Number(oldPrice),
      badge: document.getElementById("f-badge").value.trim(),
      sort_order: Number(document.getElementById("f-sort").value || 1),
      active: document.getElementById("f-active").checked
    };
    try {
      await window.StoreData.upsertOffer(offer);
      setStatus(formStatus, editingId ? "اتحفظ التعديل ✅" : "اتضاف العرض ✅", true);
      cancelEdit();
      render();
    } catch (err) {
      console.error(err);
      setStatus(formStatus, "الحفظ فشل. لو الوضع الحقيقي شغال، اتأكدي إنك مسجلة دخول وصلاحيات الجدول مضبوطة.", false);
    }
  });

  cancelEdit();
  init();
})();

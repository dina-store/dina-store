(function () {
  const cfg = window.STORE_CONFIG;
  const grid = document.getElementById("offers-grid");
  const empty = document.getElementById("offers-empty");
  const tabsBox = document.getElementById("offer-filters");
  const modal = document.getElementById("order-modal");
  const summary = document.getElementById("order-summary");
  const paymentSelect = document.getElementById("payment-method");
  const fmt = (n) => Number(n || 0).toLocaleString("ar-EG");

  let settings = null;
  let selected = null;
  let allOffers = [];
  let games = [];
  let selectedGame = null;
  let activeTab = "all";
  let showAllGames = false;
  const GAMES_PREVIEW = 8;

  const TABS = [
    { id: "all", label: "كل العروض", match: () => true },
    { id: "special", label: "🔥 عروض خاصة", match: (o) => o.category === "special" },
    { id: "uc-id", label: "شدات بالـ ID", match: (o) => o.category === "uc" && o.method === "id" },
    { id: "uc-qr", label: "شدات بالأكونت QR", match: (o) => o.category === "uc" && o.method === "qr" },
    { id: "prime", label: "عروض البرايم", match: (o) => o.category === "prime" },
    { id: "prosperity-id", label: "الازدهار بالـ ID", match: (o) => o.category === "prosperity" && o.method === "id" },
    { id: "prosperity-qr", label: "الازدهار بالأكونت", match: (o) => o.category === "prosperity" && (o.method === "qr" || o.method === "account") },
    { id: "prize-path", label: "طريق الجائزة", match: (o) => o.category === "prize-path" }
  ];

  const categoryLabel = (id) => (cfg.categories.find((c) => c.id === id) || {}).label || "";
  const methodLabel = (id) => (cfg.methods.find((m) => m.id === id) || {}).label || "";
  const waBase = () => "https://wa.me/" + settings.whatsappNumber;

  function applySettings() {
    document.getElementById("store-name").textContent = settings.storeName;
    document.getElementById("footer-name").textContent = settings.storeName;
    document.getElementById("store-tagline").textContent = settings.tagline;
    document.title = settings.storeName + " — شحن ألعاب";
    const fn2 = document.getElementById("footer-name-2");
    if (fn2) fn2.textContent = settings.storeName;
    const ft = document.getElementById("footer-tagline");
    if (ft && settings.tagline) ft.textContent = settings.tagline;
    const fy = document.getElementById("footer-year");
    if (fy) fy.textContent = new Date().getFullYear();
    const dev = document.getElementById("developer-credit");
    if (cfg.developerName && cfg.developerWhatsapp) {
      dev.innerHTML = "تطوير: <b></b> · ";
      dev.querySelector("b").textContent = cfg.developerName;
      const a = document.createElement("a");
      a.href = "https://wa.me/" + cfg.developerWhatsapp +
        "?text=" + encodeURIComponent("أهلاً محمد، عندي استفسار عن موقع دينا ستور.");
      a.target = "_blank"; a.rel = "noopener";
      a.textContent = "تواصل مع المطور واتساب";
      dev.appendChild(a);
    }
    const telegram = document.getElementById("telegram-link");
    if (settings.telegramUrl) { telegram.href = settings.telegramUrl; telegram.hidden = false; }
    else telegram.hidden = true;
    [["facebook-link", settings.facebookUrl], ["tiktok-link", settings.tiktokUrl]].forEach(([id, url]) => {
      const a = document.getElementById(id);
      if (!a) return;
      if (url) { a.href = url; a.hidden = false; } else a.hidden = true;
    });
    const bar = document.getElementById("shipping-bar");
    if (bar) {
      bar.hidden = false;
      bar.classList.toggle("closed", settings.shippingOpen === false);
      document.getElementById("shipping-status-text").textContent =
        settings.shippingOpen === false ? "الشحن متوقف مؤقتًا" : "الشحن شغال دلوقتي";
      document.getElementById("shipping-note").textContent = settings.shippingNote || "";
    }
    document.getElementById("whatsapp-float").href =
      waBase() + "?text=" + encodeURIComponent("أهلاً، عندي استفسار عن الشحن.");
    const navWa = document.getElementById("nav-wa");
    if (navWa) navWa.href = waBase() + "?text=" + encodeURIComponent("أهلاً، عندي استفسار عن الشحن.");
    paymentSelect.innerHTML = "";
    const customPayment = document.getElementById("custom-payment");
    if (customPayment) customPayment.innerHTML = "";
    settings.paymentMethods.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m; opt.textContent = m;
      paymentSelect.appendChild(opt);
      if (customPayment) customPayment.appendChild(opt.cloneNode(true));
    });
  }

  function renderAnnouncement() {
    const a = settings.announcement || {};
    const banner = document.getElementById("promo-banner");
    const dismissed = sessionStorage.getItem("promo-dismissed") === (a.title || "");
    if (!a.enabled || !a.title || dismissed) { banner.hidden = true; return; }
    document.getElementById("promo-title").textContent = a.title;
    document.getElementById("promo-body").textContent = a.text || "";
    const btn = document.getElementById("promo-btn");
    btn.textContent = a.buttonText || "شوف العروض";
    banner.hidden = false;
    document.getElementById("promo-close").onclick = () => {
      sessionStorage.setItem("promo-dismissed", a.title || "");
      banner.hidden = true;
    };
    const countdown = document.getElementById("promo-countdown");
    if (a.endsAt) {
      const end = new Date(a.endsAt).getTime();
      const tick = () => {
        const diff = end - Date.now();
        if (diff <= 0) { banner.hidden = true; return; }
        const d = Math.floor(diff / 86400000);
        const h = Math.floor(diff % 86400000 / 3600000);
        const m = Math.floor(diff % 3600000 / 60000);
        const sec = Math.floor(diff % 60000 / 1000);
        countdown.hidden = false;
        countdown.textContent = "⏳ العرض بيخلص كمان: " +
          (d ? d + " يوم و" : "") + h + " ساعة و" + m + " دقيقة و" + sec + " ثانية";
      };
      tick();
      setInterval(tick, 1000);
    } else {
      countdown.hidden = true;
    }
  }

  const gameOffers = () => allOffers.filter((o) => (o.game || "pubg-global") === selectedGame);
  const gameName = (id) => (games.find((g) => g.id === id) || {}).name || id || "";

  function renderGames() {
    const box = document.getElementById("games-grid");
    box.innerHTML = "";
    const query = (document.getElementById("game-search")?.value || "").trim();
    const visible = games.filter((g) => g.active && (!query || g.name.includes(query)));
    const shown = (query || showAllGames) ? visible : visible.slice(0, GAMES_PREVIEW);
    const toggle = document.getElementById("games-toggle");
    if (toggle) {
      toggle.hidden = !!query || visible.length <= GAMES_PREVIEW;
      toggle.textContent = showAllGames ? "عرض أقل" : "عرض كل الألعاب (" + visible.length + ")";
    }
    shown.forEach((game) => {
      const count = allOffers.filter((o) => (o.game || "pubg-global") === game.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "game-card" + (selectedGame === game.id ? " active" : "");
      btn.innerHTML = `<span class="game-icon"></span><span class="game-name"></span><span class="game-count"></span>`;
      btn.querySelector(".game-icon").textContent = game.icon || "🎮";
      btn.querySelector(".game-name").textContent = game.name;
      btn.querySelector(".game-count").textContent =
        count ? count + " عرض متاح" : "اسألنا عن العروض على واتساب";
      btn.addEventListener("click", () => {
        selectedGame = game.id;
        activeTab = "all";
        renderGames(); renderTabs(); renderGrid();
        document.getElementById("offers").scrollIntoView({ behavior: "smooth" });
      });
      box.appendChild(btn);
    });
    const customGame = document.getElementById("custom-game");
    if (customGame) {
      customGame.innerHTML = "";
      games.filter((g) => g.active).forEach((g) => {
        const opt = document.createElement("option");
        opt.value = g.id;
        opt.textContent = (g.icon ? g.icon + " " : "") + g.name;
        customGame.appendChild(opt);
      });
      if (selectedGame) customGame.value = selectedGame;
    }
    const sub = document.getElementById("offers-sub");
    if (sub) sub.textContent = "عروض " + gameName(selectedGame) + " — اختر القسم، وبعدين دوس «اطلب الآن» على العرض المناسب.";
  }

  function renderTabs() {
    tabsBox.innerHTML = "";
    TABS.forEach((tab) => {
      if (tab.id !== "all" && !gameOffers().some(tab.match)) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab" + (activeTab === tab.id ? " active" : "");
      btn.textContent = tab.label;
      btn.addEventListener("click", () => { activeTab = tab.id; renderTabs(); renderGrid(); });
      tabsBox.appendChild(btn);
    });
  }

  function card(offer) {
    const el = document.createElement("article");
    el.className = "card";
    const total = Number(offer.uc || 0) + Number(offer.bonus || 0);
    el.innerHTML = `
      ${offer.badge ? `<span class="badge"></span>` : ""}
      ${total > 0
        ? `<div class="uc-amount">${fmt(total)} <small>UC</small></div>`
        : `<div class="uc-amount" style="font-size:23px"></div>`}
      ${offer.bonus ? `<div class="bonus">شامل ${fmt(offer.bonus)} شدة هدية</div>` : ""}
      <div class="card-title"></div>
      <div class="price-row">
        <span class="price">${Number(offer.price) > 0 ? fmt(offer.price) + " جنيه" : "اسأل عن السعر"}</span>
        ${offer.old_price ? `<span class="old-price">${fmt(offer.old_price)} جنيه</span>` : ""}
      </div>
      <div class="card-actions">
        <button class="btn" type="button">اطلب الآن</button>
        <button class="btn btn-ghost share-btn" type="button" aria-label="مشاركة العرض">↗ مشاركة</button>
      </div>`;
    if (offer.badge) el.querySelector(".badge").textContent = offer.badge;
    if (total === 0) el.querySelector(".uc-amount").textContent = offer.title;
    const sub = [total > 0 ? offer.title : "", methodLabel(offer.method), offer.details || ""]
      .filter(Boolean).join(" · ");
    el.querySelector(".card-title").textContent = sub || categoryLabel(offer.category);
    el.querySelector(".card-actions .btn").addEventListener("click", () => openOrder(offer));
    el.querySelector(".share-btn").addEventListener("click", async () => {
      const url = location.origin + location.pathname +
        "?game=" + encodeURIComponent(offer.game || "pubg-global") + "&offer=" + encodeURIComponent(offer.id || "");
      const text = "عرض من " + settings.storeName + ": " + offer.title +
        (Number(offer.price) > 0 ? " بـ" + fmt(offer.price) + " جنيه" : "") + "\n" + url;
      if (navigator.share) { try { await navigator.share({ title: settings.storeName, text, url }); } catch (e) {} }
      else window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
    });
    return el;
  }

  function renderGrid() {
    const tab = TABS.find((t) => t.id === activeTab) || TABS[0];
    const offers = gameOffers().filter(tab.match);
    grid.innerHTML = "";
    offers.forEach((o) => grid.appendChild(card(o)));
    empty.hidden = offers.length > 0;
    if (!offers.length && settings) {
      document.getElementById("offers-empty-text").textContent =
        "الشحن متاح لـ" + gameName(selectedGame) + "، حدّد اللي عاوزه بالظبط وهنرد عليك بالسعر على واتساب.";
    }
  }

  function openOrder(offer) {
    selected = offer;
    summary.innerHTML =
      `<b>${offer.title}</b><br>${gameName(offer.game || "pubg-global")} · ${categoryLabel(offer.category)} ${methodLabel(offer.method)}<br>` +
      (Number(offer.price) > 0 ? `الإجمالي: <b>${fmt(offer.price)} جنيه</b>` : `السعر: <b>حسب الفترة الحالية</b>`);
    document.querySelector('label[for="player-id"]').textContent =
      (offer.method === "qr" || offer.method === "account" || offer.method === "username") ? "ID اللاعب (اختياري)" : "ID اللاعب *";
    try {
      document.getElementById("player-id").value = localStorage.getItem("dina-player-id") || "";
      document.getElementById("player-name").value = localStorage.getItem("dina-player-name") || "";
    } catch (e) {}
    modal.classList.add("open");
    document.getElementById("player-id").focus();
  }

  function closeOrder() {
    modal.classList.remove("open");
    selected = null;
  }

  document.getElementById("order-cancel").addEventListener("click", closeOrder);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeOrder(); });

  document.getElementById("order-send").addEventListener("click", () => {
    if (!selected) return;
    const playerId = document.getElementById("player-id").value.trim();
    const playerName = document.getElementById("player-name").value.trim();
    if (selected.method !== "qr" && selected.method !== "account" && selected.method !== "username" && !/^\d{5,}$/.test(playerId)) {
      alert("من فضلك اكتب ID اللاعب صح (أرقام بس).");
      return;
    }
    if (playerId && !/^\d+$/.test(playerId)) {
      alert("الـ ID لازم يكون أرقام بس.");
      return;
    }
    const lines = [
      `أهلاً ${settings.storeName}، عاوز أطلب:`,
      `اللعبة: ${gameName(selected.game || "pubg-global")}`,
      `العرض: ${selected.title}`,
      `طريقة الشحن: ${methodLabel(selected.method)}`,
      Number(selected.price) > 0 ? `السعر: ${fmt(selected.price)} جنيه` : "السعر: عاوز أعرف سعر الفترة الحالية",
      playerId ? (selected.method === "username" ? `اسم المستخدم: ${playerId}` : `ID اللاعب: ${playerId}`) : null,
      playerName ? `الاسم في اللعبة: ${playerName}` : null,
      `طريقة الدفع: ${paymentSelect.value}`
    ].filter(Boolean);
    try {
      if (playerId) localStorage.setItem("dina-player-id", playerId);
      if (playerName) localStorage.setItem("dina-player-name", playerName);
    } catch (e) {}
    window.open(waBase() + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
    closeOrder();
  });

  const customModal = document.getElementById("custom-modal");
  function openCustom() {
    const customGame = document.getElementById("custom-game");
    if (customGame && selectedGame) customGame.value = selectedGame;
    customModal.classList.add("open");
    document.getElementById("custom-request").focus();
  }
  function closeCustom() { customModal.classList.remove("open"); }
  document.getElementById("custom-open")?.addEventListener("click", openCustom);
  document.getElementById("offers-empty-custom")?.addEventListener("click", openCustom);
  document.getElementById("custom-cancel").addEventListener("click", closeCustom);
  customModal.addEventListener("click", (e) => { if (e.target === customModal) closeCustom(); });
  document.getElementById("custom-send").addEventListener("click", () => {
    const request = document.getElementById("custom-request").value.trim();
    if (!request) {
      alert("من فضلك حدّد اللي عاوز تشحنه بالظبط.");
      return;
    }
    const gameId = document.getElementById("custom-game").value;
    const playerId = document.getElementById("custom-player-id").value.trim();
    const playerName = document.getElementById("custom-player-name").value.trim();
    const lines = [
      `أهلاً ${settings.storeName}، عندي طلب خاص:`,
      `اللعبة: ${gameName(gameId)}`,
      `اللي عاوز أشحنه: ${request}`,
      `طريقة الشحن المفضلة: ${document.getElementById("custom-method").value}`,
      playerId ? (selected.method === "username" ? `اسم المستخدم: ${playerId}` : `ID اللاعب: ${playerId}`) : null,
      playerName ? `الاسم في اللعبة: ${playerName}` : null,
      `طريقة الدفع: ${document.getElementById("custom-payment").value}`,
      "عاوز أعرف السعر والمتاح، شكرًا."
    ].filter(Boolean);
    window.open(waBase() + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
    closeCustom();
  });


  async function renderPromos() {
    let promos = [];
    try { promos = (await window.StoreData.listPromoImages()).filter((x) => x.active && (!x.ends_at || new Date(x.ends_at).getTime() > Date.now())); } catch (e) { promos = []; }
    const section = document.getElementById("promos");
    const track = document.getElementById("promo-track");
    if (!section || !track || !promos.length) return;
    section.hidden = false;
    track.innerHTML = "";
    promos.forEach((promo) => {
      const card = document.createElement("figure");
      card.className = "promo-card";
      const img = document.createElement("img");
      img.src = promo.image_url;
      img.alt = promo.title || "عرض من دينا ستور";
      img.loading = "lazy";
      card.appendChild(img);
      if (promo.title) {
        const cap = document.createElement("figcaption");
        cap.textContent = promo.title;
        card.appendChild(cap);
      }
      const btn = document.createElement("a");
      btn.className = "btn btn-green promo-order";
      btn.textContent = "اطلب العرض واتساب";
      btn.target = "_blank"; btn.rel = "noopener";
      btn.href = waBase() + "?text=" + encodeURIComponent(
        "أهلاً " + settings.storeName + "، عاوز أطلب العرض اللي في الصورة" + (promo.title ? ": " + promo.title : "") + "، ممكن التفاصيل؟");
      card.appendChild(btn);
      img.addEventListener("click", () => {
        document.getElementById("promo-modal-img").src = promo.image_url;
        document.getElementById("promo-modal-order").href = btn.href;
        document.getElementById("promo-modal").classList.add("open");
      });
      track.appendChild(card);
    });
  }

  document.getElementById("promo-modal-close")?.addEventListener("click", () =>
    document.getElementById("promo-modal").classList.remove("open"));
  document.getElementById("promo-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "promo-modal") e.target.classList.remove("open");
  });


  async function renderReviews() {
    if (settings.reviewsEnabled === false) return;
    let reviews = [];
    try { reviews = (await window.StoreData.listReviews()).filter((x) => x.active); } catch (e) { reviews = []; }
    const section = document.getElementById("reviews");
    const track = document.getElementById("reviews-track");
    if (!section || !track || !reviews.length) return;
    section.hidden = false;
    track.innerHTML = "";
    reviews.forEach((review) => {
      const card = document.createElement("figure");
      card.className = "promo-card review-card";
      const img = document.createElement("img");
      img.src = review.image_url;
      img.alt = "سكرين تنفيذ لعميل";
      img.loading = "lazy";
      card.appendChild(img);
      const capText = [review.text, review.customer_name].filter(Boolean).join(" — ");
      if (capText) {
        const cap = document.createElement("figcaption");
        cap.textContent = capText;
        card.appendChild(cap);
      }
      img.addEventListener("click", () => {
        document.getElementById("promo-modal-img").src = review.image_url;
        document.getElementById("promo-modal-order").href =
          waBase() + "?text=" + encodeURIComponent("أهلاً " + settings.storeName + "، عاوز أشحن زي العميل اللي في السكرين.");
        document.getElementById("promo-modal").classList.add("open");
      });
      track.appendChild(card);
    });
  }

  // تثبيت الموقع كتطبيق
  let installPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    installPrompt = e;
    const btn = document.getElementById("install-btn");
    if (btn) btn.hidden = false;
  });
  document.getElementById("install-btn")?.addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    document.getElementById("install-btn").hidden = true;
  });
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  (async function init() {
    settings = await window.StoreData.getSettings();
    applySettings();
    renderAnnouncement();
    try {
      games = await window.StoreData.listGames();
    } catch (err) {
      console.error(err);
      games = cfg.defaultGames;
    }
    try {
      allOffers = (await window.StoreData.listOffers()).filter((o) => o.active);
    } catch (err) {
      console.error(err);
      allOffers = cfg.defaultOffers.filter((o) => o.active);
    }
    document.getElementById("game-search")?.addEventListener("input", renderGames);
    document.getElementById("games-toggle")?.addEventListener("click", () => { showAllGames = !showAllGames; renderGames(); });
    const firstActive = games.find((g) => g.active);
    const wantedGame = new URLSearchParams(location.search).get("game");
    selectedGame = (wantedGame && games.some((g) => g.id === wantedGame && g.active))
      ? wantedGame : (firstActive ? firstActive.id : null);
    renderGames();
    renderTabs();
    renderGrid();
    renderPromos();
    renderReviews();
  })();
})();

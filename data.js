// طبقة البيانات: بتشتغل بوضعين
// 1) وضع حقيقي: Supabase (لو القيم موجودة في config.js)
// 2) وضع تجريبي: localStorage في متصفحك بس (للتجربة قبل الربط)
(function () {
  const cfg = window.STORE_CONFIG;
  const DEMO_OFFERS_KEY = "uc-store-demo-offers-v2";
  const DEMO_SETTINGS_KEY = "uc-store-demo-settings-v2";
  const DEMO_GAMES_KEY = "uc-store-demo-games-v2";
  const DEMO_PROMOS_KEY = "uc-store-demo-promos-v1";
  let client = null;

  if (cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase) {
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
  }

  const defaultSettings = () => ({
    storeName: cfg.storeName,
    tagline: cfg.storeTagline,
    whatsappNumber: cfg.whatsappNumber,
    telegramUrl: cfg.telegramUrl,
    facebookUrl: cfg.facebookUrl || "",
    tiktokUrl: cfg.tiktokUrl || "",
    paymentMethods: [...cfg.paymentMethods],
    announcement: { ...cfg.announcement },
    shippingOpen: true,
    shippingNote: "التنفيذ بالترتيب بعد تأكيد الدفع",
    reviewsEnabled: true
  });

  async function getSettings() {
    if (client) {
      const { data, error } = await client
        .from("store_settings").select("*").eq("id", 1).maybeSingle();
      if (error || !data) return defaultSettings();
      return {
        storeName: data.store_name || cfg.storeName,
        tagline: data.tagline || cfg.storeTagline,
        whatsappNumber: data.whatsapp_number || cfg.whatsappNumber,
        telegramUrl: data.telegram_url || cfg.telegramUrl,
        facebookUrl: data.facebook_url || cfg.facebookUrl || "",
        tiktokUrl: data.tiktok_url || cfg.tiktokUrl || "",
        paymentMethods: Array.isArray(data.payment_methods) && data.payment_methods.length
          ? data.payment_methods : [...cfg.paymentMethods],
        announcement: {
          enabled: Boolean(data.announcement_enabled),
          title: data.announcement_title || "",
          text: data.announcement_text || "",
          buttonText: data.announcement_button || "شوف العروض",
          endsAt: data.announcement_ends_at || ""
        },
        shippingOpen: data.shipping_open !== false,
        shippingNote: data.shipping_note || "التنفيذ بالترتيب بعد تأكيد الدفع",
        reviewsEnabled: data.reviews_enabled !== false
      };
    }
    try {
      const saved = JSON.parse(localStorage.getItem(DEMO_SETTINGS_KEY));
      if (saved) return { ...defaultSettings(), ...saved };
    } catch (e) { /* ignore */ }
    return defaultSettings();
  }

  async function saveSettings(settings) {
    if (client) {
      const { error } = await client.from("store_settings").upsert({
        id: 1,
        store_name: settings.storeName,
        tagline: settings.tagline,
        whatsapp_number: settings.whatsappNumber,
        telegram_url: settings.telegramUrl,
        facebook_url: settings.facebookUrl || "",
        tiktok_url: settings.tiktokUrl || "",
        payment_methods: settings.paymentMethods,
        announcement_enabled: Boolean(settings.announcement?.enabled),
        announcement_title: settings.announcement?.title || "",
        announcement_text: settings.announcement?.text || "",
        announcement_button: settings.announcement?.buttonText || "",
        announcement_ends_at: settings.announcement?.endsAt || null,
        shipping_open: settings.shippingOpen !== false,
        shipping_note: settings.shippingNote || "",
        reviews_enabled: settings.reviewsEnabled !== false
      });
      if (error) throw error;
      return settings;
    }
    localStorage.setItem(DEMO_SETTINGS_KEY, JSON.stringify(settings));
    return settings;
  }

  function demoOffers() {
    try {
      const saved = JSON.parse(localStorage.getItem(DEMO_OFFERS_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (e) { /* ignore */ }
    return structuredClone(cfg.defaultOffers);
  }

  function saveDemo(offers) {
    localStorage.setItem(DEMO_OFFERS_KEY, JSON.stringify(offers));
  }

  function demoGames() {
    try {
      const saved = JSON.parse(localStorage.getItem(DEMO_GAMES_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (e) { /* ignore */ }
    return structuredClone(cfg.defaultGames);
  }

  async function listGames() {
    if (client) {
      const { data, error } = await client
        .from("games").select("*").order("sort_order", { ascending: true });
      if (error) throw error;
      return data;
    }
    return demoGames().sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
  }

  async function upsertGame(game) {
    if (client) {
      const { data, error } = await client.from("games").upsert(game).select().single();
      if (error) throw error;
      return data;
    }
    const games = demoGames();
    const idx = games.findIndex((g) => g.id === game.id);
    if (idx >= 0) games[idx] = game; else games.push(game);
    localStorage.setItem(DEMO_GAMES_KEY, JSON.stringify(games));
    return game;
  }

  async function deleteGame(id) {
    if (client) {
      const { error } = await client.from("games").delete().eq("id", id);
      if (error) throw error;
      return;
    }
    localStorage.setItem(DEMO_GAMES_KEY, JSON.stringify(demoGames().filter((g) => g.id !== id)));
  }

  async function listOffers() {
    if (client) {
      const { data, error } = await client
        .from("offers").select("*").order("sort_order", { ascending: true });
      if (error) throw error;
      return data;
    }
    return demoOffers().sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
  }

  async function upsertOffer(offer) {
    if (client) {
      const payload = { ...offer };
      const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(payload.id));
      if (!isUuid) delete payload.id;
      const { data, error } = await client.from("offers").upsert(payload).select().single();
      if (error) throw error;
      return data;
    }
    const offers = demoOffers();
    const idx = offers.findIndex((o) => o.id === offer.id);
    if (idx >= 0) offers[idx] = offer; else offers.push(offer);
    saveDemo(offers);
    return offer;
  }

  async function deleteOffer(id) {
    if (client) {
      const { error } = await client.from("offers").delete().eq("id", id);
      if (error) throw error;
      return;
    }
    saveDemo(demoOffers().filter((o) => o.id !== id));
  }


  // ---------- صور العروض ----------
  function demoPromos() {
    try {
      const saved = JSON.parse(localStorage.getItem(DEMO_PROMOS_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (e) { /* ignore */ }
    return [];
  }

  async function listPromoImages() {
    if (client) {
      const { data, error } = await client
        .from("promo_images").select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });
      if (error) return []; // الجدول لسه متعملش
      return data || [];
    }
    return demoPromos();
  }

  async function uploadPromoImage(file, title, endsAt) {
    if (client) {
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
      const path = Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
      const { error: upErr } = await client.storage.from("promo-images").upload(path, file, { contentType: file.type || "image/jpeg" });
      if (upErr) throw upErr;
      const { data: pub } = client.storage.from("promo-images").getPublicUrl(path);
      const { data, error } = await client.from("promo_images")
        .insert({ title: title || "", image_url: pub.publicUrl, storage_path: path, active: true, sort_order: 0, ends_at: endsAt || null })
        .select().single();
      if (error) throw error;
      return data;
    }
    const dataUrl = await new Promise((res, rej) => {
      const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file);
    });
    const item = { id: "demo-" + Date.now(), title: title || "", image_url: dataUrl, storage_path: "", active: true, sort_order: 0, ends_at: endsAt || null, created_at: new Date().toISOString() };
    const all = demoPromos(); all.unshift(item);
    localStorage.setItem(DEMO_PROMOS_KEY, JSON.stringify(all));
    return item;
  }

  async function updatePromoImage(item) {
    if (client) {
      const { data, error } = await client.from("promo_images")
        .update({ title: item.title || "", active: Boolean(item.active), sort_order: item.sort_order || 0, ends_at: item.ends_at || null })
        .eq("id", item.id).select().single();
      if (error) throw error;
      return data;
    }
    const all = demoPromos().map((x) => x.id === item.id ? { ...x, ...item } : x);
    localStorage.setItem(DEMO_PROMOS_KEY, JSON.stringify(all));
    return item;
  }

  async function deletePromoImage(item) {
    if (client) {
      if (item.storage_path) await client.storage.from("promo-images").remove([item.storage_path]);
      const { error } = await client.from("promo_images").delete().eq("id", item.id);
      if (error) throw error;
      return;
    }
    localStorage.setItem(DEMO_PROMOS_KEY, JSON.stringify(demoPromos().filter((x) => x.id !== item.id)));
  }


  // ---------- التقييمات وسكرينات التنفيذ ----------
  const DEMO_REVIEWS_KEY = "uc-store-demo-reviews-v1";
  function demoReviews() {
    try {
      const saved = JSON.parse(localStorage.getItem(DEMO_REVIEWS_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (e) { /* ignore */ }
    return [];
  }
  async function listReviews() {
    if (client) {
      const { data, error } = await client.from("reviews").select("*")
        .order("sort_order", { ascending: true }).order("created_at", { ascending: false });
      if (error) return [];
      return data || [];
    }
    return demoReviews();
  }
  async function uploadReview(file, customerName, text) {
    if (client) {
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
      const path = Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
      const { error: upErr } = await client.storage.from("reviews").upload(path, file, { contentType: file.type || "image/jpeg" });
      if (upErr) throw upErr;
      const { data: pub } = client.storage.from("reviews").getPublicUrl(path);
      const { data, error } = await client.from("reviews")
        .insert({ customer_name: customerName || "", text: text || "", image_url: pub.publicUrl, storage_path: path, active: true, sort_order: 0 })
        .select().single();
      if (error) throw error;
      return data;
    }
    const dataUrl = await new Promise((res, rej) => {
      const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file);
    });
    const item = { id: "demo-" + Date.now(), customer_name: customerName || "", text: text || "", image_url: dataUrl, storage_path: "", active: true, sort_order: 0, created_at: new Date().toISOString() };
    const all = demoReviews(); all.unshift(item);
    localStorage.setItem(DEMO_REVIEWS_KEY, JSON.stringify(all));
    return item;
  }
  async function updateReview(item) {
    if (client) {
      const { data, error } = await client.from("reviews")
        .update({ customer_name: item.customer_name || "", text: item.text || "", active: Boolean(item.active) })
        .eq("id", item.id).select().single();
      if (error) throw error;
      return data;
    }
    const all = demoReviews().map((x) => x.id === item.id ? { ...x, ...item } : x);
    localStorage.setItem(DEMO_REVIEWS_KEY, JSON.stringify(all));
    return item;
  }
  async function deleteReview(item) {
    if (client) {
      if (item.storage_path) await client.storage.from("reviews").remove([item.storage_path]);
      const { error } = await client.from("reviews").delete().eq("id", item.id);
      if (error) throw error;
      return;
    }
    localStorage.setItem(DEMO_REVIEWS_KEY, JSON.stringify(demoReviews().filter((x) => x.id !== item.id)));
  }

  function resetDemo() {
    localStorage.removeItem(DEMO_OFFERS_KEY);
    localStorage.removeItem(DEMO_SETTINGS_KEY);
    localStorage.removeItem(DEMO_GAMES_KEY);
  }

  window.StoreData = {
    isReal: Boolean(client),
    client,
    listGames,
    upsertGame,
    deleteGame,
    getSettings,
    saveSettings,
    listOffers,
    upsertOffer,
    deleteOffer,
    listPromoImages,
    uploadPromoImage,
    updatePromoImage,
    deletePromoImage,
    listReviews,
    uploadReview,
    updateReview,
    deleteReview,
    resetDemo
  };
})();

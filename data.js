// طبقة البيانات: بتشتغل بوضعين
// 1) وضع حقيقي: Supabase (لو القيم موجودة في config.js)
// 2) وضع تجريبي: localStorage في متصفحك بس (للتجربة قبل الربط)
(function () {
  const cfg = window.STORE_CONFIG;
  const DEMO_OFFERS_KEY = "uc-store-demo-offers-v2";
  const DEMO_SETTINGS_KEY = "uc-store-demo-settings-v2";
  const DEMO_GAMES_KEY = "uc-store-demo-games-v2";
  let client = null;

  if (cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase) {
    client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
  }

  const defaultSettings = () => ({
    storeName: cfg.storeName,
    tagline: cfg.storeTagline,
    whatsappNumber: cfg.whatsappNumber,
    telegramUrl: cfg.telegramUrl,
    paymentMethods: [...cfg.paymentMethods],
    announcement: { ...cfg.announcement }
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
        paymentMethods: Array.isArray(data.payment_methods) && data.payment_methods.length
          ? data.payment_methods : [...cfg.paymentMethods],
        announcement: {
          enabled: Boolean(data.announcement_enabled),
          title: data.announcement_title || "",
          text: data.announcement_text || "",
          buttonText: data.announcement_button || "شوف العروض",
          endsAt: data.announcement_ends_at || ""
        }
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
        payment_methods: settings.paymentMethods,
        announcement_enabled: Boolean(settings.announcement?.enabled),
        announcement_title: settings.announcement?.title || "",
        announcement_text: settings.announcement?.text || "",
        announcement_button: settings.announcement?.buttonText || "",
        announcement_ends_at: settings.announcement?.endsAt || null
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
    resetDemo
  };
})();

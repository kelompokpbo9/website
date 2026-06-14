/* ─────────────────────────────────────────────
   SkinManager  [REFACTORED — OCP-friendly]
   Probabilitas rarity didefinisikan deklaratif via tabel.
   Untuk menambah rarity baru (mis. "mythic"), CUKUP tambah
   entri di RARITY_WEIGHTS — tanpa mengubah method rollGacha().
───────────────────────────────────────────── */
class SkinManager {
  // Definisikan bobot rarity sekali di sini.
  // Bobot bersifat relatif (akan dijumlahkan jadi 100%).
  static RARITY_WEIGHTS = [
    { rarity: "common",  weight: 50 },
    { rarity: "rare",    weight: 35 },
    { rarity: "epic",    weight: 10 },
    { rarity: "legend",  weight: 5  },
  ];

  static GACHA_TABLE = [
    { key: "biru",    name: "Blue Plane",    rarity: "common" },
    { key: "kuning",  name: "Yellow Plane",  rarity: "common" },
    { key: "pink",    name: "Pink Plane",    rarity: "common" },
    { key: "merah",   name: "Red Plane",     rarity: "common" },
    { key: "agent",   name: "Agent Plane",   rarity: "rare" },
    { key: "phoenix", name: "Phoenix Plane", rarity: "rare" },
    { key: "magma",   name: "Magma Plane",   rarity: "rare" },
    { key: "cosmic",  name: "Cosmic Plane",  rarity: "epic" },
    { key: "glitch",  name: "Glitch Plane",  rarity: "epic" },
    { key: "neon",    name: "Neon Plane",    rarity: "legend" },
  ];

  constructor(planeEl) {
    this.planeEl = planeEl;
    this.currentSkin =
      localStorage.getItem("currentSkin") || "aset/pesawat.png";
    this.unlockedMap = JSON.parse(localStorage.getItem("skins")) || {
      biru: false, kuning: false, pink: false, merah: false,
      agent: false, phoenix: false, magma: false,
      cosmic: false, glitch: false, neon: false,
    };
    this.planeEl.src = this.currentSkin;
  }

  equipSkin(imgPath, skinEl) {
    if (skinEl.classList.contains("locked")) return;
    document.querySelectorAll(".skin")
      .forEach((s) => s.classList.remove("active"));
    skinEl.classList.add("active");
    this.planeEl.src = imgPath;
    this.currentSkin = imgPath;
    localStorage.setItem("currentSkin", imgPath);
  }

  unlockSkin(key) {
    this.unlockedMap[key] = true;
    localStorage.setItem("skins", JSON.stringify(this.unlockedMap));
  }

  /** OCP: menambah rarity baru tidak mengubah method ini. */
  rollGacha() {
    const rarity = this._pickRarityByWeight();
    const pool = SkinManager.GACHA_TABLE.filter((x) => x.rarity === rarity);
    const picked = pool[Math.floor(Math.random() * pool.length)];
    this.unlockSkin(picked.key);
    return picked;
  }

  _pickRarityByWeight() {
    const total = SkinManager.RARITY_WEIGHTS.reduce((s, r) => s + r.weight, 0);
    let r = Math.random() * total;
    for (const entry of SkinManager.RARITY_WEIGHTS) {
      r -= entry.weight;
      if (r <= 0) return entry.rarity;
    }
    return SkinManager.RARITY_WEIGHTS[0].rarity;
  }

  refreshShopUI() {
    document.querySelectorAll(".skin").forEach((skinEl) => {
      const src = skinEl.querySelector("img").src;
      for (const [key, unlocked] of Object.entries(this.unlockedMap)) {
        if (src.includes(key) && unlocked) skinEl.classList.remove("locked");
      }
    });
  }
}

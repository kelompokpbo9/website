/* ─────────────────────────────────────────────
   BackgroundManager
   Cycle:
   0-99     = Pagi
   100-199  = Sore
   200-299  = Malam
   300-399  = Pagi lagi
───────────────────────────────────────────── */

class BackgroundState extends GameEntity {
  constructor(
    gameEl,
    cityEl,
    cloudEl,
    platformEl,
    cityImage,
    cloudImage,
    platformImage,
    bgColor,
    label,
  ) {
    super();

    this.gameEl = gameEl;
    this.cityEl = cityEl;
    this.cloudEl = cloudEl;
    this.platformEl = platformEl;

    this.cityImage = cityImage;
    this.cloudImage = cloudImage;
    this.platformImage = platformImage;

    this.bgColor = bgColor;
    this.label = label;

    implementsInterface(this, IRenderable);
  }

  render() {
    this.cityEl.src = this.cityImage;
    this.cloudEl.src = this.cloudImage;
    this.platformEl.src = this.platformImage;

    this.gameEl.style.background = this.bgColor;
  }
}

class MorningBackground extends BackgroundState {
  constructor(gameEl, cityEl, cloudEl, platformEl) {
    super(
      gameEl,
      cityEl,
      cloudEl,
      platformEl,
      "aset/kota.png",
      "aset/awan.png",
      "aset/platform.png",
      "linear-gradient(#5fa8ff, #a8d8ff)",
      "Pagi",
    );
  }
}

class EveningBackground extends BackgroundState {
  constructor(gameEl, cityEl, cloudEl, platformEl) {
    super(
      gameEl,
      cityEl,
      cloudEl,
      platformEl,
      "aset/sore.png",
      "aset/sorewan.png",
      "aset/sorepath.png",
      "linear-gradient(#ffb347, #ecb683)",
      "Sore",
    );
  }
}

class NightBackground extends BackgroundState {
  constructor(gameEl, cityEl, cloudEl, platformEl) {
    super(
      gameEl,
      cityEl,
      cloudEl,
      platformEl,
      "aset/malam.png",
      "aset/malamwan.png",
      "aset/malampath.png",
      "linear-gradient(#2c3e50, #28364b)",
      "Malam",
    );
  }
}

class BackgroundManager {
  constructor() {
    this.gameEl = document.querySelector(".game");

    this.cityEl = document.getElementById("cityBg");
    this.cloudEl = document.getElementById("cloudBg");
    this.platformEl = document.getElementById("platformBg");

    this.morning = new MorningBackground(
      this.gameEl,
      this.cityEl,
      this.cloudEl,
      this.platformEl,
    );

    this.evening = new EveningBackground(
      this.gameEl,
      this.cityEl,
      this.cloudEl,
      this.platformEl,
    );

    this.night = new NightBackground(
      this.gameEl,
      this.cityEl,
      this.cloudEl,
      this.platformEl,
    );

    this.current = null;
  }

  applyForScore(score) {
    const cycle = Math.floor(score / 100) % 3;

    let target;

    if (cycle === 0) {
      target = this.morning;
    } else if (cycle === 1) {
      target = this.evening;
    } else {
      target = this.night;
    }

    // Hindari render ulang yang sama
    if (this.current === target.label) return;

    this.current = target.label;

    target.render();
  }

  reset() {
    this.current = null;

    this.morning.render();

    this.current = this.morning.label;
  }
}

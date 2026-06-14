/* ─────────────────────────────────────────────
   1. AudioManager
   Tanggung jawab: play/stop/mute semua audio
───────────────────────────────────────────── */
class AudioManager {
  constructor() {
    this.coinSound = new Audio("audio/coin1.wav");
    this.deathSound = new Audio("audio/death.wav");
    this.gachaSound = new Audio("audio/gacha.wav");
    this.scoreSound = new Audio("audio/score1.wav");
    this.jumpSound = new Audio("audio/up.wav");
    this.menuMusic = new Audio("audio/menu_backsound.mp3");
    this.exitSound = new Audio("audio/exit.mp3");

    this.musicOn = localStorage.getItem("musicOn") !== "false";
    this.fxOn = localStorage.getItem("fxOn") !== "false";
  }

  // Public method
  playMusic() {
    if (!this.musicOn) return;
    if (this.menuMusic.paused) {
      this.menuMusic.loop = true;
      this.menuMusic.volume = 0.4;
      this.menuMusic
        .play()
        .catch((err) => console.warn("Autoplay blocked:", err));
    }
  }

  // Public method
  stopMusic() {
    this.menuMusic.pause();
    this.menuMusic.currentTime = 0;
  }

  // Private method
  _playSFX(audio) {
    if (!this.fxOn) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }

  // Public method
  playCoin() {
    this._playSFX(this.coinSound);
  }
  // Public method
  playDeath() {
    this._playSFX(this.deathSound);
  }
  // Public method
  playGacha() {
    this._playSFX(this.gachaSound);
  }
  // Public method
  playScore() {
    this._playSFX(this.scoreSound);
  }
  // Public method
  playJump() {
    this._playSFX(this.jumpSound);
  }
  // Public method
  playExit() {
    this._playSFX(this.exitSound);
  }

  // Public method
  setMusic(on) {
    this.musicOn = on;
    localStorage.setItem("musicOn", on);
    on ? this.playMusic() : this.stopMusic();
  }

  // Public method
  setFX(on) {
    this.fxOn = on;
    localStorage.setItem("fxOn", on);
  }

  // Public method
  /** Unlock autoplay policy browser (butuh interaksi user pertama) */
  unlockOnFirstInteraction(callback) {
    const events = ["click", "touchstart", "keydown"];
    const unlock = () => {
      callback();
      events.forEach((ev) => window.removeEventListener(ev, unlock));
    };
    events.forEach((ev) => window.addEventListener(ev, unlock, { once: true }));
  }
}

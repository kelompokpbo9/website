/* ─────────────────────────────────────────────
   12. Game  [Orchestrator — ringan & bersih]
   Tanggung jawab: inisialisasi & koordinasi saja
   Tidak ada logika detail di sini.
───────────────────────────────────────────── */
class Game {
  // Private properties
  _running = false;

  constructor() {
    const firestoreDB = typeof db !== "undefined" ? db : null;

    // DIP: Game depend pada ABSTRAKSI ILeaderboardRepository.
    // Pemilihan implementasi (Firestore vs Local) terpusat di sini.
    const leaderboardRepo = firestoreDB
      ? new FirestoreLeaderboardRepository(firestoreDB)
      : new LocalLeaderboardRepository();

    this.audio = new AudioManager();
    this.score = new ScoreManager(leaderboardRepo);
    this.skin = new SkinManager(document.querySelector(".plane"));
    this.ui = new UIManager();
    this.input = new InputHandler();

    this.player = new Player(
      document.querySelector(".plane-box"),
      document.querySelector(".plane-hitbox"),
    );

    this.obstacles = new ObstacleManager(document.getElementById("obstacles"));

    this.collision = new CollisionDetector(
      document.getElementById("ground"),
      document.getElementById("ceiling"),
    );

    this.loop = new GameLoop(() => this._tick());

    this._bindStaticUI();
  }

  // Private method
  /** Binding tombol yang tidak berubah selama sesi */
  _bindStaticUI() {
    this.input.onJump(() => {
      if (!this._running) return;
      this.player.jump();
      this.audio.playJump();
    });

    document.getElementById("cancelExit").addEventListener("click", () => {
      this.ui.closeExit();
      this.audio.exitSound.pause();
      this.audio.exitSound.currentTime = 0;
    });
    document
      .getElementById("confirmExit")
      .addEventListener("click", () => window.close());

    document
      .getElementById("musicToggle")
      .addEventListener("change", (e) => this.audio.setMusic(e.target.checked));
    document
      .getElementById("fxToggle")
      .addEventListener("change", (e) => this.audio.setFX(e.target.checked));
  }

  // Public method
  /** Dipanggil satu kali saat DOMContentLoaded */
  init() {
    document.getElementById("musicToggle").checked = this.audio.musicOn;
    document.getElementById("fxToggle").checked = this.audio.fxOn;

    const saved = localStorage.getItem("playerName") || "";
    document.getElementById("playerName").value = saved;

    this.ui.updatePlayerName();
    this.ui.refreshCoin(this.score.coin);
    this.skin.refreshShopUI();

    this.audio.unlockOnFirstInteraction(() => {
      if (this.audio.musicOn && !this._running) this.audio.playMusic();
    });
  }

  // Private method
  // ── Per-frame update — dipanggil oleh GameLoop ──
  _tick() {
    this.player.update();

    this.obstacles.update(this.player.getRect(), () => {
      this.score.increment();
      this.ui.refreshScore(this.score.score);
      this.audio.playScore();
    });

    if (this.collision.check(this.player.getRect(), this.obstacles.getAll())) {
      this._gameOver();
    }
  }

  // ── Public API ──

  // Public method
  start() {
    this.audio.stopMusic();
    this._running = true;
    this.score.reset();
    this.player.reset();
    this.ui.showGameScreen();
    this.ui.refreshCoin(this.score.coin);
    this.ui.refreshScore(0);
    this.obstacles.startSpawning(1200);
    this.loop.start();
  }

  // Public method
  restart() {
    this.audio.stopMusic();
    location.reload();
  }

  // Public method
  gacha() {
    if (!this.score.spendCoins(50)) {
      alert("Not enough coins!");
      return;
    }
    this.audio.playGacha();
    this.ui.refreshCoin(this.score.coin);
    this.ui.animateGachaRoll(() => {
      const result = this.skin.rollGacha();
      this.ui.showGachaResult(result);
      this.skin.refreshShopUI();
    });
  }

  // Public method
  showScore() {
    this.ui.updatePlayerName();
    this.ui.showHighScore();
    this.score
      .loadLeaderboard()
      .then((entries) => this.ui.renderLeaderboard(entries));
  }

  // Public method
  saveSettings() {
    const name = document
      .getElementById("playerName")
      .value.trim()
      .toLowerCase();
    if (!name) {
      alert("Please enter a valid name!");
      return;
    }
    localStorage.setItem("playerName", name);
    this.ui.updatePlayerName();
    this.audio.setMusic(document.getElementById("musicToggle").checked);
    this.audio.setFX(document.getElementById("fxToggle").checked);
    this.ui.showSaveNotification(`✅ Name changed to ${name}`);
  }

  // ── Private ──

  // Private method
  _gameOver() {
    this.loop.stop();
    this.obstacles.stopSpawning();
    this._running = false;

    this.audio.playDeath();
    this.score.finalizeHighScore();

    const reward = this.score.calcReward();
    const coinBefore = this.score.coin;
    this.score.addCoins(reward);

    this.ui.showGameOverPanel(this.score.score, this.score.highScore, reward);
    this.ui.animateCoinReward(coinBefore, this.score.coin, this.audio);

    const name = localStorage.getItem("playerName") || "Player";
    this.score.saveLeaderboard(name);

    if (this.audio.musicOn) this.audio.playMusic();
  }
}

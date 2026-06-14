/* ─────────────────────────────────────────────
   9. UIManager
   Tanggung jawab: semua manipulasi DOM & panel
───────────────────────────────────────────── */
class UIManager {
  constructor() {
    this.scoreEl = document.getElementById("score");
    this.coinTextEl = document.getElementById("cointext");
    this.playerDisplay = document.getElementById("playerDisplay");
    this.settingsIcon = document.getElementById("settingsIcon");
    this.gameOverPanel = document.getElementById("gameOverPanel");
    this.highScorePanel = document.getElementById("highScorePanel");
    this.shopPanel = document.getElementById("shopPanel");
    this.settingsPanel = document.getElementById("settingsPanel");
    this.exitPanel = document.getElementById("exitPanel");
    this.title = document.querySelector(".title");
    this.buttons = document.querySelector(".buttons");
    this.saveNotification = document.getElementById("saveNotification");

    // BackgroundManager menangani siklus pagi ↔ malam tiap 100 poin
    this.background = new BackgroundManager();
  }

  // ── Refresh nilai ──
  // Public method
  refreshCoin(amount) {
    this.coinTextEl.innerText = amount;
  }
  // Public method
  refreshScore(amount) {
    this.scoreEl.innerText = amount;
    this.updateBackground(amount);
  }

  // ── Update Background berdasarkan skor (siklus per 100 poin) ──
  // 0–99 pagi, 100–199 malam, 200–299 pagi, 300–399 malam, dst.
  updateBackground(score) {
    this.background.applyForScore(score);
  }

  // ── Transisi layar ──
  // Public method
  showGameScreen() {
    this.title.style.display = "none";
    this.buttons.style.display = "none";
    this.scoreEl.style.display = "block";
    this.playerDisplay.style.display = "none";
    this.settingsIcon.style.display = "none";
    this.background.reset(); // Reset ke pagi saat mulai game
  }

  // Public method
  showMenuOverlays() {
    this.playerDisplay.style.display = "block";
    this.settingsIcon.style.display = "block";
  }

  // ── Game Over Panel ──
  // Public method
  showGameOverPanel(score, highScore, reward) {
    document.getElementById("finalScore").innerText = score;
    document.getElementById("finalHighScore").innerText = highScore;
    document.getElementById("coinReward").innerText = reward;
    this.gameOverPanel.style.bottom = "200px";
    this.showMenuOverlays();
  }

  // Public method
  /** Animasi koin naik dari startCoin ke endCoin */
  animateCoinReward(startCoin, endCoin, audioManager) {
    if (endCoin <= startCoin) return;
    let current = startCoin;
    const timer = setInterval(() => {
      current++;
      this.coinTextEl.innerText = current;
      audioManager.playCoin();
      if (current >= endCoin) clearInterval(timer);
    }, 40);
  }

  // ── High Score Panel ──
  // Public method
  showHighScore() {
    this.highScorePanel.style.bottom = "200px";
  }
  // Public method
  closeHighScore() {
    this.highScorePanel.style.bottom = "-1000px";
  }

  // Public method
  showSaveNotification(message) {
    this.saveNotification.innerText = message;
    this.saveNotification.style.top = "30px";

    setTimeout(() => {
      this.saveNotification.style.top = "-100px";
    }, 2000);
  }

  // Public method
  renderLeaderboard(entries) {
    const list = document.getElementById("highScoreList");
    list.innerHTML = "";

    if (!entries?.length) {
      list.innerHTML = "<p>No scores yet!</p>";
      return;
    }

    const COLORS = ["gold", "#3affff", "#f7af67"];
    const GLOWS = ["gold", "#3aa0ff", "#c06c19"];

    entries.forEach(({ rank, name, score }) => {
      const p = document.createElement("p");
      p.textContent = `${rank}. ${name} : ${score}`;
      p.style.fontWeight = "bold";
      p.style.fontSize = "1.3em";
      const i = rank - 1;
      p.style.color = i < 3 ? COLORS[i] : "white";
      p.style.textShadow =
        i < 3
          ? `0 0 15px ${GLOWS[i]}, 0 0 5px #fff, 2px 2px 4px #000`
          : "0 0 5px #fff, 2px 2px 4px #000";
      list.appendChild(p);
    });
  }

  // ── Shop Panel ──
  // Public method
  openShop() {
    this.shopPanel.style.bottom = "150px";
  }
  // Public method
  closeShop() {
    this.shopPanel.style.bottom = "-500px";
  }

  // Public method
  showGachaResult(result) {
    const el = document.getElementById("gachaResult");
    el.className = result.rarity;
    el.innerText = `🎉 ${result.name} (${result.rarity.toUpperCase()})`;
  }

  // Public method
  animateGachaRoll(onFinish) {
    const el = document.getElementById("gachaResult");
    const preview = ["Common", "Rare", "Epic", "Legendary"];
    let count = 0;
    const timer = setInterval(() => {
      el.innerText =
        "Rolling... " + preview[Math.floor(Math.random() * preview.length)];
      if (++count > 95) {
        clearInterval(timer);
        onFinish();
      }
    }, 100);
  }

  // ── Settings Panel ──
  // Public method
  openSettings() {
    this.settingsPanel.style.bottom = "200px";
  }
  // Public method
  closeSettings() {
    this.settingsPanel.style.bottom = "-400px";
  }

  // ── Exit Panel ──
  // Public method
  openExit() {
    this.exitPanel.style.bottom = "200px";
  }
  // Public method
  closeExit() {
    this.exitPanel.style.bottom = "-500px";
  }

  // ── Player Name ──
  // Public method
  updatePlayerName() {
    this.playerDisplay.innerText =
      localStorage.getItem("playerName") || "Player";
  }
}

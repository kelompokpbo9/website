/* ─────────────────────────────────────────────
   ScoreManager  [REFACTORED]
   Tanggung jawab TUNGGAL: kelola score, coin, & high score.
   Persistensi leaderboard di-DELEGASIKAN ke
   ILeaderboardRepository (DIP) → tidak tahu Firestore.
───────────────────────────────────────────── */
class ScoreManager {
  constructor(leaderboardRepo) {
    // Validasi kontrak (depend on abstraction, not concretion)
    implementsInterface(leaderboardRepo, ILeaderboardRepository);
    this.repo = leaderboardRepo;

    this.score = 0;
    this.coin = parseInt(localStorage.getItem("coin") || "0");
    this.highScore = parseInt(localStorage.getItem("highScore") || "0");
  }

  increment() {
    this.score += 1;
  }
  reset() {
    this.score = 0;
  }

  spendCoins(amount) {
    if (this.coin < amount) return false;
    this.coin -= amount;
    this._saveCoin();
    return true;
  }

  addCoins(amount) {
    this.coin += amount;
    this._saveCoin();
  }

  finalizeHighScore() {
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem("highScore", this.highScore.toString());
    }
  }

  calcReward() {
    return Math.floor(this.score / 2) + 1;
  }

  // Delegasi ke repository (tidak tahu Firestore vs Local)
  async saveLeaderboard(name) {
    return this.repo.save(name, this.highScore);
  }

  async loadLeaderboard() {
    return this.repo.load();
  }

  _saveCoin() {
    localStorage.setItem("coin", this.coin.toString());
  }
}

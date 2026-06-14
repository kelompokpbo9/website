/* ─────────────────────────────────────────────
   5. ObstacleManager  [BARU]
   Tanggung jawab: spawn, move, dan destroy semua obstacle
───────────────────────────────────────────── */
class ObstacleManager {
  constructor(container) {
    this.container = container;
    this.obstacles = [];
    this._interval = null;
  }

  // Public method
  startSpawning(intervalMs = 1200) {
    this._interval = setInterval(() => this.spawn(), intervalMs);
  }

  // Public method
  stopSpawning() {
    clearInterval(this._interval);
    this._interval = null;
  }

  // Public method
  spawn() {
    this.obstacles.push(new Obstacle(this.container));
  }

  // Public method
  /**
   * Gerakkan semua obstacle & cek passed.
   * @param {DOMRect}  planeRect
   * @param {Function} onPassed - dipanggil saat pesawat berhasil lewat
   */
  update(planeRect, onPassed) {
    this.obstacles = this.obstacles.filter((obs) => {
      obs.move();

      if (!obs.passed && obs.isPassed(planeRect)) {
        obs.passed = true;
        onPassed(obs);
      }

      if (obs.isOffScreen()) {
        obs.destroy();
        return false;
      }
      return true;
    });
  }

  // Public method
  getAll() {
    return this.obstacles;
  }

  // Public method
  reset() {
    this.obstacles.forEach((o) => o.destroy());
    this.obstacles = [];
    this.stopSpawning();
  }
}

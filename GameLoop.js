/* ─────────────────────────────────────────────
   11. GameLoop  [BARU]
   Tanggung jawab: requestAnimationFrame wrapper
───────────────────────────────────────────── */
class GameLoop {
  constructor(updateFn) {
    this.updateFn = updateFn;
    this._active = false;
    this._rafId = null;
  }

  // Public method
  start() {
    this._active = true;
    this._tick();
  }

  // Public method
  stop() {
    this._active = false;
    if (this._rafId) cancelAnimationFrame(this._rafId);
  }

  // Private method
  _tick() {
    if (!this._active) return;
    this.updateFn();
    this._rafId = requestAnimationFrame(() => this._tick());
  }
}

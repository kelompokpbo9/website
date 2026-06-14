/* ─────────────────────────────────────────────
   10. InputHandler  [BARU]
   Tanggung jawab: semua input user → satu callback jump
───────────────────────────────────────────── */
class InputHandler {
  constructor() {
    this._jumpCb = null;
  }

  // Public method
  onJump(callback) {
    this._jumpCb = callback;
    document.addEventListener("keydown", (e) => {
      if (e.code === "Space") this._trigger();
    });
    document.addEventListener("touchstart", () => this._trigger());
    document.addEventListener("click", () => this._trigger());
  }

  // Private method
  _trigger() {
    this._jumpCb?.();
  }
}

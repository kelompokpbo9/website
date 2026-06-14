/* ─────────────────────────────────────────────
   6. PhysicsEngine  [BARU]
   Tanggung jawab: gravitasi, velocity, posisi Y
───────────────────────────────────────────── */
class PhysicsEngine {
  constructor({ gravity = 0.4, jumpForce = -7 } = {}) {
    this.gravity = gravity;
    this.jumpForce = jumpForce;
    this.y = -50;
    this.velocity = 0;
  }

  // Public method
  reset() {
    this.y = -50;
    this.velocity = 0;
  }
  // Public method
  applyJump() {
    this.velocity = this.jumpForce;
  }

  // Public method
  /** Hitung satu frame → return posisi Y terbaru */
  tick() {
    this.velocity += this.gravity;
    this.y += this.velocity;
    return this.y;
  }
}

/* ─────────────────────────────────────────────
   Player  (SUBCLASS #1 dari GameEntity)
   Implements: IUpdatable, IRenderable
   Tanggung jawab: representasi pesawat di layar
   Delegate fisika ke PhysicsEngine
───────────────────────────────────────────── */
class Player extends GameEntity {
  constructor(planeBoxEl, hitboxEl) {
    super(); // panggil constructor abstract parent

    this.planeBox = planeBoxEl;
    this.hitboxEl = hitboxEl;
    this.physics = new PhysicsEngine();

    // Validasi bahwa class ini benar-benar implement interface
    implementsInterface(this, IUpdatable);
    implementsInterface(this, IRenderable);
  }

  // Public method
  reset() {
    this.physics.reset();
  }

  // Public method
  jump() {
    this.physics.applyJump();
  }

  // Override abstract method (IUpdatable)
  update() {
    const y = this.physics.tick();
    this._lastY = y;
    this.render();
  }

  // Override abstract method (IRenderable)
  render() {
    this.planeBox.style.transform = `translateY(${this._lastY ?? 0}px)`;
  }

  // Public method
  getRect() {
    return this.hitboxEl.getBoundingClientRect();
  }
}

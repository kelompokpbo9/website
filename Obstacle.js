/* ─────────────────────────────────────────────
   Obstacle  (SUBCLASS #2 dari GameEntity)
   Implements: IUpdatable, IRenderable
   Tanggung jawab: SATU pasang rintangan (DOM + data)
───────────────────────────────────────────── */
class Obstacle extends GameEntity {
  // Public static properties
  static GAME_HEIGHT = 600;
  static GROUND_H = 40;
  static GAP = 160;
  static MIN_H = 100;
  static START_X = 400;
  static IMG_SRC = "aset/gedung.png";

  constructor(container) {
    super(); // panggil constructor abstract parent

    this.passed = false;
    this.x = Obstacle.START_X;
    this.speed = 3;
    this.el = this._build(container);

    // Validasi interface
    implementsInterface(this, IUpdatable);
    implementsInterface(this, IRenderable);
  }

  // Private method
  _build(container) {
    const maxH = Obstacle.GAME_HEIGHT - Obstacle.GROUND_H - Obstacle.GAP - 80;
    const bottomH = Math.floor(
      Math.random() * (maxH - Obstacle.MIN_H) + Obstacle.MIN_H,
    );
    const topH =
      Obstacle.GAME_HEIGHT - Obstacle.GROUND_H - Obstacle.GAP - bottomH;

    const pair = document.createElement("div");
    pair.classList.add("obstacle-pair");

    const makeSection = (cls, height) => {
      const hb = document.createElement("div");
      const img = document.createElement("img");
      hb.classList.add("hitbox", cls);
      img.src = Obstacle.IMG_SRC;
      img.classList.add("obstacle-img", cls);
      hb.style.height = height + "px";
      img.style.height = height + "px";
      return [hb, img];
    };

    const [topHb, topImg] = makeSection("top", topH);
    const [botHb, botImg] = makeSection("bottom", bottomH);

    pair.append(topHb, botHb, topImg, botImg);
    container.appendChild(pair);
    return pair;
  }

  // Override abstract method (IUpdatable)
  update() {
    this.x -= this.speed;
    this.render();
  }

  // Override abstract method (IRenderable)
  render() {
    this.el.style.left = this.x + "px";
  }

  // Public method (alias supaya ObstacleManager lama tetap kompatibel)
  move(speed = 3) {
    this.speed = speed;
    this.update();
  }

  // Public method
  isOffScreen() {
    return this.x < -100;
  }

  // Override (extend) destroy() dari abstract parent
  destroy() {
    super.destroy(); // mark inactive
    this.el.remove();
  }

  // Public method
  getHitboxes() {
    return this.el.querySelectorAll(".hitbox");
  }

  // Public method
  isPassed(planeRect) {
    return this.el.getBoundingClientRect().right < planeRect.left;
  }
}

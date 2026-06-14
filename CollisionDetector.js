/* ─────────────────────────────────────────────
   7. CollisionDetector  [BARU]
   Tanggung jawab: deteksi tabrakan antara pesawat & lingkungan
───────────────────────────────────────────── */
class CollisionDetector {
  constructor(groundEl, ceilingEl) {
    this.groundEl = groundEl;
    this.ceilingEl = ceilingEl;
  }

  // Public method
  /** Return true jika ada tabrakan */
  check(planeRect, obstacles) {
    return (
      this._hitsGround(planeRect) ||
      this._hitsCeiling(planeRect) ||
      this._hitsObstacles(planeRect, obstacles)
    );
  }

  // Private method
  _hitsGround(r) {
    return r.bottom >= this.groundEl.getBoundingClientRect().top;
  }

  // Private method
  _hitsCeiling(r) {
    return r.top <= this.ceilingEl.getBoundingClientRect().bottom;
  }

  // Private method
  _hitsObstacles(planeRect, obstacles) {
    for (const obs of obstacles) {
      for (const hb of obs.getHitboxes()) {
        const o = hb.getBoundingClientRect();
        if (
          planeRect.left < o.right &&
          planeRect.right > o.left &&
          planeRect.top < o.bottom &&
          planeRect.bottom > o.top
        )
          return true;
      }
    }
    return false;
  }
}

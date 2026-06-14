/* ─────────────────────────────────────────────
   BOOTSTRAP
───────────────────────────────────────────── */
let game;

document.addEventListener("DOMContentLoaded", () => {
  game = new Game();
  game.init();

  // Hide exit button jika tidak dalam PWA mode
  const isPWA =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone ||
    document.referrer.includes("android-app://");

  if (!isPWA) {
    const exitBtn = document.querySelector(".exit-btn");
    if (exitBtn) {
      exitBtn.style.display = "none";
    }
  }
});

// Global wrappers → HTML onclick tidak perlu diubah sama sekali
// Public function
function startGame() {
  return game.start();
}
// Public function
function restartGame() {
  return game.restart();
}
// Public function
function showScore() {
  return game.showScore();
}
// Public function
function openShop() {
  return game.ui.openShop();
}
// Public function
function closeShop() {
  return game.ui.closeShop();
}
// Public function
function closeHighScore() {
  return game.ui.closeHighScore();
}
// Public function
function gacha() {
  return game.gacha();
}
// Public function
function equipSkin(img, el) {
  return game.skin.equipSkin(img, el);
}
// Public function
function exitGame() {
  game.audio.playExit();
  return game.ui.openExit();
}
// Public function
function openSettings() {
  return game.ui.openSettings();
}
// Public function
function saveSettings() {
  return game.saveSettings();
}
// Public function
function closeSettings() {
  return game.ui.closeSettings();
}
// Public function
function toggleSound() {
  return game.audio.toggle();
}
// Public function
function toggleMusic() {
  return game.audio.toggleMusic();
}

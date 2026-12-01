
async function setup() {
  const canvas = createCanvas(CONFIG.width, CONFIG.height);
  canvas.elt.oncontextmenu = function() { return false; };

  try {
    await loadGameAssets();
    startNewGame();
    GAME.ready = true;
  } catch (error) {
    console.log(error);
    GAME.loadError = String(error);
  }
}

function draw() {
  background(8, 10, 12);

  if (!GAME.ready) {
    let message = "Loading game images...";

    if (GAME.loadError !== "") {
      message = "Image load failed. Check console.";
    }

    fill(245);
    textAlign(CENTER, CENTER);
    textSize(18);
    text(message, width / 2, height / 2);
    return;
  }

  const dt = min(deltaTime, 50) / 1000;
  const now = millis();

  updateAim(dt);
  updateCamera(dt);

  if (!GAME.gameOver) updateWorld(dt, now);

  drawWorld(now);
  if (GAME.aimProgress < 1) drawRifle();
  drawScopeOverlay();
  drawHUD(now);
  drawEffects(now);
}

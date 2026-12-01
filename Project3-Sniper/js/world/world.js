
function updateWorld(dtSeconds, now) {
  updateSoldiers(dtSeconds);
  updateGroundSpotters(dtSeconds, now);
  updateTanks(dtSeconds, now);
  checkPlayerWin();
}

function checkPlayerWin() {
  if (GAME.gameOver) return;

  // Check soldiers
  for (const soldier of GAME.soldiers) {
    if (soldier.alive && soldier.state !== "escaped") return;
  }

  // Check ground spotters
  for (const spotter of GAME.groundSpotters) {
    if (spotter.alive) return;
  }

  // Check tanks
  for (const tank of GAME.tanks) {
    if (tank.alive) return;
  }

  GAME.gameWon = true;
  GAME.gameOver = true;
}

function drawWorld(now) {
  push();

  // Camera movement
  translate(width / 2 - CAMERA.x * CAMERA.zoom,
            height / 2 - CAMERA.y * CAMERA.zoom);
  scale(CAMERA.zoom);

  // Background
  image(ASSETS.background, 0, 0, GAME.worldW, GAME.worldH);
  drawTrees(0);
  drawBackgroundHill();

  // Enemies
  drawSoldiers();
  drawTanks(now);
  drawGroundSpotters();

  // Foreground
  drawTrees(1);
  drawForestHill();

  pop();
}

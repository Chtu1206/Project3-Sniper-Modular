
function toggleScope() {
  if (!GAME.ready || GAME.gameOver) return;
  GAME.scoped = !GAME.scoped;
}

function mousePressed() {
  if (mouseButton === RIGHT) {
    toggleScope();
  }
  if (mouseButton === LEFT) {
    firePlayerShot();
  }
  return false;
}

function keyPressed() {
  if (key === "p" || key === "P") firePlayerShot();
  if (key === "q" || key === "Q") toggleScope();
  if ((key === "r" || key === "R") && GAME.ready) startNewGame();
  return false;
}

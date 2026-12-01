
function drawRifle() {
  const t = smoothStep(GAME.aimProgress);

  const x = lerp(CONFIG.rifleX, width * CONFIG.aimTargetX, t);
  const y = lerp(CONFIG.rifleY, height * CONFIG.aimTargetY, t);
  const angle = lerp(CONFIG.rifleAngle, CONFIG.rifleAngle + CONFIG.aimAngleChange, t);
  const w = lerp(CONFIG.rifleWidth, CONFIG.rifleWidth * CONFIG.aimScale, t);
  const h = w * ASSETS.rifle.height / ASSETS.rifle.width;
  const fade = constrain((t - 0.70) / 0.22, 0, 1);

  push();
  translate(x, y);
  rotate(radians(angle));
  scale(-1, 1);
  imageMode(CENTER);

  drawingContext.save();
  drawingContext.imageSmoothingEnabled = false;

  tint(255, 255 * (1 - fade));
  image(ASSETS.rifle, 0, 0, w, h);
  noTint();

  drawingContext.restore();
  pop();
}


function drawScopeOverlay() {
  const t = smoothStep(GAME.aimProgress);
  const opacity = constrain((t - 0.88) / 0.12, 0, 1);

  if (opacity <= 0) return;

  const cx = width / 2;
  const cy = height / 2;
  const radius = 205;
  const cover = max(width, height);

  push();

  // Dark area outside the scope
  noFill();
  stroke(8, 10, 12, 255 * opacity);
  strokeWeight(cover);
  circle(cx, cy, radius * 2 + cover);

  // Slight green tint inside scope
  noStroke();
  fill(45, 65, 55, 18 * opacity);
  circle(cx, cy, radius * 2);

  // Scope border
  noFill();
  stroke(10, 12, 14, 255 * opacity);
  strokeWeight(34);
  circle(cx, cy, radius * 2 + 32);

  stroke(78, 84, 87, 255 * opacity);
  strokeWeight(5);
  circle(cx, cy, radius * 2 + 13);

  stroke(22, 26, 29, 255 * opacity);
  strokeWeight(9);
  circle(cx, cy, radius * 2 + 2);

  // Crosshair
  stroke(16, 17, 16, 210 * opacity);
  strokeCap(SQUARE);
  strokeWeight(5);

  line(cx - 184, cy, cx - 32, cy);
  line(cx + 32, cy, cx + 184, cy);
  line(cx, cy - 184, cx, cy - 32);
  line(cx, cy + 32, cx, cy + 184);

  strokeWeight(1);
  line(cx - 32, cy, cx + 32, cy);
  line(cx, cy - 32, cx, cy + 32);

  noStroke();
  fill(16, 17, 16, 245 * opacity);
  circle(cx, cy, 3);

  pop();
}


const CAMERA = { x: 0, y: 0, normalZoom: 1, zoom: 1 };

function resetCamera() {
  CAMERA.normalZoom = max(width / GAME.worldW, height / GAME.worldH);
  CAMERA.zoom = CAMERA.normalZoom;
  CAMERA.x = GAME.worldW / 2;
  CAMERA.y = GAME.worldH / 2;
}

function updateAim(dtSeconds) {
  let direction = -1;
  if (GAME.scoped) direction = 1;

  GAME.aimProgress = constrain(
    GAME.aimProgress + direction * dtSeconds * 1000 / CONFIG.aimDurationMs,
    0, 1
  );
}

function updateCamera(dtSeconds) {
  const t = smoothStep(GAME.aimProgress);
  const zoomT = smoothStep(constrain((t - 0.32) / 0.68, 0, 1));

  CAMERA.zoom = lerp(CAMERA.normalZoom, CONFIG.scopeZoom, zoomT);

  // Mouse movement
  const mx = map(constrain(mouseX, 0, width), 0, width, -1, 1);
  const my = map(constrain(mouseY, 0, height), 0, height, -1, 1);

  // Normal camera position
  const availablePan = max(0, (GAME.worldW - width / CAMERA.normalZoom) / 2);
  const smallPan = min(CONFIG.normalPanPixels / CAMERA.normalZoom, availablePan);
  const normalX = GAME.worldW / 2 + mx * smallPan;
  const normalY = GAME.worldH / 2;

  // Scoped camera position
  const scopePanX = max(0, (GAME.worldW - width / CONFIG.scopeZoom) / 2);
  const scopePanY = max(0, (GAME.worldH - height / CONFIG.scopeZoom) / 2);
  const scopeX = GAME.worldW / 2 + mx * scopePanX;
  const scopeY = GAME.worldH / 2 + my * scopePanY;

  // Smooth movement
  const targetX = lerp(normalX, scopeX, t);
  const targetY = lerp(normalY, scopeY, t);
  const ease = 1 - pow(0.92, dtSeconds * 60);

  CAMERA.x = lerp(CAMERA.x, targetX, ease);
  CAMERA.y = lerp(CAMERA.y, targetY, ease);

  // Keep camera inside the map
  const halfW = width / (2 * CAMERA.zoom);
  const halfH = height / (2 * CAMERA.zoom);
  CAMERA.x = constrain(CAMERA.x, halfW, GAME.worldW - halfW);
  CAMERA.y = constrain(CAMERA.y, halfH, GAME.worldH - halfH);
}

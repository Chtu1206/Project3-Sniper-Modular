
const CONFIG = {
  width: 960,
  height: 540,
  scopeZoom: 1,
  normalPanPixels: 45,

  // Rifle
  rifleX: 810,
  rifleY: 480,
  rifleWidth: 550,
  rifleAngle: 100,
  aimDurationMs: 300,
  aimAngleChange: -35,
  aimScale: 1.20,
  aimTargetX: 0.60,
  aimTargetY: 1.05,

  // Player
  playerMaxHP: 1,
  playerShotCooldownMs: 300,

  // Tanks
  tankMaxRounds: 10,
  tankHP: 3,
  tankBlindHitChance: 0.002,
  tankAimedHitChance: 0.35,
  tankFireIntervalMs: 1450,

  // Spotters
  spotterDetectChance: 0.25,
  spotterHideMs: 2500,
  spotterPeekMs: 1100,

  showTreeHitboxes: false
};

function smoothStep(value) {
  const t = constrain(value, 0, 1);
  return t * t * (3 - 2 * t);
}

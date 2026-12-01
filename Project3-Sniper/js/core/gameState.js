
const GAME = {
  ready: false,
  loadError: "",
  worldW: 2048,
  worldH: 921,
  scoped: false,
  aimProgress: 0,
  soldiers: [],
  groundSpotters: [],
  tanks: [],
  trees: [],
  casualtyCount: 0,
  hp: 1,
  gameOver: false,
  gameWon: false,
  lastShotAt: -9999,
  shotFlashUntil: 0,
  damageFlashUntil: 0,
  message: "",
  messageUntil: 0
};

function startNewGame() {
  GAME.worldW = ASSETS.background.width;
  GAME.worldH = ASSETS.background.height;
  GAME.scoped = false;
  GAME.aimProgress = 0;
  GAME.casualtyCount = 0;
  GAME.hp = CONFIG.playerMaxHP;
  GAME.gameOver = false;
  GAME.gameWon = false;
  GAME.lastShotAt = -9999;
  GAME.shotFlashUntil = 0;
  GAME.damageFlashUntil = 0;

  createTreeLine();
  createSoldiers();
  createGroundSpotters();
  createTanks();
  resetCamera();

  showMessage("Q: SCOPE | LEFT CLICK: SHOOT | R: RESTART", 3800);
}

function showMessage(text, durationMs = 1800) {
  GAME.message = text;
  GAME.messageUntil = millis() + durationMs;
}

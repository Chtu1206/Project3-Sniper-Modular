
const SOLDIER_MARCH = {
  count: 4,
  startX: 2050,
  spacing: 65,
  groundY: 820,
  speed: 15,
  leftStopX: 80,
  runSpeed: 30,
  hideTime: 1200
};

function createSoldiers() {
  const sx = GAME.worldW / 2048;
  const sy = GAME.worldH / 921;
  GAME.soldiers = [];

  for (let i = 0; i < SOLDIER_MARCH.count; i++) {
    GAME.soldiers.push({
      x: (SOLDIER_MARCH.startX + i * SOLDIER_MARCH.spacing) * sx,
      y: SOLDIER_MARCH.groundY * sy,
      w: 14 * sx,
      h: 30 * sy,
      alive: true,
      state: "marching",
      marchSpeed: SOLDIER_MARCH.speed * sx,
      runSpeed: SOLDIER_MARCH.runSpeed * sx,
      leftStopX: (SOLDIER_MARCH.leftStopX + i * SOLDIER_MARCH.spacing) * sx,
      coverX: null,
      hideUntil: 0,
      stepOffset: i * 0.8
    });
  }
}

// Find the closest foreground tree to the left
function nextSoldierTree(x) {
  let closest = null;
  const sx = GAME.worldW / 2048;

  for (const tree of GAME.trees) {
    if (tree.layer !== 1) continue;
    if (tree.x >= x - 5 * sx) continue;

    if (closest === null || tree.x > closest.x) {
      closest = tree;
    }
  }
  return closest;
}

function chooseSoldierCover(s) {
  const tree = nextSoldierTree(s.x);

  if (tree !== null) {
    s.coverX = tree.x;
    s.state = "fleeing";
  } else {
    s.coverX = -s.w;
    s.state = "retreating";
  }
}

function updateSoldiers(dt) {
  const now = millis();

  for (const s of GAME.soldiers) {
    if (!s.alive) continue;

    // March in formation
    if (s.state === "marching") {
      s.x -= s.marchSpeed * dt;

      if (s.x <= s.leftStopX) {
        s.x = s.leftStopX;
        s.state = "waiting";
      }
    }

    // Run toward the next tree
    else if (s.state === "fleeing") {
      const distance = s.coverX - s.x;
      const step = s.runSpeed * dt;

      if (abs(distance) <= step) {
        s.x = s.coverX;
        s.state = "hiding";
        s.hideUntil = now + SOLDIER_MARCH.hideTime;
      } else if (distance > 0) {
        s.x += step;
      } else {
        s.x -= step;
      }
    }

    // Wait behind the tree
    else if (s.state === "hiding" && now >= s.hideUntil) {
      chooseSoldierCover(s);
    }

    // Leave the map after the last tree
    else if (s.state === "retreating") {
      s.x -= s.runSpeed * dt;

      if (s.x < -s.w) {
        s.state = "escaped";
      }
    }
  }
}

function drawSoldiers() {
  for (const s of GAME.soldiers) {
    if (!s.alive || s.state === "escaped") continue;

    let animationSpeed = 180;
    let stride = 0;

    if (s.state === "fleeing" || s.state === "retreating") {
      animationSpeed = 95;
    }

    if (s.state === "marching" ||
        s.state === "fleeing" ||
        s.state === "retreating") {
      stride = sin(millis() / animationSpeed + s.stepOffset) * 3;
    }

    push();
    noStroke();

    // Body and head
    fill(225, 42, 49);
    rect(s.x - s.w / 2, s.y - s.h, s.w, s.h * 0.82);

    fill(255, 120, 120);
    rect(s.x - s.w * 0.32, s.y - s.h,
         s.w * 0.64, s.h * 0.20);

    // Moving legs
    fill(170, 25, 33);
    rect(s.x - s.w * 0.35 + stride, s.y - s.h * 0.18,
         s.w * 0.28, s.h * 0.18);
    rect(s.x + s.w * 0.07 - stride, s.y - s.h * 0.18,
         s.w * 0.28, s.h * 0.18);

    pop();
  }
}

function soldierCoverReaction() {
  for (const s of GAME.soldiers) {
    if (!s.alive) continue;

    if (s.state === "marching" || s.state === "waiting") {
      chooseSoldierCover(s);
    }
  }
}

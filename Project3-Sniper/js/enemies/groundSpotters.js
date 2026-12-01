
function createGroundSpotters() {
  const sx = GAME.worldW / 2048;
  const sy = GAME.worldH / 921;
  const positions = [2080, 2210];

  GAME.groundSpotters = [];

  for (let i = 0; i < positions.length; i++) {
    GAME.groundSpotters.push({
      x: positions[i] * sx,
      y: SOLDIER_MARCH.groundY * sy,
      w: 14 * sx,
      h: 30 * sy,
      alive: true,
      state: "marching",
      alerted: false,
      marchSpeed: SOLDIER_MARCH.speed * sx,
      coverSpeed: 75 * sx,
      leftStopX: (120 + i * 85) * sx,
      tree: null,
      side: i === 0 ? 1 : -1,
      nextChange: 0
    });
  }
}

function updateGroundSpotters(dt, now) {
  for (const s of GAME.groundSpotters) {
    if (!s.alive) continue;

    // March left
    if (s.state === "marching") {
      s.x -= s.marchSpeed * dt;

      if (s.x <= s.leftStopX) {
        s.x = s.leftStopX;
        s.state = "idle";
      }
    }

    // Pause before running
    else if (s.state === "lookingForCover") {
      if (now >= s.nextChange) {
        s.state = "movingToCover";
      }
    }

    // Run to the selected tree
    else if (s.state === "movingToCover") {
      const distance = s.tree.x - s.x;
      const step = s.coverSpeed * dt;

      if (abs(distance) <= step) {
        s.x = s.tree.x;
        s.state = "hiding";
        s.nextChange = now + CONFIG.spotterHideMs;
      } else if (distance > 0) {
        s.x += step;
      } else {
        s.x -= step;
      }
    }

    // Peek out from behind the tree
    else if (s.state === "hiding" && now >= s.nextChange) {
      s.state = "peeking";
      s.x = s.tree.x + s.side * s.tree.w * 0.82;
      s.nextChange = now + CONFIG.spotterPeekMs;

      if (!s.alerted && Math.random() < CONFIG.spotterDetectChance) {
        s.alerted = true;

        for (const tank of GAME.tanks) {
          alertTank(tank, "aimed");
        }

        showMessage("GROUND SPOTTER LOCATED YOU!", 2500);
      }
    }

    // Hide again
    else if (s.state === "peeking" && now >= s.nextChange) {
      s.state = "hiding";
      s.x = s.tree.x;
      s.nextChange = now + CONFIG.spotterHideMs;
    }
  }
}

function drawGroundSpotters() {
  for (const s of GAME.groundSpotters) {
    if (!s.alive || s.state === "hiding") continue;

    push();
    noStroke();

    fill(235, 55, 120);
    rect(s.x - s.w / 2, s.y - s.h, s.w, s.h);

    fill(255, 210, 90);
    rect(s.x - s.w * 0.35, s.y - s.h, s.w * 0.7, s.h * 0.2);

    pop();
  }
}

function groundSpotterCoverReaction() {
  for (const s of GAME.groundSpotters) {
    if (!s.alive) continue;
    if (s.state !== "marching" && s.state !== "idle") continue;

    const tree = nearestTreeTo(s.x);
    if (tree === null) continue;

    s.tree = tree;
    s.state = "lookingForCover";
    s.nextChange = millis() + 700;
  }
}

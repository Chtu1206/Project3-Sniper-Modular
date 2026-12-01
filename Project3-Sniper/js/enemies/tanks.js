
function createTanks() {
  const sx = GAME.worldW / 2048;
  const sy = GAME.worldH / 921;
  const positions = [1900, 2090];

  GAME.tanks = [];

  for (let i = 0; i < positions.length; i++) {
    GAME.tanks.push({
      x: positions[i] * sx,
      y: 820 * sy,
      w: 88 * sx,
      h: 43 * sy,
      vx: -SOLDIER_MARCH.speed * sx,
      hp: CONFIG.tankHP,
      alive: true,
      topSpotter: "exposed",
      turretAngle: 0,
      mode: "idle",
      rounds: CONFIG.tankMaxRounds,
      nextFire: 0,
      muzzleUntil: 0
    });
  }
}

// Tank spotter hitbox
function topSpotterBox(tank) {
  const w = tank.w * 0.18;
  const h = tank.h * 0.66;

  return {
    x: tank.x + tank.w * 0.07 - w / 2,
    y: tank.y - tank.h - h,
    w: w,
    h: h
  };
}

// Tank body hitbox
function tankBodyBox(tank) {
  return {
    x: tank.x - tank.w / 2,
    y: tank.y - tank.h * 1.24,
    w: tank.w,
    h: tank.h * 1.24
  };
}

function updateTanks(dt, now) {
  for (const tank of GAME.tanks) {
    if (GAME.gameOver) break;
    if (!tank.alive) continue;

    // March left until alerted
    if (tank.mode === "idle") {
      tank.x += tank.vx * dt;

      if (tank.x <= tank.w) {
        tank.x = tank.w;
        tank.vx = 0;
      }
    }

    // Rotate turret
    let targetAngle = -0.85;
    if (tank.mode === "idle") targetAngle = 0;

    tank.turretAngle = lerp(
      tank.turretAngle, targetAngle, min(1, dt * 3.5)
    );

    // Fire when alerted
    if ((tank.mode === "aimed" || tank.mode === "blind") &&
        tank.rounds > 0 && now >= tank.nextFire) {
      tankFire(tank, now);
    }
  }
}

function alertTank(tank, mode) {
  if (!tank.alive || tank.rounds <= 0) return;

  if (tank.topSpotter === "dead") {
    tank.mode = "blind";
  } else if (mode === "aimed" || tank.mode === "idle") {
    tank.mode = mode;
  }

  if (tank.nextFire <= millis()) {
    tank.nextFire = millis() + 900;
  }
}

function tankFire(tank, now) {
  tank.rounds--;
  tank.muzzleUntil = now + 140;
  tank.nextFire = now + CONFIG.tankFireIntervalMs;

  let hitChance = CONFIG.tankAimedHitChance;
  if (tank.mode === "blind") {
    hitChance = CONFIG.tankBlindHitChance;
  }

  if (Math.random() < hitChance) {
    GAME.hp--;
    GAME.damageFlashUntil = now + 350;

    showMessage("TANK HIT YOU! HP: " + max(0, GAME.hp), 1800);

    if (GAME.hp <= 0) GAME.gameOver = true;
  } else {
    showMessage("TANK MISSED (" + tank.rounds +
      " ROUNDS LEFT)", 900);
  }

  if (tank.rounds === 0) {
    tank.mode = "empty";
    showMessage("TANK OUT OF AMMO!", 2300);
  }
}

function drawTanks(now) {
  for (const tank of GAME.tanks) {
    if (!tank.alive) continue;

    push();
    noStroke();

    // Tracks
    fill(100, 18, 25);
    rect(tank.x - tank.w * 0.56, tank.y - tank.h * 0.40,
         tank.w * 1.12, tank.h * 0.40, 3);

    // Body
    fill(190, 33, 38);
    rect(tank.x - tank.w / 2, tank.y - tank.h,
         tank.w, tank.h * 0.76, 3);

    // Turret
    fill(123, 22, 27);
    rect(tank.x - tank.w * 0.23, tank.y - tank.h * 1.24,
         tank.w * 0.46, tank.h * 0.36);

    // Rotating barrel
    push();
    translate(tank.x, tank.y - tank.h * 1.05);
    rotate(tank.turretAngle);

    fill(125, 19, 23);
    rect(0, -tank.h * 0.11, tank.w * 0.66, tank.h * 0.22);

    if (now < tank.muzzleUntil) {
      fill(255, 205, 45);
      circle(tank.w * 0.66, 0, tank.h * 0.6);
    }
    pop();

    // Top spotter
    if (tank.topSpotter === "exposed") {
      const box = topSpotterBox(tank);
      fill(255, 95, 36);
      rect(box.x, box.y, box.w, box.h);
    }

    pop();
  }
}

function tankSpottersDuck() {
  for (const tank of GAME.tanks) {
    if (tank.topSpotter === "exposed") {
      tank.topSpotter = "inside";
    }
  }
}

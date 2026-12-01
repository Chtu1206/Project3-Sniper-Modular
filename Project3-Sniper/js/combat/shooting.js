
function pointInBox(x, y, box) {
  return x >= box.x && x <= box.x + box.w &&
         y >= box.y && y <= box.y + box.h;
}

function personBox(person) {
  return {
    x: person.x - person.w / 2,
    y: person.y - person.h,
    w: person.w,
    h: person.h
  };
}

function startCasualtyReaction() {
  GAME.casualtyCount++;
  soldierCoverReaction();
  groundSpotterCoverReaction();
  tankSpottersDuck();
}

function firePlayerShot() {
  const now = millis();

  if (!GAME.ready || GAME.gameOver) return;
  if (now - GAME.lastShotAt < CONFIG.playerShotCooldownMs) return;

  GAME.lastShotAt = now;
  GAME.shotFlashUntil = now + 280;

  const wx = CAMERA.x;
  const wy = CAMERA.y;

  // Check trees
  if (isShotBlockedByTree(wx, wy)) {
    showMessage("BANG! SHOT BLOCKED BY TREE", 1400);
    return;
  }

  // Check tank spotters
  for (const tank of GAME.tanks) {
    if (!tank.alive || tank.topSpotter !== "exposed") continue;

    if (pointInBox(wx, wy, topSpotterBox(tank))) {
      tank.topSpotter = "dead";
      alertTank(tank, "blind");
      showMessage("BANG! TANK SPOTTER DOWN - BLIND FIRE", 2600);
      return;
    }
  }

  // Check soldiers
  for (const soldier of GAME.soldiers) {
    if (!soldier.alive) continue;

    if (pointInBox(wx, wy, personBox(soldier))) {
      soldier.alive = false;
      startCasualtyReaction();
      showMessage("BANG! SOLDIER DOWN - OTHERS SEEK COVER", 2200);
      return;
    }
  }

  // Check ground spotters
  for (const spotter of GAME.groundSpotters) {
    if (!spotter.alive || spotter.state === "hiding") continue;

    if (pointInBox(wx, wy, personBox(spotter))) {
      spotter.alive = false;
      startCasualtyReaction();
      showMessage("BANG! GROUND SPOTTER DOWN", 2200);
      return;
    }
  }

  // Check tank bodies
  for (const tank of GAME.tanks) {
    if (!tank.alive) continue;

    if (pointInBox(wx, wy, tankBodyBox(tank))) {
      tank.hp--;

      if (tank.hp <= 0) {
        tank.alive = false;
        showMessage("BANG! TANK DESTROYED", 2200);
      } else if (tank.topSpotter !== "dead") {
        alertTank(tank, "aimed");
        showMessage("BANG! TANK HIT - PLAYER SPOTTED | ARMOR " +
          tank.hp + "/" + CONFIG.tankHP, 2300);
      } else {
        alertTank(tank, "blind");
        showMessage("BANG! TANK HIT - BLIND FIRE | ARMOR " +
          tank.hp + "/" + CONFIG.tankHP, 2300);
      }
      return;
    }
  }

  showMessage("BANG! MISSED", 1200);
}

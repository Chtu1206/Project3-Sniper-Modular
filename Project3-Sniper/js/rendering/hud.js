
function drawHUD(now) {
  push();
  noStroke();

  // Main HUD
  fill(0, 0, 0, 165);
  rect(12, 12, 325, 93, 5);

  fill(235);
  textAlign(LEFT, TOP);
  textSize(14);
  text("PROJECT 3 - SNIPER PROTOTYPE", 22, 20);

  textSize(12);
  text("Q / RIGHT CLICK: SCOPE | LEFT CLICK: FIRE", 22, 45);

  // Tank ammunition
  let ammunition = "";

  for (const tank of GAME.tanks) {
    if (tank.alive) {
      if (ammunition !== "") ammunition += " / ";
      ammunition += tank.rounds;
    }
  }

  if (ammunition === "") ammunition = "NONE";

  text("HP: " + GAME.hp + "/" + CONFIG.playerMaxHP +
       " | TANK ROUNDS: " + ammunition, 22, 65);
  text("R: RESTART", 22, 85);

  // Game messages
  if (now < GAME.messageUntil) {
    fill(0, 0, 0, 190);
    rect(185, height - 46, 590, 31, 5);

    fill(240, 220, 167);
    textAlign(CENTER, CENTER);
    textSize(13);
    text(GAME.message, width / 2, height - 30);
  }

  pop();
}

function drawEffects(now) {
  // Shooting flash
  if (now < GAME.shotFlashUntil) {
    push();
    noFill();
    stroke(255, 236, 158, 175);
    strokeWeight(4);
    circle(width / 2, height / 2, 25);
    pop();
  }

  // Damage flash
  if (now < GAME.damageFlashUntil) {
    push();
    noStroke();
    fill(255, 20, 20, 70);
    rect(0, 0, width, height);
    pop();
  }

  // Win or lose screen
  if (GAME.gameOver) {
    push();
    noStroke();
    fill(0, 0, 0, 190);
    rect(0, 0, width, height);
    textAlign(CENTER, CENTER);

    if (GAME.gameWon) {
      fill(60, 230, 100);
      textSize(55);
      text("YOU WIN!", width / 2, height / 2 - 35);

      fill(255);
      textSize(20);
      text("ALL ENEMIES ELIMINATED", width / 2, height / 2 + 20);
    } else {
      fill(240, 70, 70);
      textSize(50);
      text("YOU WERE HIT", width / 2, height / 2 - 35);
    }

    fill(220);
    textSize(17);
    text("PRESS R TO RESTART", width / 2, height / 2 + 75);
    pop();
  }
}

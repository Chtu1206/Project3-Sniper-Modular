
const FOREST = {
  backColor: [35, 40, 45],
  backHillColor: [40, 40, 40],
  frontHillColor: [0, 0, 0],
  backTreeScale: 0.65,
  backHillY: 740,
  frontHillY: 820,
  backHillWave: 9,
  frontHillWave: 7
};

// [X, Y, HEIGHT, IMAGE, LAYER]
const MAIN_TREE_MAP = [
  [240, 741, 178, 0, 0],
  [510, 853, 190, 1, 1],
  [780, 744, 185, 2, 0],
  [1050, 854, 185, 0, 1],
  [1450, 856, 200, 1, 1],
  [1640, 744, 190, 2, 0],
  [1880, 854, 190, 0, 1],
  [770, 853, 195, 2, 1]
];

// [X, HEIGHT, IMAGE]
const BACK_TREE_MAP = [
  [-60, 170, 0],
  [140, 165, 2],
  [340, 175, 1],
  [540, 185, 0],
  [740, 180, 2],
  [940, 185, 1],
  [1140, 178, 0],
  [1340, 185, 2],
  [1540, 180, 1],
  [1740, 165, 2],
  [1940, 175, 1],
  [2140, 170, 0],
  [90, 180, 0],
  [390, 195, 1],
  [690, 180, 2],
  [990, 181, 0],
  [1290, 198, 1],
  [1590, 182, 2],
  [1890, 195, 0],
  [840, 175, 1],
  [1460, 185, 2]
];

// Make a gray version of each background tree
function colorTreeImage(img, rgb) {
  const output = createImage(img.width, img.height);
  img.loadPixels();
  output.loadPixels();

  for (let i = 0; i < img.pixels.length; i += 4) {
    output.pixels[i] = rgb[0];
    output.pixels[i + 1] = rgb[1];
    output.pixels[i + 2] = rgb[2];
    output.pixels[i + 3] = img.pixels[i + 3];
  }

  output.updatePixels();
  return output;
}

// Calculate the top edge of each hill
function hillTopAt(x, back = false) {
  let base = FOREST.frontHillY;
  let wave = FOREST.frontHillWave;

  if (back) {
    base = FOREST.backHillY;
    wave = FOREST.backHillWave;
  }

  return base + sin(x * 0.013) * wave +
         sin(x * 0.032) * wave * 0.45;
}

function createTreeLine() {
  const sx = GAME.worldW / 2048;
  const sy = GAME.worldH / 921;
  const backImages = [];

  for (const img of ASSETS.trees) {
    backImages.push(colorTreeImage(img, FOREST.backColor));
  }

  function makeTree(x, y, height, imageIndex, layer) {
    let img = ASSETS.trees[imageIndex];
    let base = y;
    let scale = 1;

    if (layer === 0) {
      img = backImages[imageIndex];
      base = hillTopAt(x, true) + 15;
      scale = FOREST.backTreeScale;
    }

    const h = height * sy * scale;

    return {
      x: x * sx,
      base: base * sy,
      w: h * img.width / img.height,
      h: h,
      image: img,
      layer: layer
    };
  }

  GAME.trees = [];

  // Main trees first
  for (const tree of MAIN_TREE_MAP) {
    GAME.trees.push(
      makeTree(tree[0], tree[1], tree[2], tree[3], tree[4])
    );
  }

  // Smaller background trees
  for (const tree of BACK_TREE_MAP) {
    GAME.trees.push(
      makeTree(tree[0], 0, tree[1], tree[2], 0)
    );
  }
}

function drawTrees(layer) {
  push();
  imageMode(CORNER);
  drawingContext.save();
  drawingContext.imageSmoothingEnabled = false;

  for (const tree of GAME.trees) {
    if (tree.layer !== layer) continue;

    image(tree.image, tree.x - tree.w / 2,
          tree.base - tree.h, tree.w, tree.h);
  }

  drawingContext.restore();
  pop();
}

function drawHill(back) {
  const sx = GAME.worldW / 2048;
  const sy = GAME.worldH / 921;
  let hillColor = FOREST.frontHillColor;

  if (back) hillColor = FOREST.backHillColor;

  push();
  noStroke();
  fill(hillColor[0], hillColor[1], hillColor[2]);
  beginShape();
  vertex(0, GAME.worldH);

  for (let x = 0; x <= 2048; x += 8) {
    vertex(x * sx, hillTopAt(x, back) * sy);
  }

  vertex(GAME.worldW, GAME.worldH);
  endShape(CLOSE);
  pop();
}

function drawBackgroundHill() {
  drawHill(true);
}

function drawForestHill() {
  drawHill(false);
}

// Check whether the bullet hits a foreground tree or hill
function isShotBlockedByTree(worldX, worldY) {
  const sx = GAME.worldW / 2048;
  const sy = GAME.worldH / 921;

  if (worldY >= hillTopAt(worldX / sx, false) * sy) {
    return true;
  }

  for (const tree of GAME.trees) {
    if (tree.layer !== 1) continue;

    const left = tree.x - tree.w / 2;
    const top = tree.base - tree.h;

    if (worldX < left || worldX >= left + tree.w ||
        worldY < top || worldY >= top + tree.h) {
      continue;
    }

    const px = floor((worldX - left) / tree.w * tree.image.width);
    const py = floor((worldY - top) / tree.h * tree.image.height);

    if (tree.image.get(px, py)[3] > 140) {
      return true;
    }
  }

  return false;
}

// Find nearest foreground tree for enemy cover
function nearestTreeTo(x) {
  let closest = null;

  for (const tree of GAME.trees) {
    if (tree.layer !== 1) continue;

    if (closest === null ||
        abs(tree.x - x) < abs(closest.x - x)) {
      closest = tree;
    }
  }

  return closest;
}

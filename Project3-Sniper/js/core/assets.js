
const ASSETS = {
  background: null,
  rifle: null,
  trees: []
};

async function loadGameAssets() {
  ASSETS.background = await loadImage("Images/download.png");
  ASSETS.rifle = await loadImage("Images/pixel_art_large.png");

  ASSETS.trees = [
    await loadImage("Images/Trees/tree1.png"),
    await loadImage("Images/Trees/tree2.png"),
    await loadImage("Images/Trees/tree3.png")
  ];
}

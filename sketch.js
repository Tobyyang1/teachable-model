let classifier;
let video;
let label = "Loading model...";
let imageModelURL = "https://teachablemachine.withgoogle.com/models/hpahH0gSy/";

function preload() {
  classifier = ml5.imageClassifier(imageModelURL + "model.json");
}

function setup() {
  createCanvas(480, 360);
  video = createCapture(VIDEO);
  video.size(480, 360);
  video.hide();

  video.elt.onloadeddata = () => classifyVideo();
}

function draw() {
  background(0);

  // === 鏡像翻轉 ===
  push();
  translate(width, 0);
  scale(-1, 1);
  const h = video.height * (width / video.width);
  image(video, 0, 0, width, h);
  pop();

  // === 顯示辨識結果 ===
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(28);
  text(label, width / 2, height - 25);
}

// ======= 連續分類 =======
async function classifyVideo() {
  try {
    const res = await classifier.classify(video);
    gotResult(res);
  } catch (e) {
    console.error(e);
  } finally {
    classifyVideo();
  }
}

function gotResult(res) {
  if (!res || !res.length) {
    label = "No result";
    return;
  }
  label = res[0].label;
}


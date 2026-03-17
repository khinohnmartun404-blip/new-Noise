let textureGraphics;
let noiseGenerator;
let isPlaying = false;
let startInstruction;

function setup() {
  createCanvas(windowWidth, windowHeight);

  // Create an off-screen graphics buffer for the rice paper texture
  textureGraphics = createGraphics(width, height);
  generateRicePaperTexture(textureGraphics);

  initStars();

  // Setup White Noise generator
  noiseGenerator = new p5.Noise('white');
  noiseGenerator.amp(0);

  // Instruction text
  startInstruction = "Click to toggle white noise";
}

let stars = [];

function draw() {
  // Draw the rice paper texture as the background
  image(textureGraphics, 0, 0);

  // Draw scene elements
  drawStars();

  // Because our complex pencil shapes are expensive to redraw every frame,
  // we could optimize by drawing the static objects to an offscreen buffer.
  // But for simple scenes, drawing them every frame adds to the "jittery"
  // hand-drawn animation effect. We'll leave it re-drawing here.
  randomSeed(1); // Keep the static drawings stable each frame
  noiseSeed(1);
  drawPlanetB612();
  drawRose();
  drawLittlePrince();

  // Reset seeds for things that should change (like stars)
  randomSeed();
  noiseSeed();

  // Draw text instruction
  fill(100);
  noStroke();
  textSize(24);
  textAlign(CENTER, BOTTOM);
  text(startInstruction, width / 2, height - 30);
}

function mousePressed() {
  userStartAudio(); // ensure audio context is started
  if (isPlaying) {
    // stop noise
    noiseGenerator.stop();
    noiseGenerator.amp(0, 0.5); // fade out
    isPlaying = false;
  } else {
    // start noise
    noiseGenerator.start();
    noiseGenerator.amp(0.1, 0.5); // fade in to low volume
    isPlaying = true;
  }
}

function initStars() {
  stars = [];
  for (let i = 0; i < 50; i++) {
    stars.push({
      x: random(width),
      y: random(height * 0.7),
      size: random(2, 6),
      twinkleOffset: random(TWO_PI)
    });
  }
}

function drawStars() {
  for (let s of stars) {
    // Base star color
    let starColor = color(255, 220, 100);

    // Modulate opacity and size slightly based on audio playing
    let currentAlpha = 255;
    let currentSize = s.size;

    if (isPlaying) {
      // Create a twinkling effect using noise based on time
      let twinkle = noise(s.x, s.y, frameCount * 0.02 + s.twinkleOffset);
      currentAlpha = map(twinkle, 0, 1, 50, 255);
      currentSize = s.size * map(twinkle, 0, 1, 0.8, 1.2);
    }

    starColor.setAlpha(currentAlpha);
    let outlineColor = color(255, 220, 100, currentAlpha);

    // Simple pencil star
    pencilEllipse(s.x, s.y, currentSize, currentSize, starColor, outlineColor, 10, 2, 1);

    // Some lines radiating from bigger stars
    if (currentSize > 4) {
      pencilLine(s.x - currentSize, s.y, s.x + currentSize, s.y, outlineColor, 2, 1, 1);
      pencilLine(s.x, s.y - currentSize, s.x, s.y + currentSize, outlineColor, 2, 1, 1);
    }
  }
}

function drawPlanetB612() {
  let cx = width / 2;
  let cy = height * 0.8;
  let r = min(width, height) * 0.4;

  // Planet body
  let planetFill = color(180, 200, 180);
  let planetStroke = color(100, 120, 100);
  pencilEllipse(cx, cy, r * 2, r * 2, planetFill, planetStroke, 800, 4, 3);

  // Craters / texture
  let craterColor = color(150, 170, 150);
  pencilEllipse(cx - r * 0.3, cy - r * 0.2, r * 0.4, r * 0.15, craterColor, color(120, 140, 120), 100, 2, 2);
  pencilEllipse(cx + r * 0.4, cy + r * 0.1, r * 0.2, r * 0.1, craterColor, color(120, 140, 120), 50, 2, 2);
  pencilEllipse(cx + r * 0.1, cy - r * 0.4, r * 0.3, r * 0.1, craterColor, color(120, 140, 120), 80, 2, 2);
}

function drawRose() {
  let cx = width / 2 + min(width, height) * 0.1;
  let cy = height * 0.8 - min(width, height) * 0.4; // Top of the planet

  // Stem
  let stemColor = color(80, 150, 80);
  pencilLine(cx, cy, cx + 10, cy - 60, stemColor, 4, 2, 1);
  // Leaf
  pencilEllipse(cx + 10, cy - 30, 20, 10, stemColor, stemColor, 20, 2, 1);

  // Glass dome (faint outline)
  let domeColor = color(200, 220, 255);
  pencilEllipse(cx + 8, cy - 40, 50, 90, null, domeColor, 0, 3, 2);

  // Petals
  let petalColor = color(220, 50, 50);
  pencilEllipse(cx + 10, cy - 65, 20, 20, petalColor, color(150, 20, 20), 50, 2, 1);
  pencilEllipse(cx + 5, cy - 60, 15, 15, petalColor, color(150, 20, 20), 30, 2, 1);
  pencilEllipse(cx + 15, cy - 60, 15, 15, petalColor, color(150, 20, 20), 30, 2, 1);
}

function drawLittlePrince() {
  let cx = width / 2 - min(width, height) * 0.1;
  let cy = height * 0.8 - min(width, height) * 0.4; // Top of the planet

  let skinColor = color(255, 220, 200);
  let hairColor = color(255, 215, 0);
  let coatColor = color(100, 150, 100);
  let pantsColor = color(200, 200, 200);
  let scarfColor = color(255, 255, 100);
  let outline = color(50);

  // Legs
  pencilLine(cx - 5, cy, cx - 10, cy - 40, pantsColor, 5, 4, 1);
  pencilLine(cx + 5, cy, cx + 5, cy - 40, pantsColor, 5, 4, 1);

  // Body (Coat)
  pencilEllipse(cx - 2, cy - 60, 30, 50, coatColor, outline, 150, 2, 1);

  // Scarf
  pencilEllipse(cx, cy - 85, 30, 15, scarfColor, outline, 50, 2, 1);
  // Scarf tail flowing
  let scarfTail = [
    createVector(cx + 10, cy - 85),
    createVector(cx + 30, cy - 80),
    createVector(cx + 40, cy - 90),
    createVector(cx + 60, cy - 85)
  ];
  pencilCurve(scarfTail, scarfColor, 5, 8, 2);

  // Head
  pencilEllipse(cx, cy - 100, 35, 40, skinColor, outline, 100, 2, 1);

  // Hair
  pencilEllipse(cx, cy - 115, 45, 20, hairColor, outline, 80, 2, 1);
  pencilEllipse(cx - 15, cy - 105, 15, 25, hairColor, outline, 40, 2, 1);
  pencilEllipse(cx + 15, cy - 105, 15, 25, hairColor, outline, 40, 2, 1);

  // Face details (simple)
  pencilLine(cx - 5, cy - 100, cx - 3, cy - 100, outline, 2, 1, 0.5); // eye
  pencilLine(cx + 5, cy - 100, cx + 7, cy - 100, outline, 2, 1, 0.5); // eye
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  textureGraphics = createGraphics(width, height);
  generateRicePaperTexture(textureGraphics);
}

// --- Hand-drawn style functions ---

// Helper function to get a random value centered around a base
function jitter(base, amount) {
  return base + random(-amount, amount);
}

// Function to draw a line with a colored pencil effect
function pencilLine(x1, y1, x2, y2, clr, strokes = 3, strokeWt = 1.5, jitterAmt = 2) {
  push();
  strokeCap(ROUND);
  strokeJoin(ROUND);
  noFill();

  // Create multiple overlapping faint strokes to mimic colored pencil
  for (let i = 0; i < strokes; i++) {
    // Add varying alpha based on loop to simulate pressure
    let alphaColor = color(clr);
    alphaColor.setAlpha(random(30, 80));
    stroke(alphaColor);

    // Vary weight slightly per stroke
    strokeWeight(jitter(strokeWt, 0.5));

    beginShape();
    // Segment the line to allow for "wobble"
    let segments = dist(x1, y1, x2, y2) / 10;
    if (segments < 3) segments = 3;

    for (let j = 0; j <= segments; j++) {
      let t = j / segments;
      let curX = lerp(x1, x2, t);
      let curY = lerp(y1, y2, t);

      // Don't jitter the exact start/end points as much, unless intended
      let currentJitter = (j === 0 || j === segments) ? jitterAmt * 0.2 : jitterAmt;

      vertex(jitter(curX, currentJitter), jitter(curY, currentJitter));
    }
    endShape();
  }
  pop();
}

// Function to draw a circle/ellipse with colored pencil effect
function pencilEllipse(x, y, w, h, fillClr, strokeClr, fillStrokes = 100, outlineStrokes = 3, jitterAmt = 2) {
  push();

  // Fill the shape with hatching if fill color is provided
  if (fillClr) {
    noStroke();
    let rFill = color(fillClr);
    rFill.setAlpha(random(20, 60));
    fill(rFill);

    // Simple hatching logic for "colored pencil" fill
    for (let i = 0; i < fillStrokes; i++) {
      // Pick random points within the ellipse
      let angle = random(TWO_PI);
      // Square root of random ensures uniform distribution in a circle
      let r = sqrt(random()) * (w/2);
      let px = x + cos(angle) * r;
      let py = y + sin(angle) * (r * (h/w)); // Adjust for height

      let hatchLen = random(2, 10);
      let hatchAngle = random(-PI/4, PI/4); // Consistent-ish hatching direction

      let hx1 = px - cos(hatchAngle) * hatchLen;
      let hy1 = py - sin(hatchAngle) * hatchLen;
      let hx2 = px + cos(hatchAngle) * hatchLen;
      let hy2 = py + sin(hatchAngle) * hatchLen;

      let strokeW = random(0.5, 2);

      // Draw hatching directly using custom pencilLine (recursive but single stroke)
      pencilLine(hx1, hy1, hx2, hy2, fillClr, 1, strokeW, 0);
    }
  }

  // Draw outline
  if (strokeClr) {
    noFill();
    for (let i = 0; i < outlineStrokes; i++) {
      let rStroke = color(strokeClr);
      rStroke.setAlpha(random(40, 90));
      stroke(rStroke);
      strokeWeight(random(1, 2.5));

      beginShape();
      let segments = 20; // Number of points along the ellipse
      for (let j = 0; j <= segments + 1; j++) { // +1 to close the loop
        let angle = map(j, 0, segments, 0, TWO_PI);
        let px = x + cos(angle) * (w/2);
        let py = y + sin(angle) * (h/2);

        // Jitter the points
        vertex(jitter(px, jitterAmt), jitter(py, jitterAmt));
      }
      endShape();
    }
  }

  pop();
}

// Function to draw a curve with colored pencil effect
function pencilCurve(points, clr, strokes = 3, strokeWt = 1.5, jitterAmt = 2) {
  push();
  noFill();

  for (let i = 0; i < strokes; i++) {
    let alphaColor = color(clr);
    alphaColor.setAlpha(random(40, 90));
    stroke(alphaColor);
    strokeWeight(jitter(strokeWt, 0.5));

    beginShape();
    for (let j = 0; j < points.length; j++) {
      let p = points[j];
      // More jitter for middle points
      let currentJitter = (j === 0 || j === points.length - 1) ? jitterAmt * 0.2 : jitterAmt;
      curveVertex(jitter(p.x, currentJitter), jitter(p.y, currentJitter));
    }
    endShape();
  }
  pop();
}

function generateRicePaperTexture(pg) {
  // Base color for rice paper
  pg.background(248, 244, 235); // warm off-white

  pg.noStroke();

  // Add noise-based variation to the background color
  for (let y = 0; y < pg.height; y += 4) {
    for (let x = 0; x < pg.width; x += 4) {
      let noiseVal = noise(x * 0.01, y * 0.01);

      // Slight darkening based on noise
      if (noiseVal > 0.5) {
        pg.fill(220, 215, 205, (noiseVal - 0.5) * 40);
        pg.rect(x, y, 4, 4);
      }
    }
  }

  // Add random speckles (fibers/impurities typical of rice paper)
  for (let i = 0; i < (pg.width * pg.height) / 800; i++) {
    let x = random(pg.width);
    let y = random(pg.height);

    // Some light, some dark fibers
    if (random() > 0.5) {
      pg.fill(150, 140, 120, random(20, 60)); // darker speckles
    } else {
      pg.fill(255, 255, 255, random(50, 100)); // lighter specks
    }

    let size = random(1, 3);
    pg.ellipse(x, y, size, size * random(0.5, 2));
  }
}

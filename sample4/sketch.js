function setup() {
  createCanvas(600, 400);
}

function draw() {
  background('#11102B');

  let t = frameCount * 0.02;

  stroke(255, 255, 255, 60);
  strokeWeight(0.5);
  fill(255, 255, 255, 15);
  let ellipseY = 240 + sin(t) * 6;
  ellipse(240, ellipseY, 400, 250);

  fill(255, 255, 255, 30);
  let smallEllipseX = 130 + cos(t * 0.8) * 5;
  ellipse(smallEllipseX, 110, 80, 70);

  noStroke();
  fill(155, 255, 200, 50);
  let rectX = 200 + sin(t * 0.6) * 10;
  let rectY = 200 + cos(t * 0.6) * 8;
  rect(rectX, rectY, 80, 80);

  noFill();
  strokeWeight(5);
  let qShift = sin(t * 1.2) * 8;
  stroke(255, 165, 0, 50);
  quad(350, 70 - qShift, 370 + qShift, 105, 350, 140 + qShift, 330 - qShift, 105);

  rectMode(CENTER);
  noFill();
  strokeWeight(2);
  let c1 = color('#FFFFCC');
  let c2 = color('#FFAA44');
  let rectStroke = lerpColor(c1, c2, (sin(t * 0.5) + 1) / 2);
  stroke(rectStroke);
  rect(150, 100, 180, 270);

  let arcAlpha = map(sin(t * 1.5), -1, 1, 60, 200);

  noFill();
  stroke('#FFFF99');
  strokeWeight(2);
  circle(420, 200, 30);

  stroke(255, 255, 128, arcAlpha);
  strokeWeight(1.5);
  arc(420, 200, 60, 60, radians(20), radians(200));

  stroke(255, 255, 102, arcAlpha * 0.67);
  strokeWeight(3);
  arc(420, 200, 80, 80, radians(60), radians(240));

  stroke(255, 255, 77, arcAlpha * 0.53);
  strokeWeight(1.5);
  arc(420, 200, 100, 100, radians(100), radians(280));

  stroke(255, 255, 51, arcAlpha * 0.4);
  strokeWeight(4);
  arc(420, 200, 120, 120, radians(140), radians(320));

  noStroke();
  let redHue = map(sin(t * 0.4), -1, 1, 0, 60);
  fill(232, 88 + redHue, 88 + redHue * 2, 50);
  circle(600, 0, 350);

  let crossScale = map(sin(t * 2), -1, 1, 0.8, 1.2);
  stroke('#58E8A5');
  strokeWeight(2);
  push();
  translate(80, 320);
  scale(crossScale);
  line(-30, 0, 30, 0);
  line(0, -25, 0, 25);
  line(-35, -35, 35, 35);
  line(-35, 35, 35, -35);
  pop();

  let triScale = map(sin(t * 1.3), -1, 1, 0.9, 1.1);
  let pinkC1 = color(232, 138, 216, 180);
  let pinkC2 = color(138, 200, 232, 180);
  let triStroke = lerpColor(pinkC1, pinkC2, (sin(t * 0.7) + 1) / 2);
  stroke(triStroke);
  strokeWeight(2);
  noFill();
  push();
  translate(475, 320);
  scale(triScale);
  triangle(-75, 0, 25, -50, 75, 50);
  pop();

  fill(232, 138, 216, 40);
  push();
  translate(495, 315);
  scale(triScale * 0.95);
  triangle(-85, 35, -45, -35, 85, 35);
  pop();

  noStroke();
  fill(255, 255, 255, map(sin(t * 3 + 0.0), -1, 1, 60, 200));
  circle(100, 50, 8);
  fill(255, 255, 255, map(sin(t * 2.5 + 1.0), -1, 1, 60, 200));
  circle(550, 320, 12);
  fill(255, 255, 255, map(sin(t * 3.5 + 2.0), -1, 1, 40, 160));
  circle(280, 320, 5);
  fill(255, 255, 255, map(sin(t * 2.8 + 0.5), -1, 1, 50, 180));
  circle(380, 60, 6);
  fill(255, 255, 255, map(sin(t * 3.2 + 1.5), -1, 1, 30, 140));
  circle(480, 250, 4);

  fill(0, 191, 255, 80);
  let tri1S = map(sin(t * 2.1), -1, 1, 0.7, 1.3);
  let tri2S = map(sin(t * 1.7 + 1), -1, 1, 0.7, 1.3);
  let tri3S = map(sin(t * 2.4 + 2), -1, 1, 0.7, 1.3);
  push(); translate(180, 77); scale(tri1S); triangle(0, -7, -10, 8, 10, 8); pop();
  push(); translate(260, 353); scale(tri2S); triangle(-10, -13, 10, -23, 0, 17); pop();
  push(); translate(507, 180); scale(tri3S); triangle(-7, -10, 8, -20, 3, 10); pop();
}

function keyPressed() {
  if (key === 's') {
    console.log("start");
    saveGif('4', 10);
  }
}
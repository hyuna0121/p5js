let pomPomSize = 30;
let blushAlpha = 80;
let hairColor;
let highlight = 0;
let hairAlpha = 255;
let hatColor;
let clothColor;

function setup() {
  createCanvas(600, 400); 
  background('#898FAD');
  
  hatColor = color('#F73525');
  clothColor = color('#28440F');
}

function draw() {
  
  if (keyIsDown(UP_ARROW) && pomPomSize <= 60) {
    pomPomSize += 2; 
  }
  
  if (keyIsDown(DOWN_ARROW) && pomPomSize >= 30) {
    pomPomSize -= 2; 
  }
  
  if (mouseIsPressed && blushAlpha <= 180) {
    blushAlpha += 5;
  } else {
    if (blushAlpha > 80) {
     blushAlpha -= 5; 
    }
  }
  
  if (keyIsDown(LEFT_ARROW) && highlight > -8) {
    highlight -= 1;
  } else if (keyIsDown(RIGHT_ARROW) && highlight < 0) {
      highlight += 1;
  }

  background('#898FAD');
  
  if (mouseX < width / 4) {
    hairColor = color(101, 67, 33, hairAlpha);
  } else if (mouseX < width * 2 / 4) {
    hairColor = color(235, 190, 100, hairAlpha);
  } else if (mouseX < width * 3 / 4) {
    hairColor = color(180, 80, 50, hairAlpha);
  } else {
    hairColor = color(45, 45, 55, hairAlpha);
  }

  fill(hairColor);
  noStroke();
  rect(width / 2 - 110, height / 2 - 140, 220, 310, 110, 110, 40, 40);

  fill(246, 219, 205);
  rect(width / 2 - 25, height / 2 + 90, 50, 60);

  fill(254, 234, 222);
  ellipse(width / 2, height / 2 - 10, 220, 240);

  fill(254, 234, 222);
  ellipse(width / 2 - 115, height / 2 + 5, 35, 60); 
  ellipse(width / 2 + 115, height / 2 + 5, 35, 60);

  fill(246, 219, 205);
  ellipse(width / 2 - 120, height / 2 + 5, 20, 35);
  ellipse(width / 2 + 120, height / 2 + 5, 20, 35);

  fill(192);
  ellipse(width / 2 - 115, height / 2 + 28, 4, 4);
  ellipse(width / 2 + 115, height / 2 + 28, 4, 4);

  fill(255);
  ellipse(width / 2 - 45, height / 2 + 10, 45, 45);
  ellipse(width / 2 + 45, height / 2 + 10, 45, 45);

  fill(0);
  ellipse(width / 2 - 45, height / 2 + 10, 38, 38);
  ellipse(width / 2 + 45, height / 2 + 10, 38, 38);

  fill(255);
  ellipse(width / 2 - 38 + highlight, height / 2 + 3, 10, 10);
  ellipse(width / 2 + 52 + highlight, height / 2 + 3, 10, 10);

  fill(255, 192, 203, blushAlpha);
  ellipse(width / 2 - 65, height / 2 + 50, 45, 30);
  ellipse(width / 2 + 65, height / 2 + 50, 45, 30);

  noFill();
  stroke(180, 140, 120, 120);
  strokeWeight(2);
  arc(width / 2, height / 2 + 45, 16, 8, 0, PI);

  stroke(100);
  strokeWeight(2.5);
  arc(width / 2, height / 2 + 70, 70, 25, 0.2, PI - 0.2);
  
  noStroke();
  fill(100);
  ellipse(width / 2 + 85, height / 2 + 25, 4, 4);
  
  noFill();
  stroke(hairColor);
  strokeWeight(3);
  arc(width / 2 - 45, height / 2 - 20, 40, 15, PI + 0.2, TWO_PI - 0.2);
  arc(width / 2 + 45, height / 2 - 20, 40, 15, PI + 0.2, TWO_PI - 0.2);
  
  noStroke();
  fill(clothColor);
  rect(width / 2 - 140, height / 2 + 140, 280, 80, 30, 30, 0, 0);
  
  fill(hairColor);
  beginShape();
  vertex(width / 2 - 107, height / 2 - 60); 
  bezierVertex(width / 2 - 110, height / 2 - 20, width / 2 - 105, height / 2 + 20, width / 2 - 95, height / 2 + 55);
  vertex(width / 2 - 85, height / 2 + 55);
  bezierVertex(width / 2 - 90, height / 2 + 10, width / 2 - 85, height / 2 - 20, width / 2 - 80, height / 2 - 60);
  endShape(CLOSE);

  beginShape();
  vertex(width / 2 + 107, height / 2 - 60); 
  bezierVertex(width / 2 + 110, height / 2 - 20, width / 2 + 105, height / 2 + 20, width / 2 + 95, height / 2 + 55);
  vertex(width / 2 + 85, height / 2 + 55);
  bezierVertex(width / 2 + 90, height / 2 + 10, width / 2 + 85, height / 2 - 20, width / 2 + 80, height / 2 - 60);
  endShape(CLOSE);
  
  fill(hatColor);
  arc(width / 2, height / 2 - 65, 220, 180, PI, 0);

  fill('#FFFFFF');
  rect(width / 2 - 120, height / 2 - 85, 240, 45, 18);
  
  circle(300, 40, pomPomSize);
}

function mouseDragged() {
  if (mouseY > pmouseY) {
    hairAlpha += 5;
  } else if (mouseY < pmouseY) {
    hairAlpha -= 5;
  }
  
  hairAlpha = constrain(hairAlpha, 190, 255);
}

function doubleClicked() {
  let tempColor = hatColor;
  hatColor = clothColor;
  clothColor = tempColor;
}

function keyPressed() {
  if (key === 's') {
    console.log("start");
    saveGif('3', 10);
  }
}
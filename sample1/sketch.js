function setup() {
  createCanvas(600, 400);
  background('#11102B');

  stroke(255, 255, 255, 60);
  strokeWeight(0.5);
  fill(255, 255, 255, 15);
  ellipse(240, 240, 400, 250);
  
  fill(255, 255, 255, 30);
  ellipse(130, 110, 80, 70);
  
  noStroke();
  fill(155, 255, 200, 50);
  rect(200, 200, 80, 80);
  
  noFill();
  strokeWeight(5);
  stroke(255, 165, 0, 50);
  quad(350, 70, 370, 105, 350, 140, 330, 105);

  rectMode(CENTER);
  noFill();
  strokeWeight(2);
  stroke('#FFFFCC');
  rect(150, 100, 180, 270);

  noFill();
  stroke('#FFFF99');
  strokeWeight(2);
  circle(420, 200, 30);

  stroke(255, 255, 128, 150); 
  strokeWeight(1.5);
  arc(420, 200, 60, 60, radians(20), radians(200));

  stroke(255, 255, 102, 100);
  strokeWeight(3);
  arc(420, 200, 80, 80, radians(60), radians(240));

  stroke(255, 255, 77, 80);
  strokeWeight(1.5);
  arc(420, 200, 100, 100, radians(100), radians(280));

  stroke(255, 255, 51, 60);
  strokeWeight(4);
  arc(420, 200, 120, 120, radians(140), radians(320));

  noStroke();
  fill(232, 88, 88, 50); 
  circle(600, 0, 350);

  stroke('#58E8A5');
  strokeWeight(2);
  line(50, 320, 110, 320); 
  line(80, 295, 80, 345); 
  line(45, 285, 115, 355); 
  line(45, 355, 115, 285);

  stroke(232, 138, 216, 180);
  strokeWeight(2);
  noFill();
  triangle(400, 320, 500, 270, 550, 370);

  fill(232, 138, 216, 40);
  triangle(410, 350, 450, 280, 580, 350);

  noStroke();
  fill(255, 255, 255, 120);
  circle(100, 50, 8);
  circle(550, 320, 12);
  circle(280, 320, 5);
  circle(380, 60, 6);
  circle(480, 250, 4);
  
  fill(0, 191, 255, 80);
  triangle(180, 70, 170, 85, 190, 85);
  triangle(250, 350, 270, 340, 260, 370);
  triangle(500, 180, 515, 170, 510, 190);
}
let windowWidth = window.innerWidth;
let windowHeight = window.innerHeight;
let centerX = window.innerWidth / 2;
let centerY = window.innerHeight / 2;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(255, 255, 227);

  strokeWeight(4);
  stroke(0);

  noFill();
  
  rect(centerX - 175, centerY - 175, 350, 350, 16);
  point(centerX, centerY);

  for(let i = 300; i <= 150; i -= 25) {
    ellipse(centerX / 2, centerY / 2, centerX, centerY - i);
  }

  ellipse(centerX, centerY, 300, 300);
  ellipse(centerX, centerY, 275, 275);
  ellipse(centerX, centerY, 250, 250);
  ellipse(centerX, centerY, 225, 225);
  ellipse(centerX, centerY, 200, 200);
  ellipse(centerX, centerY, 175, 175);
  ellipse(centerX, centerY, 150, 150);
  
  point(centerX, centerY);
  ellipse(centerX, centerY, 30, 30);

  let needlePosition = 150;
  let playPosition = 75;
  let pausePosition = 160;

  line(centerX + needlePosition, centerY - needlePosition, centerX, centerY - playPosition);
  line(centerX + needlePosition, centerY - needlePosition, centerX, centerY - pausePosition);
  
  // line(centerX, centerY, centerX + 150, centerY);
  // line(centerX, centerY, centerX - 150, centerY);
  // line(centerX, centerY, centerX + 150, centerY);
}

// function drawViynl() {
//   ellipse(0, 0, 300, 300);
//   ellipse(0, 0, 275, 275);
//   ellipse(0, 0, 250, 250);
//   ellipse(0, 0, 225, 225);
//   ellipse(0, 0, 200, 200);
//   ellipse(0, 0, 175, 175);
//   ellipse(0, 0, 150, 150);
  
//   point(centerX, centerY);
//   ellipse(centerX, centerY, 30, 30);

//   line(centerX, centerY, centerX + 150, centerY);
//   line(centerX, centerY, centerX, centerY - 150);
//   line(centerX, centerY, centerX - 175, centerY + 150);
// }

window.addEventListener('resize', () => {
  windowWidth = window.innerWidth;
  windowHeight = window.innerHeight;
  centerX = window.innerWidth / 2;
  centerY = window.innerHeight / 2;
});

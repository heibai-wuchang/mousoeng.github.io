let t = 0;
let hoverState = false;
let mover;
let img;
let myFont;
let hydra;

let speed = [-1, 1];

function initHydra() {
  const hydraCanvas = document.getElementById("myCanvas");
  hydraCanvas.width = windowWidth;
  hydraCanvas.height = windowHeight;

  // Using makeGlobal: false avoids clashing with p5's global functions (noise, mouseX, etc.)
  const h = new Hydra({
    canvas: hydraCanvas,
    makeGlobal: false,
    detectAudio: false,
    precision: "mediump",
  }).synth;

  hydra = h;

  h.gradient(0.5)
    .modulateKaleid(h.voronoi(5, 0.3, 0.01), 5)
    .modulatePixelate(
      h.noise(10, () => (h.mouse.x/h.width) * (h.mouse.y/h.height) * 0.05), 100
    ).scale(5)
    .out(h.o0);
}

async function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  imageMode(CENTER);

  initHydra();

  img = await loadImage("resized_IMG_0811.png");
  mover = new Mover();

  /*myFont = await loadFont(
    "https://fonts.googleapis.com/css2?family=Audiowide&display=swap"
  );*/
  textFont('Audiowide');

  let ins = createButton('instagram');
  ins.mousePressed(() => window.open('https://www.instagram.com/heibaiwuchang_hbwc/', '_blank'));
  ins.position(width/4, height/4);
  ins.class('glass-button');
  //ins.class('Audiowide');

  let bh = createButton('behance');
  bh.mousePressed(() => window.open('https://www.behance.net/heibai_mousoeng', '_blank'));
  bh.position(width/4, height/4*3);
  bh.class('glass-button');
  //ins.class('Audiowide');

  let substack = createButton('substack');
  substack.mousePressed(() => window.open('https://substack.com/@heibaiwuchang', '_blank'));
  substack.position(width/4*3, height/4*3);
  substack.class('glass-button');
  //ins.class('Audiowide');

  let yt = createButton('youtube');
  yt.mousePressed(() => window.open('https://www.youtube.com/@heibaiwuchang', '_blank'));
  yt.position(width/4*3, height/4);
  yt.class('glass-button');
  //ins.class('Audiowide');

  let latest = createButton('latest');
  latest.mousePressed(() => window.open('https://youtu.be/DsyTUDkhoWo?si=xtGApe2lEqkWoW34', '_blank'));
  latest.position(width/2, height/2+50);
  latest.class('glass-button');
  //ins.class('Audiowide');
}

function draw() {
  // Clears the p5 canvas each frame so the Hydra background shows through
  clear();

  console.log("Loaded logo size:", img.width, img.height);

  push();
  fill('#80ce6b'); // note: 360 in RGB clips to 255 in p5; use 255 for pure white
  textSize(16);
  textStyle(BOLD);
  text(
    "hello, world! this is \nheibaiwuchang's playground :3",
    width / 2,
    height / 2
  );
  pop();

  // Tiny perpetually spinning star
  push();
  translate(width - 40, height - 40);
  rotate(t);
  textSize(width / 50);
  text("😇", 0, 0);
  pop();

  t += 0.02;

  mover.update();
  mover.checkEdges();
  mover.show();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  if (hydra) {
    hydra.setResolution(windowWidth, windowHeight);
  }
}

class Mover {
  
  constructor() {
    this.position = createVector(random(50, width-50), random(50, height-50));
    this.velocity = createVector(random(speed), random(speed));
  }

  update() {
    this.position.add(this.velocity);
  }

  show() {
    push();
      drawingContext.globalAlpha = 95 / 255;
      strokeWeight(2);
      image(img, this.position.x, this.position.y);
    pop();
  }

  checkEdges() {
    if (this.position.x > width - 50 || this.position.x < 50) {
      this.velocity.x *= -1;
    }

    if (this.position.y > height - 50 || this.position.y < 50) {
      this.velocity.y *= -1;
    }
  }
}

const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
const tree = document.getElementById("tree");
const star = document.getElementById("star");
const greeting = document.getElementById("greeting");
const codePanel = document.getElementById("code-panel");
const codeLines = document.getElementById("code-lines");

const W = 720;
const H = 918;
let dpr = 1;
let particles = [];

function resize() {
  const rect = canvas.getBoundingClientRect();
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  ctx.setTransform((rect.width / W) * dpr, 0, 0, (rect.height / H) * dpr, 0, 0);
}

function seedParticles() {
  particles = Array.from({ length: 75 }, (_, i) => ({
    x: Math.random() * W,
    y: 35 + Math.random() * (H - 50),
    r: i % 9 === 0 ? 1.5 : 0.7 + Math.random() * 0.8,
    speed: 0.08 + Math.random() * 0.24,
    drift: (Math.random() - 0.5) * 0.12,
    alpha: 0.25 + Math.random() * 0.55,
  }));
}

function drawSky() {
  ctx.clearRect(0, 0, W, H);

  for (const p of particles) {
    ctx.beginPath();
    ctx.fillStyle = `rgba(214, 228, 240, ${p.alpha})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    p.y += p.speed;
    p.x += p.drift;
    if (p.y > H) {
      p.y = 35;
      p.x = Math.random() * W;
    }
  }
  requestAnimationFrame(drawSky);
}

const ornaments = [
  [3, 4, "cyan"], [5, 8, "red"], [7, 2, "gold"],
  [9, 5, "cyan"], [10, 11, "red"], [12, 3, "gold"],
  [13, 8, "cyan"], [15, 6, "red"], [16, 13, "gold"],
  [18, 2, "cyan"], [19, 9, "red"], [21, 16, "gold"],
];

function buildTree() {
  for (let row = 0; row < 31; row++) {
    const line = document.createElement("div");
    line.className = "tree-row";
    const width = 7 + row * 2;
    let html = "";

    for (let column = 0; column < width; column++) {
      const match = ornaments.find(([r, c]) => r === row && c === column);
      if (match) {
        const [, , color] = match;
        html += `<span class="ornament ${color}">${column % 3 === 0 ? "O" : "*"}</span>`;
      } else {
        const shade = (row + column) % 7 === 0 ? "x" : "X";
        html += `<span>${shade}</span>`;
      }
    }
    line.innerHTML = html;
    tree.appendChild(line);
  }
}

const sourceCode = [
  "import turtle",
  "import random",
  " ",
  "screen = turtle.Screen()",
  "screen.bgcolor('#050710')",
  " ",
  "t = turtle.Turtle()",
  "t.speed(0)",
  " ",
  "for height in range(21):",
  "    stars = 5 + height",
  "    t.color('#78a59b')",
  "    for x in range(stars):",
  "        t.write('*', align='center')",
  "        t.forward(8)",
  "    t.left(90)",
  " ",
  "t.hideturtle()",
];

let codeIndex = 0;
function typeCode() {
  if (codeIndex >= sourceCode.length) {
    codeLines.innerHTML += '<span class="cursor"></span>';
    return;
  }
  codeLines.innerHTML += `${sourceCode[codeIndex]}\n`;
  codeIndex++;
  setTimeout(typeCode, 105);
}

function revealTree() {
  const rows = [...document.querySelectorAll(".tree-row")];
  rows.forEach((row, index) => {
    setTimeout(() => row.classList.add("visible"), index * 105);
  });
}

function start() {
  buildTree();
  seedParticles();
  resize();
  drawSky();

  setTimeout(() => {
    codePanel.classList.add("visible");
    typeCode();
  }, 800);

  setTimeout(revealTree, 1800);
  setTimeout(() => star.classList.add("visible"), 9700);
  setTimeout(() => greeting.classList.add("visible"), 11200);
}

window.addEventListener("resize", resize);
start();

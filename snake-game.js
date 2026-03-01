const canvas = document.getElementById('board');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const touchButtons = document.querySelectorAll('.ctrl[data-dir]');

const gridSize = 20;
const tileCount = canvas.width / gridSize;
const tickMs = 110;

let snake;
let direction;
let nextDirection;
let food;
let score;
let gameOver;
let started;
let timer;

function randomCell() {
  return {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount),
  };
}

function placeFood() {
  let next = randomCell();
  while (snake.some((part) => part.x === next.x && part.y === next.y)) {
    next = randomCell();
  }
  food = next;
}

function resetGame() {
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  direction = { x: 1, y: 0 };
  nextDirection = { x: 1, y: 0 };
  score = 0;
  gameOver = false;
  started = false;
  scoreEl.textContent = String(score);
  statusEl.textContent = 'Use arrow keys/WASD or touch controls to start.';
  statusEl.classList.remove('game-over');
  placeFood();
  draw();
}

function drawCell(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x * gridSize + 1, y * gridSize + 1, gridSize - 2, gridSize - 2);
}

function draw() {
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawCell(food.x, food.y, '#f43f5e');

  snake.forEach((part, index) => {
    drawCell(part.x, part.y, index === 0 ? '#4ade80' : '#22c55e');
  });
}

function step() {
  if (gameOver || !started) {
    return;
  }

  direction = nextDirection;
  const head = {
    x: snake[0].x + direction.x,
    y: snake[0].y + direction.y,
  };

  const hitWall = head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount;
  const hitSelf = snake.some((part) => part.x === head.x && part.y === head.y);

  if (hitWall || hitSelf) {
    gameOver = true;
    statusEl.textContent = `Game over — final score: ${score}. Press Restart to play again.`;
    statusEl.classList.add('game-over');
    draw();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score += 1;
    scoreEl.textContent = String(score);
    placeFood();
  } else {
    snake.pop();
  }

  draw();
}

function applyDirection(picked) {
  if (!picked) return;

  const reverse = picked.x === -direction.x && picked.y === -direction.y;
  if (reverse) return;

  nextDirection = picked;

  if (!started && !gameOver) {
    started = true;
    statusEl.textContent = 'Running…';
  }
}

function setDirectionFromKey(key) {
  const map = {
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
    w: { x: 0, y: -1 },
    s: { x: 0, y: 1 },
    a: { x: -1, y: 0 },
    d: { x: 1, y: 0 },
  };

  applyDirection(map[key]);
}

function setDirectionFromTouch(dir) {
  const map = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
  };
  applyDirection(map[dir]);
}

window.addEventListener('keydown', (event) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) {
    event.preventDefault();
  }
  setDirectionFromKey(event.key);
});

touchButtons.forEach((btn) => {
  const run = (event) => {
    event.preventDefault();
    setDirectionFromTouch(btn.dataset.dir);
  };
  btn.addEventListener('click', run);
  btn.addEventListener('touchstart', run, { passive: false });
});

restartBtn.addEventListener('click', () => {
  resetGame();
});

resetGame();
timer = setInterval(step, tickMs);

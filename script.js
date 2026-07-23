const duckWrap = document.getElementById('duckWrap');
const counter = document.getElementById('counter');
const particles = document.getElementById('particles');
const hint = document.getElementById('hint');
const explosion = document.getElementById('explosion');

const RESET_SECONDS = 10;
const REVEAL_DELAY_MS = 1000;
const PARTICLE_EMOJIS = ['🪶', '💥', '⭐'];
const ANIMAL_EMOJIS = ['🐶', '🐱', '🐵', '🦊', '🐸', '🐼', '🦁', '🐷', '🐰', '🐨', '🐮', '🐯'];

let countdownTimer = null;
let resetTimer = null;
let revealTimer = null;
let isExploded = false;

function randomAnimal() {
  return ANIMAL_EMOJIS[Math.floor(Math.random() * ANIMAL_EMOJIS.length)];
}

function spawnParticles() {
  particles.innerHTML = '';
  const count = 14;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.textContent = PARTICLE_EMOJIS[i % PARTICLE_EMOJIS.length];
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
    const distance = 80 + Math.random() * 60;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    const rot = (Math.random() * 360 - 180).toFixed(0) + 'deg';
    p.style.setProperty('--dx', dx.toFixed(0) + 'px');
    p.style.setProperty('--dy', dy.toFixed(0) + 'px');
    p.style.setProperty('--rot', rot);
    particles.appendChild(p);
  }
  setTimeout(() => {
    particles.innerHTML = '';
  }, 900);
}

function startCountdown() {
  let remaining = RESET_SECONDS;
  counter.textContent = remaining;
  countdownTimer = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(countdownTimer);
      counter.textContent = '';
    } else {
      counter.textContent = remaining;
    }
  }, 1000);
}

function explodeDuck() {
  if (isExploded) return;
  isExploded = true;
  explosion.textContent = '💥';
  duckWrap.classList.add('exploded');
  hint.style.visibility = 'visible';
  spawnParticles();
  startCountdown();

  revealTimer = setTimeout(() => {
    explosion.textContent = randomAnimal();
  }, REVEAL_DELAY_MS);

  resetTimer = setTimeout(() => {
    duckWrap.classList.remove('exploded');
    isExploded = false;
    counter.textContent = '';
  }, RESET_SECONDS * 1000);
}

duckWrap.addEventListener('click', explodeDuck);

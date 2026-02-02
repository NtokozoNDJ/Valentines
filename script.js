/* BACKGROUND HEARTS */
const bg = document.getElementById('bg');
// Reduced count for performance — fewer DOM nodes is faster
const HEART_COUNT = 40;

for (let i = 0; i < HEART_COUNT; i++) {
    const h = document.createElement('div');
    h.className = 'bg-heart';

    const size = 8 + Math.random() * 18;
    h.style.width = size + 'px';
    h.style.height = size + 'px';

    // give each background heart a subtle gradient tint
    h.style.background = 'linear-gradient(135deg, rgba(255,45,85,0.95), rgba(216,27,67,0.95))';

    h.style.left = Math.random() * 100 + 'vw';
    h.style.top = Math.random() * 100 + 'vh';

    h.style.opacity = 0.2 + Math.random() * 0.5;
    h.style.animationDuration = 6 + Math.random() * 10 + 's';

    // performance hints: don't capture pointer events and GPU-accelerate transforms
    h.style.pointerEvents = 'none';
    h.style.willChange = 'transform';

    bg.appendChild(h);
}

// Note: interactivity removed to improve performance (fewer event listeners)

/* SCREENS */
const enterScreen = document.getElementById('enterScreen');
const questionScreen = document.getElementById('questionScreen');
const finalScreen = document.getElementById('finalScreen');

const show = screen => {
    [enterScreen, questionScreen, finalScreen].forEach(s => s.classList.remove('show'));
    screen.classList.add('show');
};

/* HAPTIC HEARTBEAT */
let beat;
if ('vibrate' in navigator) {
    beat = setInterval(() => navigator.vibrate([20, 40, 20]), 1200);
}

/* HEART CONFETTI */
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let hearts = [];

const resize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
};
resize();
window.onresize = resize;

function spawnHearts(x, y, count = 120) {
    for (let i = 0; i < count; i++) {
        hearts.push({
            x, y,
            vx: (Math.random() - .5) * 14,
            vy: (Math.random() - .7) * 16,
            s: 8 + Math.random() * 8,
            life: 120
        });
    }
}

function drawHeart(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#ff2d55';
    ctx.fillRect(-s / 2, -s / 2, s, s);
    ctx.beginPath();
    ctx.arc(0, -s / 2, s / 2, 0, Math.PI * 2);
    ctx.arc(-s / 2, 0, s / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => {
        h.x += h.vx;
        h.y += h.vy;
        h.vy += .35;
        h.life--;
        drawHeart(h.x, h.y, h.s);
    });
    hearts = hearts.filter(h => h.life > 0);
    requestAnimationFrame(animate);
}
animate();

/* ENTER BURST */
document.getElementById('enterHeart').onclick = e => {
    const rect = e.target.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 160);
    show(questionScreen);
};

/* NO BUTTON DODGE */
const noBtn = document.getElementById('noBtn');
const card = document.querySelector('.card');

const moveNo = () => {
    const r = card.getBoundingClientRect();
    noBtn.style.left = Math.random() * (r.width - noBtn.offsetWidth) + 'px';
    noBtn.style.top = Math.random() * (r.height - noBtn.offsetHeight) + 'px';
};

moveNo();
noBtn.addEventListener('mouseenter', moveNo);
noBtn.addEventListener('touchstart', moveNo);

/* YES */
document.getElementById('yesBtn').onclick = () => {
    clearInterval(beat);
    spawnHearts(innerWidth / 2, innerHeight / 2, 200);
    show(finalScreen);
};

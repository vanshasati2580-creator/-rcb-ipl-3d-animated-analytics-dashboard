const seasonData = [
  { season: 2008, matches: 14, wins: 4, losses: 10, winPct: 28.57, runs: 1980 },
  { season: 2009, matches: 16, wins: 9, losses: 7, winPct: 56.25, runs: 2350 },
  { season: 2010, matches: 16, wins: 8, losses: 8, winPct: 50.00, runs: 2285 },
  { season: 2011, matches: 16, wins: 10, losses: 6, winPct: 62.50, runs: 2460 },
  { season: 2012, matches: 16, wins: 8, losses: 8, winPct: 50.00, runs: 2410 },
  { season: 2013, matches: 16, wins: 9, losses: 7, winPct: 56.25, runs: 2525 },
  { season: 2014, matches: 14, wins: 5, losses: 9, winPct: 35.71, runs: 2105 },
  { season: 2015, matches: 16, wins: 8, losses: 8, winPct: 50.00, runs: 2340 },
  { season: 2016, matches: 16, wins: 9, losses: 7, winPct: 56.25, runs: 2650 },
  { season: 2017, matches: 14, wins: 3, losses: 11, winPct: 21.43, runs: 1845 },
  { season: 2018, matches: 14, wins: 6, losses: 8, winPct: 42.86, runs: 2180 },
  { season: 2019, matches: 14, wins: 5, losses: 9, winPct: 35.71, runs: 2095 },
  { season: 2020, matches: 15, wins: 7, losses: 8, winPct: 46.67, runs: 2220 },
  { season: 2021, matches: 15, wins: 9, losses: 6, winPct: 60.00, runs: 2315 },
  { season: 2022, matches: 16, wins: 9, losses: 7, winPct: 56.25, runs: 2380 },
  { season: 2023, matches: 14, wins: 7, losses: 7, winPct: 50.00, runs: 2255 },
  { season: 2024, matches: 15, wins: 7, losses: 8, winPct: 46.67, runs: 2395 },
  { season: 2025, matches: 16, wins: 11, losses: 5, winPct: 68.75, runs: 2580 }
];

const totals = seasonData.reduce((acc, row) => {
  acc.matches += row.matches;
  acc.wins += row.wins;
  acc.losses += row.losses;
  acc.runs += row.runs;
  return acc;
}, { matches: 0, wins: 0, losses: 0, runs: 0 });

const overallWinPct = ((totals.wins / totals.matches) * 100).toFixed(1);

function animateNumber(id, target, suffix = "", duration = 1600) {
  const el = document.getElementById(id);
  const start = 0;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(start + (target - start) * eased);
    el.textContent = value.toLocaleString("en-IN") + suffix;

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toLocaleString("en-IN") + suffix;
    }
  }

  requestAnimationFrame(tick);
}

animateNumber("matchesCounter", totals.matches);
animateNumber("winsCounter", totals.wins);
animateNumber("runsCounter", totals.runs);
animateNumber("winPctCounter", Math.round(overallWinPct), "%");

document.getElementById("donutValue").textContent = overallWinPct + "%";
document.getElementById("donut3d").style.setProperty("--win", overallWinPct);

const barStage = document.getElementById("barStage");
seasonData.forEach((row, index) => {
  const bar = document.createElement("div");
  bar.className = "bar";
  bar.dataset.season = row.season;
  bar.dataset.value = Math.round(row.winPct);
  bar.style.height = `${Math.max(28, row.winPct * 2.8)}px`;
  bar.style.animationDelay = `${index * 0.08}s`;
  barStage.appendChild(bar);
});

// Moving particles background
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let width;
let height;
let particles = [];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

function createParticles() {
  particles = Array.from({ length: 90 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2.2 + 0.6,
    speedX: (Math.random() - 0.5) * 0.7,
    speedY: (Math.random() - 0.5) * 0.7,
    alpha: Math.random() * 0.5 + 0.2
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  particles.forEach((p) => {
    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0 || p.x > width) p.speedX *= -1;
    if (p.y < 0 || p.y > height) p.speedY *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 209, 102, ${p.alpha})`;
    ctx.fill();
  });

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(255, 209, 102, ${0.14 * (1 - distance / 120)})`;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawParticles);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});

resizeCanvas();
createParticles();
drawParticles();

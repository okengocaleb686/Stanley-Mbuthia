document.getElementById('year').textContent = new Date().getFullYear();

  const roles = ["Full-Stack Developer", "AI Model Evaluator", "Graphic Designer", "Network Engineer"];
  let i = 0;
  const roleEl = document.getElementById('role-word');
  setInterval(() => {
    i = (i + 1) % roles.length;
    roleEl.style.opacity = 0;
    setTimeout(() => {
      roleEl.textContent = roles[i];
      roleEl.style.opacity = 1;
    }, 250);
  }, 2600);
  roleEl.style.transition = 'opacity .25s ease';
document.getElementById('year').textContent = new Date().getFullYear();

 
/* ---------- Hero particle network ---------- */
function initHeroCanvas(canvas, host) {
  const ctx = canvas.getContext("2d");
  if (!ctx || !host) return;
  const palette = ["#6C3CE9", "#FF5D73", "#FFC93C", "#B4FF39", "#3CDBFF"];
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  const mouse = { x: 0, y: 0, active: false };
  const resize = () => {
    const rect = host.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(250, Math.floor((width * height) / 1000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: 1.5 + Math.random() * 2.5,
      c: palette[Math.floor(Math.random() * palette.length)],
    }));
  };
  const onMove = (e) => {
    const rect = host.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  };
  const onLeave = () => (mouse.active = false);
  let raf = 0;
  const tick = () => {
    ctx.clearRect(0, 0, width, height);
    // Move particles and react to mouse
    for (const p of particles) {
      if (mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140) {
          const f = (140 - Math.sqrt(d2)) / 140;
          p.vx += (dx / (Math.sqrt(d2) || 1)) * f * 0.4;
          p.vy += (dy / (Math.sqrt(d2) || 1)) * f * 0.4;
        }
      }
      p.vx *= 0.98;
      p.vy *= 0.98;
      p.x += p.vx;
      p.y += p.vy;
      // Wrap around screen
      if (p.x < 0) p.x += width;
      if (p.x > width) p.x -= width;
      if (p.y < 0) p.y += height;
      if (p.y > height) p.y -= height;
    }
    // Draw connection lines between close particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.strokeStyle = a.c;
          ctx.globalAlpha = (1 - d / 120) * 0.25;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    // Draw particles
    for (const p of particles) {
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  };
  resize();
  tick();
  window.addEventListener("resize", resize);
  host.addEventListener("mousemove", onMove);
  host.addEventListener("mouseleave", onLeave);
  // Return cleanup function
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    host.removeEventListener("mousemove", onMove);
    host.removeEventListener("mouseleave", onLeave);
  };
}

const heroCanvasEl = document.getElementById("heroCanvas");
const heroHostEl = document.getElementById("top");
if (heroCanvasEl && heroHostEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  initHeroCanvas(heroCanvasEl, heroHostEl);
}
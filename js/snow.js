// =========================================================================
// 7. SNOWHUSH PERMANENT SNOWFALL (NON-BLOCKING)
// =========================================================================
let snowAnimId = null;

function initSnowfall() {
  const canvas = document.getElementById("snowCanvas");
  if (!canvas) return;
  canvas.style.display = "block";
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 3.0 + 1.1,
    speedY: Math.random() * 0.9 + 0.45,
    speedX: Math.random() * 0.45 - 0.22,
    opacity: Math.random() * 0.6 + 0.25
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(224, 242, 254, ${f.opacity})`;
      ctx.fill();

      f.y += f.speedY;
      f.x += f.speedX + Math.sin(f.y * 0.015) * 0.28;

      if (f.y > height + 6) {
        f.y = -6;
        f.x = Math.random() * width;
      }
      if (f.x > width + 6) f.x = -6;
      if (f.x < -6) f.x = width + 6;
    }
    snowAnimId = requestAnimationFrame(draw);
  }
  if (snowAnimId) cancelAnimationFrame(snowAnimId);
  draw();
}

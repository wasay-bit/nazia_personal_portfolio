// The moving part of the page background: slow "line chart" ribbons that flow across the
// lower part of the screen, with chart-style markers riding on them. Moving the mouse shows a
// crosshair with a dot on each line, like hovering a chart. Purely decorative.
//
// (The soft color glows behind this are CSS: see `.aurora` in styles.js.)
// The colors match --v (violet), --g (gold) and --c (coral) in styles.js.

const VIOLET = "169,149,255";
const GOLD = "255,196,107";
const CORAL = "255,143,163";
const BG = "#0b0a14";

// One entry per line. `base` and `amp` are fractions of the screen height (where the line
// sits and how far it swings), `waves` is how many waves fit across the screen, `speed` is
// how fast it flows (negative flows the other way), and `alpha` is how strong it is drawn.
const RIBBONS = [
  { from: VIOLET, to: CORAL, base: 0.56, amp: 0.06, waves: 1.1, speed: 0.32, phase: 0.0, alpha: 0.6 },
  { from: CORAL, to: GOLD, base: 0.67, amp: 0.075, waves: 0.8, speed: -0.26, phase: 1.7, alpha: 0.5 },
  { from: GOLD, to: VIOLET, base: 0.77, amp: 0.055, waves: 1.4, speed: 0.4, phase: 3.1, alpha: 0.42 },
  { from: VIOLET, to: GOLD, base: 0.87, amp: 0.07, waves: 0.95, speed: -0.3, phase: 4.6, alpha: 0.36 },
];

const STEP = 14; // pixels between the points a line is drawn through

export function startBackground(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let strokes = [];
  let fills = [];
  let spacing = 120;
  let running = false;
  const mouse = { x: 0, on: false, glow: 0 };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = Math.min(window.innerHeight, 1400);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    strokes = RIBBONS.map((r) => {
      const gradient = ctx.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, `rgba(${r.from},${r.alpha})`);
      gradient.addColorStop(1, `rgba(${r.to},${r.alpha})`);
      return gradient;
    });
    fills = RIBBONS.map((r) => {
      const gradient = ctx.createLinearGradient(0, (r.base - r.amp) * height, 0, height);
      gradient.addColorStop(0, `rgba(${r.from},0.09)`);
      gradient.addColorStop(1, `rgba(${r.from},0)`);
      return gradient;
    });
    spacing = Math.max(96, width / 9);
  }

  // Height of a line at horizontal position x, t seconds in.
  function yAt(r, x, t) {
    const u = (x / Math.max(width, 700)) * Math.PI * 2 * r.waves;
    const wave = 0.65 * Math.sin(u + t * r.speed + r.phase) + 0.35 * Math.sin(u * 2.3 - t * r.speed * 1.6 + r.phase * 2);
    return height * (r.base + r.amp * wave);
  }

  function frame(now) {
    if (!running) return;
    const t = now / 1000;
    ctx.clearRect(0, 0, width, height);
    mouse.glow += ((mouse.on ? 1 : 0) - mouse.glow) * 0.08;

    RIBBONS.forEach((r, i) => {
      // The line, then the soft area under it.
      ctx.beginPath();
      for (let x = 0; x <= width + STEP; x += STEP) ctx.lineTo(x, yAt(r, x, t));
      ctx.strokeStyle = strokes[i];
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.lineTo(width + STEP, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fillStyle = fills[i];
      ctx.fill();

      // Hollow markers, like the data points on a line chart.
      ctx.lineWidth = 1.3;
      for (let x = (spacing * (0.3 + i * 0.23)) % spacing; x < width; x += spacing) {
        ctx.beginPath();
        ctx.arc(x, yAt(r, x, t), 2.8, 0, Math.PI * 2);
        ctx.fillStyle = BG;
        ctx.fill();
        ctx.stroke();
      }
    });

    // The crosshair under the mouse.
    const glow = mouse.glow;
    if (glow > 0.01) {
      const top = yAt(RIBBONS[0], mouse.x, t) - 26;
      ctx.setLineDash([3, 6]);
      ctx.strokeStyle = `rgba(255,255,255,${0.14 * glow})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(mouse.x, top);
      ctx.lineTo(mouse.x, height);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const r of RIBBONS) {
        const y = yAt(r, mouse.x, t);
        ctx.fillStyle = `rgba(${r.to},${0.2 * glow})`;
        ctx.beginPath();
        ctx.arc(mouse.x, y, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${r.to},${0.95 * glow})`;
        ctx.beginPath();
        ctx.arc(mouse.x, y, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(frame);
  }

  function setRunning(next) {
    if (next === running) return;
    running = next;
    if (running) requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.on = e.pointerType === "mouse"; // no crosshair while scrolling on a touch screen
  });
  document.addEventListener("pointerleave", () => {
    mouse.on = false;
  });
  window.addEventListener("blur", () => {
    mouse.on = false;
  });
  document.addEventListener("visibilitychange", () => setRunning(!document.hidden));
  setRunning(!document.hidden);
}

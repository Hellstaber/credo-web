// Small pictures drawn in moving dots, in the language of the deposits hero (lib/create-deposit-dots.mjs), for the deposit
// rows: a coin lifted by balloons, a certificate, a sprout on coins, a money box. Each is a list of layers on a 480 × 300
// field; a later layer covers the earlier ones, then every layer is filled with dots. A plain 2D canvas is enough here.

const W = 480, H = 300, TAU = Math.PI * 2;
const CORAL = '#ee5f42', BLUE = '#1e6e91', SOFT = '#6fa5c2', GREEN = '#5a9a55', LEAF = '#86bd80', GOLD = '#e0a13a', DEEP = '#b9771a';

const path = (d) => new Path2D(d);
const oval = (x, y, rx, ry = rx, turn = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, turn, 0, TAU); return p; };
const box = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
/** A filled shape with a crisp edge; `move` names the part it moves with */
const solid = (p, color, move, fill = 0.07) => [{ p, color, move, density: fill }, { p, line: 3, color, move, density: 0.55 }];
const line = (p, color, move, width = 2.4) => ({ p, line: width, color, move, density: 0.5 });
const mark = (text, x, y, size, color, move) => ({ text, x, y, size, color, move, density: 0.95 });
const coin = (x, y, r, color, move) => [...solid(oval(x, y, r), color, move, 0.035), line(oval(x, y, r * 0.8), color, move, 1.2), mark('₾', x, y, r * 1.15, DEEP, move)];

// Functions, as Path2D is only there in the browser
const ART = {
  child: () => ({
    layers: [
      line(path('M172 142C178 175 215 180 238 204'), SOFT, 'sway', 1.6),
      line(path('M240 116V204'), SOFT, 'sway', 1.6),
      line(path('M308 144C302 176 265 180 242 204'), SOFT, 'sway', 1.6),
      ...solid(oval(172, 96, 35, 44, -0.12), BLUE, 'left'),
      ...solid(oval(308, 98, 35, 44, 0.12), SOFT, 'right'),
      ...solid(oval(240, 70, 37, 46), CORAL, 'sway', 0.1),
      line(path('M154 78C157 68 163 62 170 60'), BLUE, 'left'),
      line(path('M221 50C224 41 230 35 238 33'), CORAL, 'sway'),
      line(path('M291 80C294 70 300 64 307 62'), SOFT, 'right'),
      ...coin(240, 238, 36, GOLD, 'sway'),
    ],
    moves: { sway: (t) => [Math.sin(t * 0.9) * 4, Math.sin(t * 1.2) * 6], left: (t) => [Math.sin(t * 0.9 - 0.5) * 7, Math.sin(t * 1.2 - 0.3) * 7], right: (t) => [Math.sin(t * 0.9 + 0.4) * 7, Math.sin(t * 1.2 + 0.5) * 7] },
  }),
  certificate: () => ({
    layers: [
      ...solid(box(152, 34, 210, 206, 14), SOFT, 'back', 0.03),
      ...solid(box(122, 54, 214, 206, 14), BLUE, 'page', 0.035),
      mark('₾', 160, 98, 46, BLUE, 'page'),
      ...[[190, 84, 112], [190, 106, 78], [146, 144, 164], [146, 166, 164], [146, 188, 110]].map(([x, y, w]) => ({ p: box(x, y, w, 7, 3.5), color: SOFT, move: 'page', density: 0.3 })),
      ...solid(path('M296 218 284 272 312 258 340 272 328 218Z'), CORAL, 'seal', 0.12),
      ...solid(oval(312, 202, 35), CORAL, 'seal', 0.12),
      line(oval(312, 202, 26), CORAL, 'seal', 1.6),
      mark('%', 312, 203, 32, CORAL, 'seal'),
    ],
    moves: { page: (t) => [0, Math.sin(t) * 3], back: (t) => [Math.sin(t * 0.7) * 4, Math.sin(t + 0.8) * 4], seal: (t) => [0, Math.sin(t - 0.6) * 5] },
  }),
  green: () => ({
    layers: [
      line(path('M240 204C238 176 244 140 240 96'), GREEN, 'stem', 5),
      ...solid(path('M240 158C196 160 160 134 154 88C202 86 236 112 240 158Z'), GREEN, 'leafL', 0.13),
      ...solid(path('M241 136C246 88 282 62 332 62C330 110 294 138 241 136Z'), LEAF, 'leafR', 0.13),
      ...solid(path('M240 100C220 80 222 48 242 28C260 50 260 80 240 100Z'), GREEN, 'top', 0.13),
      line(path('M236 152C212 134 188 112 166 98'), GREEN, 'leafL', 1.6),
      line(path('M246 132C272 108 296 86 320 72'), LEAF, 'leafR', 1.6),
      ...[246, 228, 210].flatMap((y, i) => [...solid(path(`M168 ${y}V${y + 14}C168 ${y + 34} 312 ${y + 34} 312 ${y + 14}V${y}Z`), [BLUE, SOFT, GOLD][i], 'still', 0.1), ...solid(oval(240, y, 72, 15), [BLUE, SOFT, GOLD][i], 'still', 0.1)]),
    ],
    moves: { still: () => [0, 0], stem: (t) => [Math.sin(t * 0.9) * 1, 0], leafL: (t) => [Math.sin(t * 0.9) * 3, Math.sin(t * 0.9 + 1) * 5], leafR: (t) => [Math.sin(t * 0.9) * 3, Math.sin(t * 0.9 - 0.6) * 5], top: (t) => [Math.sin(t * 0.9) * 5, Math.sin(t * 1.1) * 2] },
  }),
  piggy: () => ({
    layers: [
      line(path('M142 160C120 160 116 138 130 134C142 132 142 148 128 148'), CORAL, 'pig', 3),
      ...solid(box(178, 216, 26, 46, 8), CORAL, 'pig'), ...solid(box(272, 216, 26, 46, 8), CORAL, 'pig'),
      ...solid(oval(236, 172, 98, 66), CORAL, 'pig', 0.085),
      ...solid(path('M276 122C280 100 296 90 314 92C316 112 308 128 294 136Z'), CORAL, 'pig', 0.16),
      ...solid(oval(334, 178, 17, 25), CORAL, 'pig', 0.18),
      { p: oval(330, 172, 2.6, 5), color: BLUE, move: 'pig', density: 1 }, { p: oval(339, 172, 2.6, 5), color: BLUE, move: 'pig', density: 1 },
      { p: oval(296, 156, 5), color: BLUE, move: 'pig', density: 1 },
      line(path('M204 118C216 114 232 114 246 116'), BLUE, 'pig', 5),
      ...coin(225, 56, 28, GOLD, 'coin'),
    ],
    // the coin hangs, drops into the slot and fades, then the next one comes
    moves: { pig: (t) => { const p = t % 4; return [0, p > 2.6 && p < 3.2 ? Math.sin((p - 2.6) / 0.6 * Math.PI) * 4 : 0]; }, coin: (t) => { const p = t % 4; return p < 2 ? [0, Math.sin(p * Math.PI) * 4, Math.min(1, p * 2.5)] : p < 2.6 ? [0, ((p - 2) / 0.6) ** 2 * 58, 1 - Math.max(0, (p - 2.35) / 0.25)] : [0, 0, 0]; } },
  }),
};

/** Which layer is on top at every point of the field, then dots at random places of each */
function scatter(layers) {
  const canvas = Object.assign(document.createElement('canvas'), { width: W * 2, height: H * 2 });
  const pen = canvas.getContext('2d', { willReadFrequently: true });
  const owner = new Uint8Array(W * H * 4);
  layers.forEach((layer, i) => {
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, W * 2, H * 2);
    pen.scale(2, 2);
    if (layer.text) {
      pen.font = `700 ${layer.size}px Inter, sans-serif`;
      pen.textAlign = 'center';
      const box = pen.measureText(layer.text);
      pen.fillText(layer.text, layer.x, layer.y + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2);
    } else if (layer.line) {
      pen.lineWidth = layer.line;
      pen.lineCap = pen.lineJoin = 'round';
      pen.stroke(layer.p);
    } else pen.fill(layer.p);
    const px = pen.getImageData(0, 0, W * 2, H * 2).data;
    for (let k = 0; k < owner.length; k++) if (px[k * 4 + 3] > 127) owner[k] = i + 1;
  });
  const dots = [];
  for (let k = 0; k < owner.length; k++) {
    const layer = layers[owner[k] - 1];
    if (!layer || Math.random() > layer.density / 4) continue;
    dots.push({ x: (k % (W * 2)) / 2 + Math.random() / 2, y: Math.floor(k / (W * 2)) / 2 + Math.random() / 2, layer, r: 0.65 + Math.random() * 0.6, seed: Math.random(), away: Math.random() * TAU, flies: Math.random() < 0.07, px: 0, py: 0 });
  }
  return dots;
}

const speck = (color) => {
  const canvas = Object.assign(document.createElement('canvas'), { width: 12, height: 12 }), pen = canvas.getContext('2d');
  pen.fillStyle = color;
  pen.arc(6, 6, 5.5, 0, TAU);
  pen.fill();
  return canvas;
};

/** Fills the canvas with a picture of ART; its dots gather the first time it comes into view and step aside for the pointer. */
export function createDotArt(canvas, name) {
  const { layers, moves } = ART[name](), dots = scatter(layers), pen = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // stamped from one small image per colour: far cheaper than an arc for each of thousands of dots
  const groups = Object.values(dots.reduce((all, dot) => { const key = dot.layer.color + (dot.seed < 0.5); (all[key] ??= { face: speck(dot.layer.color), alpha: dot.seed < 0.5 ? 0.6 : 0.95, dots: [] }).dots.push(dot); return all; }, {}));
  let scale = 1, frame = 0, last = 0, clock = 0, pointer = null;

  function draw() {
    // the whole canvas: its height is rounded, so it isn't exactly H
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.setTransform(scale, 0, 0, scale, 0, 0);
    const now = still ? 1 : clock, at = Object.fromEntries(Object.entries(moves).map(([key, move]) => [key, move(now)]));
    for (const group of groups) {
      pen.globalAlpha = group.alpha;
      for (const dot of group.dots) {
        const [dx, dy, show = 1] = at[dot.layer.move];
        const come = still ? 1 : Math.max(0, Math.min(1, (clock - dot.seed * 0.7) / 1.1)), left = (1 - come) ** 3;
        let x = dot.x + dx + Math.cos(dot.away) * left * 110, y = dot.y + dy + Math.sin(dot.away) * left * 80, r = dot.r * show * Math.min(1, come * 1.6);
        if (dot.flies && !still) { const p = (clock * 0.16 + dot.seed * 7) % 1; x += Math.cos(dot.away) * p * p * 26; y -= p * p * 46; r *= 1 - p; }
        let tx = 0, ty = 0;
        if (pointer) { const gx = x - pointer.x, gy = y - pointer.y, far = Math.hypot(gx, gy) || 1; if (far < 46) { const push = (1 - far / 46) * 16; tx = gx / far * push; ty = gy / far * push; } }
        dot.px += (tx - dot.px) * 0.14; dot.py += (ty - dot.py) * 0.14;
        if (r < 0.05) continue;
        x += dot.px; y += dot.py;
        pen.drawImage(group.face, x - r, y - r, r * 2, r * 2);
      }
    }
  }
  const tick = (time) => { frame = requestAnimationFrame(tick); clock += Math.min((time - last) / 1000, 0.1); last = time; draw(); };
  const resize = () => { const ratio = Math.min(devicePixelRatio || 1, 2); canvas.width = canvas.clientWidth * ratio; canvas.height = canvas.clientHeight * ratio; scale = canvas.width / W; draw(); };
  const move = (event) => { if (event.pointerType !== 'mouse' || still) return; const b = canvas.getBoundingClientRect(); pointer = { x: (event.clientX - b.left) / b.width * W, y: (event.clientY - b.top) / b.height * H }; };
  const leave = () => { pointer = null; };
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerleave', leave);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const seen = new IntersectionObserver(([entry]) => { cancelAnimationFrame(frame); if (entry.isIntersecting && !still) { last = performance.now(); frame = requestAnimationFrame(tick); } }, { threshold: 0.2 });
  seen.observe(canvas);
  return () => { cancelAnimationFrame(frame); sizes.disconnect(); seen.disconnect(); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave); };
}

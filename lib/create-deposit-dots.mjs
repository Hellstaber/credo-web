// The deposits hero's moving picture, in the language of the transfers globe: a cloud of dots, blue to coral, that stands
// as coin stacks growing with the term (0), a lari coin (1) or a rising wave (2) and flows from one into another, with
// thin lines and small labels over it. Plain WebGL for the dots, a 2D canvas for the lines, HTML for the labels.
// The interest shown is a term deposit's, 10 000 ₾, by the rates on credobank.ge on 23.12.2026: keep it in step with
// components/Deposits/data.ts. The standalone version is prototypes/deposits-hero.html.

const VERTEX = /* glsl */ `
attribute vec3 pA, nA, pB, nB;
attribute vec2 mA, mB;   // x: opacity, y: the stack an interest coin belongs to, or -1
attribute vec4 seed;
uniform float time, morph, kindA, kindB, dist, dpr, size, lift;
uniform vec2 focal;
uniform mat3 turn;
varying vec3 color;
varying float alpha;

// What each shape does by itself: interest coins land and dissolve, the wave rolls
vec3 live(float kind, vec3 p, vec2 meta, out float a, out float coral) {
  a = meta.x; coral = 0.;
  if (kind < .5 && meta.y >= 0.) {
    float ph = mod(time - meta.y * 1.3, 8.4);
    p.y += 1.3 * pow(1. - clamp(ph / .9, 0., 1.), 3.);
    float k = clamp((ph - 5.8 - seed.x * .5) / 1.7, 0., 1.);
    p += vec3((seed.y - .5) * 1.1, .5 + seed.z * 1.3, (seed.w - .5) * 1.1) * k * k;
    a *= smoothstep(0., .5, ph) * (1. - k) * step(.0, time - meta.y * 1.3);
    coral = 1.;
  }
  if (kind > 1.5) p.y += .10 * sin(p.x * 1.7 - time * 1.1 + p.z * 1.3) + .06 * sin(p.z * 2.6 + time * .8);
  return p;
}
void main() {
  float aA, aB, cA, cB;
  vec3 a = live(kindA, pA, mA, aA, cA), b = live(kindB, pB, mB, aB, cB);
  float m = smoothstep(0., 1., clamp(morph * 1.5 - seed.x * .5, 0., 1.));
  vec3 p = mix(a, b, m), n = normalize(mix(nA, nB, m) + .0001);
  float air = sin(m * 3.14159);
  p += (seed.yzw - .5) * 1.5 * air;

  // now and then a dot leaves the surface and fades, as on the transfers globe
  float period = 7. + seed.x * 7., ph = mod(time + seed.y * period, period) / period;
  float flies = step(seed.w, .14);
  p += (n * .55 + vec3(0., .5, 0.) + (seed.zxy - .5) * .4) * flies * ph * ph;
  float fade = mix(1., (1. - smoothstep(.45, 1., ph)) * smoothstep(0., .08, ph), flies);

  vec3 q = turn * p, r = turn * n;
  q.y -= lift;
  float z = dist - q.z;
  gl_Position = vec4(q.x * focal.x, q.y * focal.y, 0., z);
  gl_PointSize = max(1., size * dpr * mix(.65, 1.4, seed.z) * dist / z);

  float facing = dot(r, normalize(vec3(0., 0., dist) - q));
  float solid = mix(.13, 1., smoothstep(-.1, .3, facing));
  alpha = mix(aA, aB, m) * mix(solid, .7, air) * fade * mix(.6, 1., seed.y);

  // coral at the top right, blue at the bottom left
  float tone = clamp(.5 + (q.x * .8 + q.y * 1.1) * .2, 0., 1.);
  vec3 blue = vec3(.118, .431, .569), soft = vec3(.42, .64, .75), warm = vec3(.96, .34, .25);
  color = tone < .6 ? mix(blue, soft, tone / .6) : mix(soft, warm, smoothstep(.6, .92, tone));
  color = mix(color, warm, mix(cA, cB, m));
}
`;

const FRAGMENT = /* glsl */ `
precision mediump float;
varying vec3 color;
varying float alpha;
void main() {
  float r = length(gl_PointCoord - .5);
  float a = (1. - smoothstep(.36, .5, r)) * alpha;
  gl_FragColor = vec4(color * a, a);
}
`;

/** Fills `stage` with the picture; load the Inter font first, the lari sign is drawn from it. */
export function createDepositDots(stage, first = 0) {
  const N = innerWidth < 861 ? 15000 : 34000, DIST = 11, TAU = Math.PI * 2;
  const dots = document.createElement("canvas"), lines = document.createElement("canvas");
  stage.append(dots, lines);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gl = dots.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }), pen = lines.getContext("2d");
  if (!gl) { stage.replaceChildren(); return { show() {}, look() {}, destroy() {} }; }
  const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);

  /* ---------- Shapes: every one fills the same number of dots, so one can turn into another ---------- */
  // The lari sign as a list of points in a unit square
  const glyph = (() => {
    const c = Object.assign(document.createElement("canvas"), { width: 200, height: 200 }), g = c.getContext("2d");
    g.font = "700 170px Inter, sans-serif"; g.textAlign = "center"; g.textBaseline = "alphabetic";
    const box = g.measureText("₾");
    g.fillText("₾", 100, 100 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2);
    const px = g.getImageData(0, 0, 200, 200).data, list = [];
    for (let y = 0; y < 200; y++) for (let x = 0; x < 200; x++) if (px[(y * 200 + x) * 4 + 3] > 128) list.push([x / 100 - 1, 1 - y / 100]);
    return list;
  })();
  const inGlyph = () => { const p = glyph[Math.random() * glyph.length | 0]; return [p[0] + rnd(-.005, .005), p[1] + rnd(-.005, .005)]; };

  function shape(fill) {
    const s = { p: new Float32Array(N * 3), n: new Float32Array(N * 3), m: new Float32Array(N * 2) };
    let i = 0;
    const put = (x, y, z, nx, ny, nz, a = .8, stack = -1) => { s.p.set([x, y, z], i * 3); s.n.set([nx, ny, nz], i * 3); s.m.set([a, stack], i * 2); i++; };
    fill(put, () => i);
    return s;
  }

  const COUNT = [3, 5, 8, 11, 15], GAP = 1.16, R = .47, H = .165, FLOOR = -1.35;
  const stackX = (k) => (k - 2) * GAP, stackTop = (k) => FLOOR + COUNT[k] * H;
  const stacks = shape((put, used) => {
    const coin = (x, y, k, amount, top) => {
      for (let j = 0; j < amount; j++) {
        const t = rnd(0, TAU), c = Math.cos(t), s = Math.sin(t), kind = Math.random();
        if (top && kind < .5) {
          const rr = R * .97 * Math.sqrt(Math.random());
          if (kind < .14) { const a = R * (Math.random() < .5 ? .97 : .76); put(x + a * c, y + H, a * s, 0, 1, 0, .95, k); }
          else if (kind < .36) { const [u, v] = inGlyph(); put(x + u * R * .62, y + H, -v * R * .62, 0, 1, 0, .95, k); }
          else put(x + rr * c, y + H, rr * s, 0, 1, 0, .35, k);
        } else {
          // the two edges are crisp lines, the side between them is reeded
          const edge = Math.random();
          const h = edge < .36 ? .012 : edge < .66 ? H - .02 : rnd(.03, H - .04), q = edge < .66 ? t : Math.round(t / TAU * 44) / 44 * TAU;
          put(x + R * Math.cos(q), y + h, R * Math.sin(q), Math.cos(q), 0, Math.sin(q), edge < .66 ? .9 : .5, k);
        }
      }
    };
    const total = COUNT.reduce((a, b) => a + b), side = Math.floor(N * .74 / total);
    COUNT.forEach((n, k) => {
      for (let c = 0; c < n; c++) coin(stackX(k), FLOOR + c * H, -1, c === n - 1 ? side * 2 : side, c === n - 1);
      coin(stackX(k), stackTop(k), k, Math.floor(N * .018), true);
    });
    // a faint floor that thins out away from the stacks
    while (used() < N) { const k = Math.random() * 5 | 0, t = rnd(0, TAU), r = R + .05 + Math.abs(rnd(-1, 1) * rnd()) * 1.3; put(stackX(k) + r * Math.cos(t), FLOOR, r * Math.sin(t) * .9, 0, 1, 0, .34 * Math.max(0, 1 - (r - R) / 1.35)); }
  });

  const CR = 1.95, CH = .2;
  const coin = shape((put, used) => {
    while (used() < N) {
      const kind = Math.random(), t = rnd(0, TAU), c = Math.cos(t), s = Math.sin(t), f = Math.random() < .62 ? 1 : -1;
      if (kind < .3) { const [u, v] = inGlyph(); put(u * 1.22 * f, v * 1.22, (CH + .05) * f, 0, 0, f, .95); }
      else if (kind < .44) { const r = CR * (Math.random() < .55 ? rnd(.975, 1) : rnd(.835, .85)); put(r * c, r * s, CH * f, 0, 0, f, .9); }
      else if (kind < .5) { const q = Math.round(t / TAU * 72) / 72 * TAU, r = CR * rnd(.88, .94); put(r * Math.cos(q), r * Math.sin(q), CH * f, 0, 0, f, .8); }
      else if (kind < .76) { const r = CR * .83 * Math.sqrt(Math.random()); put(r * c, r * s, CH * f, 0, 0, f, .34); }
      else { const q = Math.round(t / TAU * 130) / 130 * TAU; put(CR * Math.cos(q), CR * Math.sin(q), rnd(-CH, CH), Math.cos(q), Math.sin(q), 0, .75); }
    }
  });

  const rise = (x) => -1.15 + 2.6 * (Math.exp((x + 3.1) * .42) - 1) / (Math.exp(6.2 * .42) - 1);
  const wave = shape((put, used) => {
    const cols = Math.round(Math.sqrt(N * 1.75)), rows = Math.ceil(N / cols);
    for (let a = 0; a < cols; a++) for (let b = 0; b < rows && used() < N; b++) {
      const x = -3.1 + 6.2 * a / (cols - 1), z = -1.9 + 3.8 * b / (rows - 1);
      const edge = Math.min(1, (3.1 - Math.abs(x)) / .7, (1.9 - Math.abs(z)) / .6);
      put(x + rnd(-.008, .008), rise(x) - .1 * z * z * .5, z, -.35, 1, .15, .85 * Math.max(0, edge) ** 1.2);
    }
    while (used() < N) put(0, rise(0), 0, 0, 1, 0, 0);
  });
  const SHAPES = [stacks, coin, wave];

  /* ---------- WebGL ---------- */
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, source); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
    gl.attachShader(program, sh);
  }
  gl.linkProgram(program); gl.useProgram(program);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const buffer = (data) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
  const attr = (name, b, size) => { const at = gl.getAttribLocation(program, name); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, size, gl.FLOAT, false, 0, 0); };
  const gpu = SHAPES.map((s) => ({ p: buffer(s.p), n: buffer(s.n), m: buffer(s.m) }));
  attr("seed", buffer(Float32Array.from({ length: N * 4 }, () => Math.random())), 4);
  const U = Object.fromEntries(["time", "morph", "kindA", "kindB", "dist", "dpr", "size", "lift", "focal", "turn"].map((n) => [n, gl.getUniformLocation(program, n)]));

  let from = 0, to = 0, morphAt = -9;
  const bind = () => { for (const [x, k] of [["A", from], ["B", to]]) { attr("p" + x, gpu[k].p, 3); attr("n" + x, gpu[k].n, 3); attr("m" + x, gpu[k].m, 2); } };

  /* ---------- View: the same projection for the dots, the lines and the labels ---------- */
  let W = 1, HGT = 1, dpr = 1, unit = 100, turn = [], small = false;
  const lookX = { now: 0, to: 0 }, lookY = { now: 0, to: 0 };
  const POSE = [{ yaw: -.42, sway: .2, pitch: .3, lift: .05 }, { yaw: -.42, sway: .5, pitch: .16, lift: 0 }, { yaw: -.36, sway: .12, pitch: .44, lift: .02 }];
  let lift = 0;
  const project = ([x, y, z]) => {
    const q = [0, 1, 2].map((r) => turn[r] * x + turn[r + 3] * y + turn[r + 6] * z), depth = DIST - q[2];
    return { x: W / 2 + q[0] * unit * DIST / depth, y: HGT / 2 - (q[1] - lift) * unit * DIST / depth, z: q[2] };
  };
  function resize() {
    W = stage.clientWidth; HGT = stage.clientHeight; small = W < 600;
    dpr = Math.min(devicePixelRatio || 1, 2);
    for (const c of [dots, lines]) { c.width = W * dpr; c.height = HGT * dpr; }
    gl.viewport(0, 0, dots.width, dots.height);
    unit = Math.min(W / 7.4, HGT / 5.1);
  }

  /* ---------- Labels ---------- */
  // A term deposit of 10 000 ₾, interest at the end of the term, rates from credobank.ge on 23.12.2026
  const EARN = [["+234 ₾", "3 თვე"], ["+485 ₾", "6 თვე"], ["+1 005 ₾", "12 თვე"], ["+1 530 ₾", "18 თვე"], ["+2 120 ₾", "24 თვე"]];
  const make = (icon, main, sub, c) => { const el = document.createElement("div"); el.style.setProperty("--c", c); el.innerHTML = `<i>${icon}</i><span>${main}</span><small>${sub}</small>`; stage.append(el); return el; };
  const BLUE = "#1e6e91", SOFT = "#7fafc9", CORAL = "#ee5f42";
  const LABELS = [
    EARN.map(([a, b], k) => make("%", a, b, [BLUE, BLUE, SOFT, CORAL, CORAL][k])),
    [make("₾", "10.6%-მდე", "ლარი", CORAL), make("$", "2.9%-მდე", "დოლარი", BLUE), make("€", "1.65%-მდე", "ევრო", SOFT)],
    [0, 2, 4].map((k) => make("%", EARN[k][0], EARN[k][1], [BLUE, 0, SOFT, 0, CORAL][k])),
  ];
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = (v) => (v = clamp(v), v * v * (3 - 2 * v));
  const place = (el, at, show, dy = 0) => {
    const half = el.offsetWidth / 2 + 8;
    el.style.opacity = show;
    el.style.transform = `translate(${clamp(at.x, half, W - half)}px, ${at.y + dy}px) translate(-50%, -50%) scale(${.8 + .2 * show})`;
  };

  /* ---------- Lines: a quiet track, a bright stretch running along it, and rings where it stops ---------- */
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), rgb = (c, a) => `rgba(${c.map(Math.round)},${a})`;
  const cBlue = [30, 110, 145], cSoft = [127, 175, 201], cCoral = [238, 95, 66];
  const tint = (t) => (t < .5 ? mix(cBlue, cSoft, t * 2) : mix(cSoft, cCoral, t * 2 - 1));
  function track(points, head, show, hide) {
    const n = points.length - 1;
    pen.lineCap = "round";
    for (let i = 0; i < n; i++) {
      const t = i / n, a = points[i], b = points[i + 1], behind = head - t, tail = behind >= 0 && behind < .3 ? 1 - behind / .3 : 0;
      const seen = show * (hide ? hide(a) : 1);
      pen.beginPath(); pen.moveTo(a.x, a.y); pen.lineTo(b.x, b.y);
      pen.lineWidth = 1.2 + tail * 1.1; pen.strokeStyle = rgb(tint(t), (.3 + tail * .7) * seen); pen.stroke();
    }
  }
  function ring(at, color, show, pulse = 0) {
    pen.beginPath(); pen.arc(at.x, at.y, 4, 0, TAU); pen.fillStyle = `rgba(255,255,255,${show})`; pen.fill();
    pen.lineWidth = 1.8; pen.strokeStyle = rgb(color, show); pen.stroke();
    if (pulse > 0 && pulse < 1) { pen.beginPath(); pen.arc(at.x, at.y, 4 + pulse * 14, 0, TAU); pen.lineWidth = 1.2; pen.strokeStyle = rgb(color, (1 - pulse) * .6 * show); pen.stroke(); }
  }
  // The growth line over the stacks: a smooth curve through their tops
  const spline = (pts, steps = 18) => pts.slice(1).flatMap((_, i) => {
    const [a, b, c, d] = [pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)]];
    return Array.from({ length: steps + (i === pts.length - 2 ? 1 : 0) }, (_, s) => { const t = s / steps; return [0, 1, 2].map((k) => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)); });
  });
  const crest = COUNT.map((_, k) => [stackX(k), stackTop(k) + .62, 0]), growth = spline(crest);

  const SCENE = [
    (time, show) => {
      const run = (time % 6.5) / 4.2;
      track(growth.map(project), run, show);
      crest.forEach((p, k) => {
        const ph = ((time - k * 1.3) % 8.4 + 8.4) % 8.4, on = time < k * 1.3 ? 0 : ease((ph - .6) / .4) * (1 - ease((ph - 4.3) / .5));
        const at = project(p);
        ring(at, tint(k / 4), show, (run - k / 4) * 2.4);
        place(LABELS[0][k], at, on * show, -30);
      });
    },
    (time, show) => {
      [[2.5, .42, .5, 0], [2.75, -.3, .5, Math.PI / 2]].forEach(([r, tilt, speed, start], o) => {
        const at = (a) => { const x = r * Math.cos(a), z = r * Math.sin(a); return [x, x * tilt * .55, z]; };
        const points = Array.from({ length: 121 }, (_, i) => project(at(i / 120 * TAU)));
        const flat = (p) => Math.hypot(p.x - W / 2, p.y - HGT / 2) < unit * 1.75 && p.z < 0 ? .06 : p.z < 0 ? .5 : 1;
        track(points, ((time * Math.abs(speed) * .26 + o * .4) % 1.3), show * .9, flat);
        (o ? [2] : [0, 1]).forEach((k) => {
          const p = project(at(time * speed * .55 + start + (k === 1 ? Math.PI : 0)));
          const near = flat(p) < .2 || Math.abs(p.x - W / 2) < unit * 1.9 ? 0 : 1, el = LABELS[1][k];
          el.near = el.near === undefined ? near : el.near + (near - el.near) * .08;
          if (el.near > .02) ring(p, k === 0 ? cCoral : k === 1 ? cBlue : cSoft, show * el.near);
          place(el, p, show * el.near, -26);
        });
      });
    },
    (time, show) => {
      const y = (x, z) => rise(x) - .05 * z * z + .10 * Math.sin(x * 1.7 - time * 1.1 + z * 1.3) + .06 * Math.sin(z * 2.6 + time * .8);
      [-.9, 0, .9].forEach((z, o) => track(Array.from({ length: 70 }, (_, i) => { const x = -2.6 + 5.2 * i / 69; return project([x, y(x, z) + .03, z]); }), ((time + o * 2.1) % 6) / 4, show * (o === 1 ? 1 : .55)));
      [-1.9, .3, 2.4].forEach((x, k) => {
        const base = project([x, y(x, 0) + .03, 0]), top = project([x, y(x, 0) + (k === 1 && small ? 1.15 : .55 + k * .1), 0]);
        const on = show * ease((time - switched - .8 - k * .5) / .6);
        pen.beginPath(); pen.moveTo(base.x, base.y); pen.lineTo(top.x, top.y); pen.lineWidth = 1.2; pen.strokeStyle = rgb(tint(k / 2), .55 * on); pen.stroke();
        ring(base, tint(k / 2), on, ((time + k) % 3) / 1.4);
        place(LABELS[2][k], top, on, -14);
      });
    },
  ];

  /* ---------- Loop ---------- */
  let clock = 0, last = 0, frame = 0, switched = 0;
  function draw() {
    const m = clamp((clock - morphAt) / 1.7), k = ease(m), a = POSE[from], b = POSE[to], v = (n) => a[n] + (b[n] - a[n]) * k;
    lookX.now += (lookX.to - lookX.now) * .06; lookY.now += (lookY.to - lookY.now) * .06;
    const yaw = v("yaw") + v("sway") * Math.sin(clock * .32) + lookX.now * .35, pitch = v("pitch") + lookY.now * .16;
    lift = v("lift");
    const [cy, sy, cx, sx] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    turn = [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy];

    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(U.time, clock); gl.uniform1f(U.morph, m); gl.uniform1f(U.kindA, from); gl.uniform1f(U.kindB, to);
    gl.uniform1f(U.dist, DIST); gl.uniform1f(U.dpr, dpr); gl.uniform1f(U.size, clamp(unit * .0175, 1.45, 2.4)); gl.uniform1f(U.lift, lift);
    gl.uniform2f(U.focal, unit * DIST / (W / 2), unit * DIST / (HGT / 2)); gl.uniformMatrix3fv(U.turn, false, turn);
    gl.drawArrays(gl.POINTS, 0, N);

    pen.setTransform(dpr, 0, 0, dpr, 0, 0); pen.clearRect(0, 0, W, HGT);
    if (from !== to && m < .35) SCENE[from](clock, 1 - m / .35);
    else if (from !== to) LABELS[from].forEach((el) => (el.style.opacity = 0));
    if (from === to || m > .6) SCENE[to](clock, from === to ? 1 : ease((m - .6) / .4));
  }
  function tick(now) { frame = requestAnimationFrame(tick); clock += Math.min((now - last) / 1000, .05); last = now; draw(); }
  function show(kind, instant) {
    if (kind === to && !instant) return;
    from = instant ? kind : to; to = kind; morphAt = instant ? -9 : clock; switched = instant ? clock - 1 : clock;
    if (still) { from = to; morphAt = -9; clock = kind ? 20 : 12.2; switched = 0; LABELS.flat().forEach((el) => (el.style.opacity = 0)); }
    bind();
    if (still) draw();
  }
  resize();
  show(first, true);
  const sizes = new ResizeObserver(() => { resize(); draw(); });
  sizes.observe(stage);
  const seen = new IntersectionObserver(([e]) => { cancelAnimationFrame(frame); if (e.isIntersecting && !still) { last = performance.now(); frame = requestAnimationFrame(tick); } });
  seen.observe(stage);
  return {
    show: (kind) => show(kind),
    /** Where the pointer is over the stage, -1 to 1 each way: the shape turns a little after it */
    look(x, y) { if (!still) { lookX.to = clamp(x, -1, 1); lookY.to = clamp(y, -1, 1); } },
    destroy() { cancelAnimationFrame(frame); sizes.disconnect(); seen.disconnect(); gl.getExtension("WEBGL_lose_context")?.loseContext(); stage.replaceChildren(); },
  };
}

/* ------------------------------------------------------------------
   Dot-matrix hero background (canvas)

   Loads the pre-baked loop from assets/dot-matrix-data.js (175 x 26
   dots, 315 keyframes, 10.5 s seamless) and renders it full-bleed
   behind the agent hero. Dot colour and brightness come from CSS
   (--dot on .agent-hero__dots) so the palette stays with the theme.
------------------------------------------------------------------- */
(() => {
  'use strict';

  const D = window.DOT_MATRIX_DATA;
  const canvas = document.getElementById('heroDots');
  if (!D || !canvas) return;

  const ctx = canvas.getContext('2d');
  const TAU = Math.PI * 2;
  const CELLS = D.cols * D.rows;
  const R_STEP = D.rMax / D.levels;
  /* the source loop is authored for a ~690px card; at full-bleed width the dots
     would touch each other and read as blobs, so keep them a bit finer */
  const RADIUS = 0.55;

  let frames = null;
  let scale = 1;
  let cssW = 0;
  let cssH = 0;
  let startedAt = performance.now();
  let pausedAt = null;
  let offset = 0;
  let rafId = 0;
  let visible = true;
  const xs = new Float32Array(D.cols);
  const ys = new Float32Array(D.rows);

  /* ---------- decode: base64 -> deflate -> delta ---------- */
  async function decode() {
    const bin = Uint8Array.from(atob(D.data), (c) => c.charCodeAt(0));
    const stream = new Blob([bin]).stream().pipeThrough(new DecompressionStream('deflate'));
    const raw = new Uint8Array(await new Response(stream).arrayBuffer());
    for (let f = 1; f < D.frames; f++) {
      const a = f * CELLS;
      const b = a - CELLS;
      for (let i = 0; i < CELLS; i++) raw[a + i] = (raw[b + i] + raw[a + i]) & 255;
    }
    return raw;
  }

  /* ---------- layout ---------- */
  function layout() {
    const rect = canvas.getBoundingClientRect();
    cssW = rect.width;
    cssH = rect.height;
    if (!cssW || !cssH) return;
    const dpr = Math.min(window.devicePixelRatio || 1, cssW < 700 ? 1.5 : 2);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    /* shrink with the viewport, but never below a readable dot size on phones;
       the matrix is simply cropped on the sides there */
    scale = Math.max(cssW / D.cardWidth, 1.15);
    const ox = (cssW - D.cardWidth * scale) / 2;
    /* anchor the field to the headline instead of a fixed pixel offset, so a
       phone gets the same framing as desktop: the first row of dots starts just
       above the title, whatever the hero height is */
    const title = document.querySelector(".agent-hero__title");
    const heroTop = canvas.getBoundingClientRect().top;
    const titleTop = title ? title.getBoundingClientRect().top - heroTop : 136;
    const TOP = Math.max(64, titleTop - 32);
    const oy = TOP - D.originY * scale;
    for (let c = 0; c < D.cols; c++) xs[c] = ox + (D.originX + c * D.pitchX) * scale;
    for (let r = 0; r < D.rows; r++) ys[r] = oy + (D.originY + r * D.pitchY) * scale;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = getComputedStyle(canvas).getPropertyValue('--dot').trim() || '#ff9a63';
  }

  /* ---------- one frame at t seconds ---------- */
  function draw(t) {
    if (!frames || !cssW) return;
    const pos = (((t % D.duration) + D.duration) % D.duration) / D.duration * D.frames;
    const f0 = Math.floor(pos);
    const k = pos - f0;
    const o0 = (f0 % D.frames) * CELLS;
    const o1 = ((f0 + 1) % D.frames) * CELLS;
    const k0 = 1 - k;

    ctx.clearRect(0, 0, cssW, cssH);
    ctx.beginPath();
    let i = 0;
    for (let r = 0; r < D.rows; r++) {
      const y = ys[r];
      for (let c = 0; c < D.cols; c++, i++) {
        const v = frames[o0 + i] * k0 + frames[o1 + i] * k;
        if (v < 1.5) continue;
        const rad = v * R_STEP * scale * RADIUS;
        const x = xs[c];
        ctx.moveTo(x + rad, y);
        ctx.arc(x, y, rad, 0, TAU);
      }
    }
    ctx.fill();
  }

  /* ---------- timeline ---------- */
  const now = () => ((pausedAt !== null ? pausedAt : performance.now()) - startedAt) / 1000 + offset;

  function tick() {
    draw(now());
    rafId = requestAnimationFrame(tick);
  }

  function play() {
    if (!visible) return;
    if (pausedAt !== null) {
      startedAt += performance.now() - pausedAt;
      pausedAt = null;
    }
    if (!rafId) tick();
  }

  function pause() {
    pausedAt = performance.now();
    cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function seek(t) {
    offset = t;
    startedAt = performance.now();
    if (pausedAt !== null) pausedAt = startedAt;
    draw(t);
  }

  /* ---------- start ---------- */
  decode()
    .then((data) => {
      frames = data;
      layout();

      const ro = new ResizeObserver(() => {
        layout();
        draw(now());
      });
      ro.observe(canvas);

      /* stop the loop while the hero is off-screen or the tab is hidden */
      const io = new IntersectionObserver(
        (entries) => {
          visible = entries[0].isIntersecting && !document.hidden;
          if (visible) play();
          else pause();
        },
        { threshold: 0 }
      );
      io.observe(canvas);

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          pause();
        } else if (visible) {
          play();
        }
      });

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (reduce.matches) {
        pausedAt = performance.now();
        seek(0);
      } else {
        startedAt = performance.now();
        tick();
      }
      reduce.addEventListener?.('change', (event) => {
        if (event.matches) {
          pause();
          seek(0);
        } else {
          play();
        }
      });
    })
    .catch((err) => {
      console.error('Dot matrix: gagal membaca data animasi (butuh DecompressionStream).', err);
    });
})();

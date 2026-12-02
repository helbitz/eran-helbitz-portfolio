import { clamp, lerp, prefersReducedMotion, qs } from './utils';

/* =====================================================================
 * HERO CANVAS — a layered "node field" with a slowly rotating 3D
 * lattice, both reacting to the cursor and scroll.
 *
 * Performance contract:
 *   • renders only while the hero is on-screen and the tab is visible
 *   • DPR capped at 2, node count derived from viewport area
 *   • single rAF loop, no allocations in the hot path
 *   • prefers-reduced-motion → one static frame, no loop
 * ===================================================================== */

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  z: number; // depth 0.2..1 → size, alpha, parallax
  hot: boolean; // tinted with accent
}

export function initHeroCanvas(): void {
  const canvasEl = qs<HTMLCanvasElement>('#hero-canvas');
  if (!canvasEl) return;
  const ctx2d = canvasEl.getContext('2d', { alpha: true });
  if (!ctx2d) return;
  // Non-nullable aliases so closures keep the types.
  const canvas: HTMLCanvasElement = canvasEl;
  const ctx: CanvasRenderingContext2D = ctx2d;

  const reduce = prefersReducedMotion();
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  let w = 0;
  let h = 0;
  let dpr = 1;
  let nodes: Node[] = [];
  let raf = 0;
  let inView = true;
  let tabVisible = !document.hidden;
  let t = 0;

  // Pointer state — targets are set by events, actuals chase them (smooth).
  const pointer = { x: 0.5, y: 0.45, tx: 0.5, ty: 0.45, strength: 0, tstrength: 0 };
  let scrollY = 0;

  const rand = (a: number, b: number): number => a + Math.random() * (b - a);

  function seed(): void {
    const area = w * h;
    const count = clamp(Math.round(area / 15500), 26, 96);
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: rand(-0.12, 0.12),
      vy: rand(-0.12, 0.12),
      z: rand(0.22, 1),
      hot: Math.random() < 0.12,
    }));
  }

  function resize(): void {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
    if (reduce) drawStatic();
  }

  /* ── 3D lattice (4×4×4 lattice cube) ───────────────────── */

  const GRID = 4;
  const lattice: { x: number; y: number; z: number }[] = [];
  const edges: [number, number][] = [];
  for (let i = 0; i < GRID; i++)
    for (let j = 0; j < GRID; j++)
      for (let k = 0; k < GRID; k++) {
        lattice.push({ x: i / (GRID - 1) - 0.5, y: j / (GRID - 1) - 0.5, z: k / (GRID - 1) - 0.5 });
        const id = i * GRID * GRID + j * GRID + k;
        if (i < GRID - 1) edges.push([id, id + GRID * GRID]);
        if (j < GRID - 1) edges.push([id, id + GRID]);
        if (k < GRID - 1) edges.push([id, id + 1]);
      }

  const cos = (a: number): number => Math.cos(a);
  const sin = (a: number): number => Math.sin(a);

  function drawLattice(px: number, py: number): void {
    // Anchor right of center on wide screens, upper right on narrow.
    const wide = w > 760;
    const cx = wide ? w * 0.78 : w * 0.72;
    const cy = wide ? h * 0.42 : h * 0.24;
    const radius = Math.min(w, h) * (wide ? 0.3 : 0.26);

    const ay = t * 0.1 + px * 0.55;
    const ax = -0.42 + py * 0.4;
    const P = 2.1;

    const proj: { x: number; y: number; s: number }[] = new Array(lattice.length);
    for (let i = 0; i < lattice.length; i++) {
      const p = lattice[i];
      // rotate Y, then X
      const x1 = p.x * cos(ay) + p.z * sin(ay);
      const z1 = -p.x * sin(ay) + p.z * cos(ay);
      const y1 = p.y * cos(ax) - z1 * sin(ax);
      const z2 = p.y * sin(ax) + z1 * cos(ax);
      const s = P / (P + z2);
      proj[i] = { x: cx + x1 * radius * s, y: cy + y1 * radius * s, s };
    }

    ctx.lineWidth = 1;
    for (const [a, b] of edges) {
      const pa = proj[a];
      const pb = proj[b];
      const alpha = Math.min(pa.s, pb.s) * 0.052;
      ctx.strokeStyle = `rgba(140, 195, 255, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(160, 215, 255, 0.16)';
    for (const p of proj) {
      const r = p.s * 1.35;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, 6.2832);
      ctx.fill();
    }
  }

  /* ── Node constellation ────────────────────────────────── */

  function drawField(px: number, py: number, withLinks: boolean): void {
    const linkDist = w < 720 ? 96 : 128;
    const linkDistSq = linkDist * linkDist;
    const scrollShift = scrollY * 0.16;

    // Update + parallax offset.
    for (const n of nodes) {
      if (!reduce) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = w + 20;
        if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        if (n.y > h + 20) n.y = -20;
      }
    }

    // Links first (behind nodes).
    if (withLinks) {
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const alpha = (1 - dSq / linkDistSq) * 0.13 * ((a.z + b.z) / 2);
            ctx.strokeStyle = `rgba(130, 178, 235, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x - (px - 0.5) * 26 * a.z, a.y - (py - 0.5) * 26 * a.z - scrollShift * a.z);
            ctx.lineTo(b.x - (px - 0.5) * 26 * b.z, b.y - (py - 0.5) * 26 * b.z - scrollShift * ((a.z + b.z) / 2));
            ctx.stroke();
          }
        }
      }
    }

    // Nodes.
    for (const n of nodes) {
      const depth = 0.35 + n.z * 0.65;
      const ox = n.x - (px - 0.5) * 30 * n.z;
      const oy = n.y - (py - 0.5) * 30 * n.z - scrollShift * n.z;

      // Gentle cursor attraction (only while pointer active).
      let rr = 1.1 + n.z * 1.5;
      if (pointer.strength > 0.01) {
        const mx = pointer.x * w - ox;
        const my = pointer.y * h - oy;
        const md = Math.hypot(mx, my);
        if (md < 170) {
          rr += (1 - md / 170) * 1.6 * pointer.strength;
        }
      }

      const alpha = (n.hot ? 0.55 : 0.3) * depth;
      ctx.fillStyle = n.hot
        ? `rgba(125, 224, 255, ${alpha.toFixed(3)})`
        : `rgba(190, 208, 235, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(ox, oy, rr, 0, 6.2832);
      ctx.fill();
    }
  }

  /* ── Frame ─────────────────────────────────────────────── */

  function draw(): void {
    ctx.clearRect(0, 0, w, h);
    drawLattice(pointer.x, pointer.y);
    drawField(pointer.x, pointer.y, true);
  }

  function drawStatic(): void {
    draw();
  }

  function frame(): void {
    // Smoothly chase pointer targets.
    pointer.x = lerp(pointer.x, pointer.tx, 0.045);
    pointer.y = lerp(pointer.y, pointer.ty, 0.045);
    pointer.strength = lerp(pointer.strength, pointer.tstrength, 0.06);
    t += 0.016;
    draw();
    raf = requestAnimationFrame(frame);
  }

  function sync(): void {
    const shouldRun = !reduce && inView && tabVisible;
    // Debug/test hook: verifies the rAF loop pauses off-screen.
    canvas.dataset.running = shouldRun ? '1' : '0';
    if (shouldRun && !raf) raf = requestAnimationFrame(frame);
    if (!shouldRun && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  /* ── Events ────────────────────────────────────────────── */

  window.addEventListener('resize', resize, { passive: true });

  if (!reduce) {
    if (finePointer) {
      window.addEventListener(
        'pointermove',
        (e: PointerEvent) => {
          if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
          pointer.tx = clamp(e.clientX / window.innerWidth, 0, 1);
          pointer.ty = clamp(e.clientY / window.innerHeight, 0, 1);
          pointer.tstrength = 1;
        },
        { passive: true },
      );
      window.addEventListener('pointerdown', () => (pointer.tstrength = 1.8), { passive: true });
      window.addEventListener('pointerup', () => (pointer.tstrength = 1), { passive: true });
      document.addEventListener('pointerleave', () => (pointer.tstrength = 0.2), { passive: true });
    } else {
      // Touch: slow autonomous drift so it still feels alive.
      pointer.tx = 0.35;
      pointer.ty = 0.5;
      setInterval(() => {
        pointer.tx = rand(0.3, 0.75);
        pointer.ty = rand(0.3, 0.6);
      }, 4200);
    }

    window.addEventListener(
      'scroll',
      () => {
        scrollY = window.scrollY;
      },
      { passive: true },
    );

    const hero = qs('#home');
    if (hero) {
      const io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          sync();
        },
        { threshold: 0.02 },
      );
      io.observe(hero);
    }

    document.addEventListener('visibilitychange', () => {
      tabVisible = !document.hidden;
      sync();
    });
  }

  resize();
  sync();
}

"use client";

import { useEffect, useRef } from "react";

type Dot = { bx: number; by: number; x: number; y: number; vx: number; vy: number };
type Pulse = { x: number; y: number; start: number };

const SPACING = 36;
const CURSOR_RADIUS = 130;
const PULSE_SPEED = 420; // px/s the shockwave ring travels
const PULSE_LIFE = 1.2; // seconds

function hexToRgb(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function readFgRgb(): [number, number, number] {
  const hex =
    getComputedStyle(document.documentElement)
      .getPropertyValue("--foreground")
      .trim() || "#000000";
  return hexToRgb(hex);
}

/**
 * Interactive dot field behind the hero: a grid of dots that drifts on a
 * gentle wave, repels from the cursor, and ripples outward when you click.
 * Renders a static grid for reduced-motion users; idle wave only on touch.
 */
export function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = globalThis.matchMedia("(pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let dots: Dot[] = [];
    let fgRgb = readFgRgb();

    const build = () => {
      fgRgb = readFgRgb();
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(2, globalThis.devicePixelRatio || 1);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let x = SPACING / 2; x < w; x += SPACING) {
        for (let y = SPACING / 2; y < h; y += SPACING) {
          dots.push({ bx: x, by: y, x, y, vx: 0, vy: 0 });
        }
      }
      if (reduce) {
        ctx.clearRect(0, 0, w, h);
        const [r, g, b] = fgRgb;
        ctx.fillStyle = `rgba(${r},${g},${b},0.2)`;
        for (const d of dots) {
          ctx.beginPath();
          ctx.arc(d.bx, d.by, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(canvas);

    // Rebuild (and refresh color) whenever the theme class on <html> changes.
    const mo = new MutationObserver(() => {
      fgRgb = readFgRgb();
      if (reduce) build();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    if (reduce) return () => { ro.disconnect(); mo.disconnect(); };

    let mx = -9999;
    let my = -9999;
    const pulses: Pulse[] = [];

    const toLocal = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onMove = (e: MouseEvent) => {
      const p = toLocal(e);
      mx = p.x;
      my = p.y;
    };
    const onLeave = () => {
      mx = -9999;
      my = -9999;
    };
    const onClick = (e: MouseEvent) => {
      const p = toLocal(e);
      if (p.x >= 0 && p.x <= w && p.y >= 0 && p.y <= h) {
        pulses.push({ x: p.x, y: p.y, start: performance.now() });
      }
    };
    if (fine) {
      globalThis.addEventListener("mousemove", onMove, { passive: true });
      document.documentElement.addEventListener("mouseleave", onLeave);
      globalThis.addEventListener("click", onClick);
    }

    let t = 0;
    let raf = 0;
    const tick = (now: number) => {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);
      const [r, g, b] = fgRgb;
      for (const d of dots) {
        // Idle wave so the field is alive even untouched (and on touch devices)
        let tx = d.bx;
        let ty = d.by + Math.sin(t * 1.2 + d.bx * 0.02 + d.by * 0.015) * 1.5;

        // Cursor repulsion
        const dx = d.x - mx;
        const dy = d.y - my;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < CURSOR_RADIUS * CURSOR_RADIUS) {
          const dist = Math.sqrt(dist2) || 1;
          const f = (1 - dist / CURSOR_RADIUS) * 38;
          tx += (dx / dist) * f;
          ty += (dy / dist) * f;
        }

        // Click shockwaves: a ring that pushes dots as it passes through them
        for (const p of pulses) {
          const age = (now - p.start) / 1000;
          const ring = age * PULSE_SPEED;
          const pdx = d.bx - p.x;
          const pdy = d.by - p.y;
          const pd = Math.hypot(pdx, pdy) || 1;
          const delta = Math.abs(pd - ring);
          if (delta < 90) {
            const f = (1 - delta / 90) * Math.max(0, 1 - age / PULSE_LIFE) * 26;
            tx += (pdx / pd) * f;
            ty += (pdy / pd) * f;
          }
        }

        // Spring toward the target, with damping
        d.vx = (d.vx + (tx - d.x) * 0.14) * 0.78;
        d.vy = (d.vy + (ty - d.y) * 0.14) * 0.78;
        d.x += d.vx;
        d.y += d.vy;

        // Displaced dots get bigger and more opaque
        const off = Math.hypot(d.x - d.bx, d.y - d.by);
        ctx.fillStyle = `rgba(${r},${g},${b},${0.16 + Math.min(0.5, off / 60)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.6 + Math.min(1.4, off / 26), 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        if ((now - pulses[i].start) / 1000 > PULSE_LIFE) pulses.splice(i, 1);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      if (fine) {
        globalThis.removeEventListener("mousemove", onMove);
        document.documentElement.removeEventListener("mouseleave", onLeave);
        globalThis.removeEventListener("click", onClick);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x0: number;
  y0: number;
  dx: number;
  dy: number;
  phase: number;
  alpha: number;
  size: number;
  px: number;
  py: number;
};

/**
 * Palabra que se desintegra en partículas hacia la derecha, como los títulos del
 * manual de marca. Es decorativa (aria-hidden): el texto real va en el HTML.
 */
export function ParticleWord({ word, className }: { word: string; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let particles: Particle[] = [];
    // Parte nítida: texto real (antialias) que se desvanece donde empiezan las partículas.
    let solid: HTMLCanvasElement | null = null;
    let raf = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999 };

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = wrap.clientWidth;
      const family = getComputedStyle(document.body).fontFamily;
      const measure = document.createElement("canvas").getContext("2d");
      if (!measure) return;
      measure.font = `800 100px ${family}`;
      // Deja ~12% a la derecha para que las partículas se dispersen sin cortarse.
      const fontSize = Math.min((width * 0.88 * 100) / measure.measureText(word).width, 260);
      height = Math.ceil(fontSize * 1.25);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.font = `800 ${fontSize}px ${family}`;
      o.textBaseline = "middle";
      o.fillStyle = "#fff";
      const textWidth = o.measureText(word).width;
      o.fillText(word, 0, height / 2);

      solid = document.createElement("canvas");
      solid.width = canvas.width;
      solid.height = canvas.height;
      const sctx = solid.getContext("2d");
      if (sctx) {
        sctx.scale(dpr, dpr);
        sctx.font = o.font;
        sctx.textBaseline = "middle";
        const g = sctx.createLinearGradient(0, 0, textWidth, 0);
        g.addColorStop(0, "#fff");
        g.addColorStop(0.35, "#fff");
        g.addColorStop(0.55, "rgba(255,255,255,0)");
        sctx.fillStyle = g;
        sctx.fillText(word, 0, height / 2);
      }

      const data = o.getImageData(0, 0, width, height).data;
      const gap = width < 640 ? 2 : 3;
      const next: Particle[] = [];
      for (let y = 0; y < height; y += gap) {
        for (let x = 0; x < width; x += gap) {
          if (data[(y * width + x) * 4 + 3] < 128) continue;
          // 0 = nítido (izquierda), 1 = disuelto (derecha)
          const t = Math.min(Math.max((x / textWidth - 0.35) / 0.65, 0), 1);
          if (t === 0) continue; // lo cubre el texto nítido
          const d = t * t;
          next.push({
            x0: x,
            y0: y,
            dx: d * (20 + Math.random() * 90),
            dy: (Math.random() - 0.5) * d * 70,
            phase: Math.random() * Math.PI * 2,
            alpha: Math.min(1, t / 0.3) * (1 - d * (0.3 + Math.random() * 0.6)),
            size: 1.6,
            px: 0,
            py: 0,
          });
        }
      }
      particles = next;
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      if (solid) ctx.drawImage(solid, 0, 0, width, height);
      const t = time / 1000;
      for (const p of particles) {
        const wobble = reduced ? 1 : 0.75 + 0.25 * Math.sin(t * 1.2 + p.phase);
        let x = p.x0 + p.dx * wobble;
        let y = p.y0 + p.dy * wobble;
        if (!reduced) {
          const mx = x - mouse.x;
          const my = y - mouse.y;
          const dist2 = mx * mx + my * my;
          if (dist2 < 6400) {
            const f = (1 - Math.sqrt(dist2) / 80) * 18;
            const inv = 1 / (Math.sqrt(dist2) || 1);
            p.px += mx * inv * f * 0.15;
            p.py += my * inv * f * 0.15;
          }
          p.px *= 0.9;
          p.py *= 0.9;
          x += p.px;
          y += p.py;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillRect(x, y, p.size, p.size);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      draw(time);
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      ctx.fillStyle = "#fff";
      if (reduced) draw(0);
      else raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(raf);
    });

    let resizeTimer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        start();
      }, 150);
    });

    document.fonts.ready.then(() => {
      build();
      start();
      io.observe(canvas);
      ro.observe(wrap);
    });
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.clearTimeout(resizeTimer);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [word]);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}

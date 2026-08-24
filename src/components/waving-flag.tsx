"use client";

import { useEffect, useRef } from "react";

const RATIO = 3 / 2;
const BLUE = ["#001440", "#002868", "#1a4a9c"] as const;
const RED = "#BF0A30";
const WHITE = "#f6f4ef";

function star(ctx: CanvasRenderingContext2D, cx: number, cy: number, outer: number, inner: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function paintCloth(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) return c;

  const canton = w / 3;

  ctx.fillStyle = WHITE;
  ctx.fillRect(canton, 0, w - canton, h / 2);
  ctx.fillStyle = RED;
  ctx.fillRect(canton, h / 2, w - canton, h / 2);

  const blue = ctx.createLinearGradient(0, 0, canton, 0);
  blue.addColorStop(0, BLUE[0]);
  blue.addColorStop(0.45, BLUE[1]);
  blue.addColorStop(1, BLUE[2]);
  ctx.fillStyle = blue;
  ctx.fillRect(0, 0, canton, h);

  // Silk weave
  ctx.save();
  ctx.globalAlpha = 0.07;
  for (let x = 0; x < w; x += 3) {
    ctx.fillStyle = x % 6 === 0 ? "#ffffff" : "#0a1020";
    ctx.fillRect(x, 0, 1, h);
  }
  ctx.globalAlpha = 0.05;
  for (let y = 0; y < h; y += 4) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, y, w, 1);
  }
  ctx.restore();

  // Soft fold shading baked into the cloth
  const fold = ctx.createLinearGradient(0, 0, w, 0);
  fold.addColorStop(0, "rgba(0,0,0,0.18)");
  fold.addColorStop(0.18, "rgba(255,255,255,0.08)");
  fold.addColorStop(0.34, "rgba(0,0,0,0.12)");
  fold.addColorStop(0.55, "rgba(255,255,255,0.1)");
  fold.addColorStop(0.78, "rgba(0,0,0,0.14)");
  fold.addColorStop(1, "rgba(255,255,255,0.06)");
  ctx.fillStyle = fold;
  ctx.fillRect(0, 0, w, h);

  // Star
  const cx = canton / 2;
  const cy = h / 2;
  const outer = canton * 0.375;
  const inner = outer * 0.382;
  ctx.save();
  ctx.shadowColor = "rgba(0, 8, 30, 0.45)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 3;
  star(ctx, cx, cy, outer, inner);
  ctx.fillStyle = "#fffef6";
  ctx.fill();
  ctx.restore();

  ctx.save();
  star(ctx, cx, cy, outer, inner);
  ctx.clip();
  const shine = ctx.createLinearGradient(cx - outer, cy - outer, cx + outer, cy + outer);
  shine.addColorStop(0, "rgba(255,255,255,0.7)");
  shine.addColorStop(0.45, "rgba(255,255,255,0)");
  shine.addColorStop(1, "rgba(180,190,210,0.25)");
  ctx.fillStyle = shine;
  ctx.fillRect(cx - outer, cy - outer, outer * 2, outer * 2);
  ctx.restore();

  // Stitching
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 3]);
  ctx.strokeRect(6, 6, w - 12, h - 12);
  ctx.beginPath();
  ctx.moveTo(canton, 8);
  ctx.lineTo(canton, h - 8);
  ctx.moveTo(canton + 8, h / 2);
  ctx.lineTo(w - 18, h / 2);
  ctx.stroke();
  ctx.restore();

  // Gold ceremonial fringe on the fly
  const fringe = Math.max(10, w * 0.028);
  for (let y = 0; y < h; y += 5) {
    const g = ctx.createLinearGradient(w - fringe - 2, 0, w, 0);
    g.addColorStop(0, "#8a6a28");
    g.addColorStop(0.45, "#f0e0a0");
    g.addColorStop(1, "#c4a35a");
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(w - fringe - 2, y);
    ctx.quadraticCurveTo(w - fringe / 2, y + 4, w - 1, y + 2);
    ctx.stroke();
  }

  // Hoist hem
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.fillRect(0, 0, 5, h);
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(5, 0, 2, h);

  return c;
}

export function WavingFlag({
  waving = true,
  className,
}: {
  waving?: boolean;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cloth: HTMLCanvasElement | null = null;
    let frame = 0;
    let running = true;
    let t = 0;
    let visible = true;

    const layout = () => {
      const cssW = Math.max(160, wrap.clientWidth);
      const cssH = cssW / RATIO;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      cloth = paintCloth(Math.round(720 * dpr), Math.round(480 * dpr));
    };

    const draw = (amp: number, time: number, glossX: number) => {
      if (!cloth) return;
      const dw = canvas.width;
      const dh = canvas.height;
      ctx.clearRect(0, 0, dw, dh);
      ctx.imageSmoothingEnabled = true;
      const pad = amp * 1.4;
      const strip = 1;
      for (let x = 0; x < dw; x += strip) {
        const p = x / dw;
        const fly = p * p;
        const y =
          Math.sin(p * 4.8 + time) * amp * (0.15 + 0.85 * fly) +
          Math.sin(p * 10.2 + time * 1.55) * amp * 0.28 * fly;
        const srcX = p * cloth.width;
        ctx.drawImage(
          cloth,
          srcX,
          0,
          1.25,
          cloth.height,
          x,
          pad + y,
          strip + 0.75,
          dh - pad * 2,
        );
        const shade = Math.sin(p * 4.8 + time) * fly;
        if (shade > 0.08) {
          ctx.fillStyle = `rgba(255, 248, 220, ${shade * 0.14})`;
          ctx.fillRect(x, pad + y, strip + 0.75, dh - pad * 2);
        } else if (shade < -0.08) {
          ctx.fillStyle = `rgba(8, 18, 48, ${-shade * 0.2})`;
          ctx.fillRect(x, pad + y, strip + 0.75, dh - pad * 2);
        }
      }

      const g = ctx.createLinearGradient(glossX, 0, glossX + dw * 0.42, dh);
      g.addColorStop(0, "rgba(255,255,255,0)");
      g.addColorStop(0.48, "rgba(255,255,255,0.28)");
      g.addColorStop(0.6, "rgba(255,236,180,0.16)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalCompositeOperation = "soft-light";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, dw, dh);
      ctx.globalCompositeOperation = "source-over";
    };

    const maxAmp = () => canvas.height * 0.055;

    const tick = () => {
      if (!running) return;
      if (visible && waving) {
        t += 0.048;
        const amp = maxAmp();
        const glossX = ((t * canvas.width * 0.12) % (canvas.width * 1.7)) - canvas.width * 0.4;
        draw(amp, t, glossX);
      }
      frame = requestAnimationFrame(tick);
    };

    layout();
    draw(maxAmp(), 0, canvas.width * 0.2);

    const ro = new ResizeObserver(layout);
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    io.observe(wrap);

    if (waving) frame = requestAnimationFrame(tick);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, [waving]);

  return (
    <div ref={wrapRef} className={className}>
      <canvas ref={canvasRef} className="block h-auto w-full" role="img" aria-label="Flag of Texas" />
    </div>
  );
}

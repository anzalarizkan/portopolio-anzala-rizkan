"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface ParticleNameProps {
  text: string;
  className?: string;
}

export function ParticleName({ text, className = "" }: ParticleNameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const width = 680;
    const height = 110;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = "100%";
    canvas.style.height = "auto";

    const offscreen = document.createElement("canvas");
    offscreen.width = width;
    offscreen.height = height;
    const octx = offscreen.getContext("2d");
    if (!octx) return;

    octx.clearRect(0, 0, width, height);
    octx.fillStyle = "#ffffff";
    octx.font = "600 68px system-ui, -apple-system, sans-serif";
    octx.textBaseline = "middle";
    octx.fillText(text, 4, height / 2 + 2);

    const imgData = octx.getImageData(0, 0, width, height).data;
    const particles: Particle[] = [];
    const gap = 4;

    for (let y = 0; y < height; y += gap) {
      for (let x = 0; x < width; x += gap) {
        const alpha = imgData[(y * width + x) * 4 + 3];
        if (alpha > 120) {
          particles.push({
            x: x + (Math.random() - 0.5) * 36,
            y: y + (Math.random() - 0.5) * 36,
            tx: x,
            ty: y,
            vx: 0,
            vy: 0,
            size: Math.random() * 1.3 + 0.8,
            alpha: Math.min(1, alpha / 255),
          });
        }
      }
    }

    const pointer = { x: -9999, y: -9999, active: false };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * width;
      pointer.y = ((e.clientY - rect.top) / rect.height) * height;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    let rafId = 0;

    const render = () => {
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const radius = 58;
          if (distSq < radius * radius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (radius - dist) / radius;
            p.vx += (dx / dist) * force * 2.2;
            p.vy += (dy / dist) * force * 2.2;
          }
        }

        p.vx += (p.tx - p.x) * 0.08;
        p.vy += (p.ty - p.y) * 0.08;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = `rgba(251, 191, 36, ${p.alpha * 0.92})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  return (
    <div className={`relative ${className}`}>
      <span className="sr-only">{text}</span>
      <canvas ref={canvasRef} className="block max-w-full" />
    </div>
  );
}

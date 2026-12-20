"use client";

import { useEffect, useRef } from "react";

interface Drop {
  x: number;
  y: number;
  z: number; // 0.35 (jauh) s/d 1.35 (dekat)
  len: number;
  speed: number;
  wind: number;
  alpha: number;
}

export function Rain3D({ active = true }: { active?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(260, Math.floor((width * height) / 6500));
    const drops: Drop[] = Array.from({ length: count }, () => {
      const z = 0.35 + Math.random();
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        len: (10 + Math.random() * 20) * z,
        speed: (10 + Math.random() * 14) * z,
        wind: -1.6 * z,
        alpha: 0.14 + z * 0.35,
      };
    });

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const d of drops) {
        d.x += d.wind;
        d.y += d.speed;

        if (d.y > height) {
          d.y = -d.len;
          d.x = Math.random() * (width + 120);
        }
        if (d.x < -40) {
          d.x = width + 40;
        }

        const grad = ctx.createLinearGradient(d.x, d.y, d.x + d.wind * 2, d.y + d.len);
        grad.addColorStop(0, "rgba(180, 220, 215, 0)");
        grad.addColorStop(0.7, `rgba(210, 235, 230, ${d.alpha * 0.75})`);
        grad.addColorStop(1, `rgba(253, 224, 71, ${d.alpha * 0.35})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(0.7, d.z * 1.45);
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.wind * 2, d.y + d.len);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 opacity-80"
    />
  );
}

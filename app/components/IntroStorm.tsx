"use client";

import { useEffect, useRef } from "react";

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  wind: number;
  alpha: number;
}

export function IntroStorm({
  active,
  onLightning,
}: {
  active: boolean;
  onLightning?: (intensity: number) => void;
}) {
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

    const dropCount = Math.min(240, Math.floor((width * height) / 7000));
    const drops: RainDrop[] = Array.from({ length: dropCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      len: 14 + Math.random() * 24,
      speed: 14 + Math.random() * 14,
      wind: -3.2 - Math.random() * 2.2,
      alpha: 0.16 + Math.random() * 0.36,
    }));

    let nextFlashAt = performance.now() + 320;
    let flashPower = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const drawBolt = (power: number) => {
      if (power <= 0.04) return;
      const startX = width * (0.25 + Math.random() * 0.5);
      let x = startX;
      let y = 0;

      ctx.save();
      ctx.strokeStyle = `rgba(254, 243, 199, ${power * 0.85})`;
      ctx.shadowColor = "rgba(251, 191, 36, 0.85)";
      ctx.shadowBlur = 24;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(x, y);

      while (y < height * 0.72) {
        x += (Math.random() - 0.5) * 58;
        y += 28 + Math.random() * 44;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (now >= nextFlashAt) {
        flashPower = 0.78 + Math.random() * 0.22;
        nextFlashAt = now + 520 + Math.random() * 680;
      } else {
        flashPower *= 0.84;
      }

      onLightning?.(flashPower);

      if (flashPower > 0.03) {
        ctx.fillStyle = `rgba(226, 232, 240, ${flashPower * 0.16})`;
        ctx.fillRect(0, 0, width, height);
        drawBolt(flashPower);
      }

      for (const d of drops) {
        d.x += d.wind;
        d.y += d.speed;

        if (d.y > height) {
          d.y = -d.len;
          d.x = Math.random() * (width + 160);
        }
        if (d.x < -60) {
          d.x = width + 60;
        }

        const grad = ctx.createLinearGradient(d.x, d.y, d.x + d.wind * 2.4, d.y + d.len);
        grad.addColorStop(0, "rgba(203, 213, 225, 0)");
        grad.addColorStop(0.75, `rgba(226, 232, 240, ${d.alpha})`);
        grad.addColorStop(1, `rgba(254, 215, 170, ${d.alpha * 0.45})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.wind * 2.4, d.y + d.len);
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [active, onLightning]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10"
    />
  );
}

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { ThemeMode } from "@/types";

export interface AmbientCanvasProps {
  theme: ThemeMode;
}

export function AmbientCanvas({ theme }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / width - 0.5) * 2;
      pointer.ty = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove, { passive: true });

    const count = Math.min(36, Math.floor((width * height) / 40000));
    const depth = 900;
    const focal = 420;
    const nodes = Array.from({ length: count }, (_, i) => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: (Math.random() - 0.5) * height * 1.4,
      z: Math.random() * depth + 100,
      vz: -(0.2 + Math.random() * 0.35),
      size: 1.1 + Math.random() * 1.5,
      gold: i % 5 === 0,
    }));

    const isLight = theme === "light";
    const blueRgb = isLight ? "46, 92, 154" : "91, 138, 196";
    const goldRgb = isLight ? "161, 120, 28" : "212, 175, 55";

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      const cx = width / 2 + pointer.x * 24;
      const cy = height / 2 + pointer.y * 18;
      const projected: Array<{ px: number; py: number; alpha: number }> = [];

      for (const n of nodes) {
        n.z += n.vz;
        if (n.z <= 60) {
          n.z = depth;
          n.x = (Math.random() - 0.5) * width * 1.4;
          n.y = (Math.random() - 0.5) * height * 1.4;
        }
        const scale = focal / n.z;
        const px = cx + n.x * scale;
        const py = cy + n.y * scale;
        const alpha = Math.max(0, Math.min(0.5, (1 - n.z / depth) * 0.6));
        projected.push({ px, py, alpha });

        ctx.beginPath();
        ctx.arc(px, py, n.size * scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.gold ? goldRgb : blueRgb}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dist = Math.hypot(projected[i].px - projected[j].px, projected[i].py - projected[j].py);
          if (dist < 130) {
            const lineAlpha = (1 - dist / 130) * Math.min(projected[i].alpha, projected[j].alpha) * 0.22;
            ctx.beginPath();
            ctx.moveTo(projected[i].px, projected[i].py);
            ctx.lineTo(projected[j].px, projected[j].py);
            ctx.strokeStyle = `rgba(${blueRgb}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [theme, reducedMotion]);

  if (reducedMotion) return null;

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

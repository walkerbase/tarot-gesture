import type React from 'react';
import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface Star {
  x: number;
  y: number;
  r: number;
  twinkleSpeed: number;
  phase: number;
}

interface MysticCanvasProps {
  cursor: { x: number; y: number; active: boolean; color: string };
  burstTrigger: { id: number; x: number; y: number; color: string } | null;
}

export const MysticCanvas: React.FC<MysticCanvasProps> = ({ cursor, burstTrigger }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const shockwavesRef = useRef<Shockwave[]>([]);
  const cursorRef = useRef(cursor);

  useEffect(() => {
    cursorRef.current = cursor;
  }, [cursor]);

  useEffect(() => {
    if (!burstTrigger) return;
    const cx = burstTrigger.x * window.innerWidth;
    const cy = burstTrigger.y * window.innerHeight;

    // Expanding double shockwaves
    shockwavesRef.current.push(
      { x: cx, y: cy, radius: 10, maxRadius: 240, alpha: 0.85, color: burstTrigger.color },
      { x: cx, y: cy, radius: 4, maxRadius: 150, alpha: 0.7, color: '#fde68a' }
    );

    // Golden & colored stardust burst
    for (let i = 0; i < 56; i++) {
      const angle = (Math.PI * 2 * i) / 56 + Math.random() * 0.25;
      const speed = 1.8 + Math.random() * 6.5;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.5 + Math.random() * 3.8,
        alpha: 1,
        decay: 0.013 + Math.random() * 0.016,
        color: i % 3 === 0 ? '#fde68a' : burstTrigger.color,
      });
    }
  }, [burstTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const stars: Star[] = Array.from({ length: 135 }).map(() => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.7,
      twinkleSpeed: 0.01 + Math.random() * 0.025,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cur = cursorRef.current;
      const curPx = cur.x * w;
      const curPy = cur.y * h;

      // Twinkling starfield + constellation lines near active cursor
      for (const s of stars) {
        s.phase += s.twinkleSpeed;
        const sx = s.x * w;
        const sy = s.y * h;
        const a = 0.22 + 0.58 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(253, 230, 138, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (cur.active) {
          const dist = Math.hypot(sx - curPx, sy - curPy);
          if (dist < 145) {
            ctx.strokeStyle = cur.color || '#fbbf24';
            ctx.globalAlpha = (1 - dist / 145) * 0.35;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(curPx, curPy);
            ctx.lineTo(sx, sy);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      // Spawn cursor trail particles
      if (cur.active) {
        for (let i = 0; i < 3; i++) {
          particlesRef.current.push({
            x: curPx + (Math.random() - 0.5) * 14,
            y: curPy + (Math.random() - 0.5) * 14,
            vx: (Math.random() - 0.5) * 1.4,
            vy: -0.5 - Math.random() * 1.2,
            size: 1.4 + Math.random() * 2.8,
            alpha: 0.9,
            decay: 0.024 + Math.random() * 0.02,
            color: i === 0 ? '#fde68a' : cur.color || '#fbbf24',
          });
        }
      }

      // Draw expanding shockwaves
      const waves = shockwavesRef.current;
      for (let i = waves.length - 1; i >= 0; i--) {
        const sw = waves[i];
        sw.radius += (sw.maxRadius - sw.radius) * 0.09 + 1.5;
        sw.alpha -= 0.022;
        if (sw.alpha <= 0 || sw.radius >= sw.maxRadius) {
          waves.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = sw.alpha;
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 14;
        ctx.shadowColor = sw.color;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Update & draw particles
      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.982;
        p.vy *= 0.982;
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          list.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-10" />;
};

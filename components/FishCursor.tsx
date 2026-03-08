"use client";

import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  age: number; // 0 = fresh, 1 = fully faded
}

interface Plane {
  x: number;
  y: number;
  angle: number;
  targetAngle: number;
}

function drawPlane(ctx: CanvasRenderingContext2D, plane: Plane) {
  const { x, y, angle } = plane;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle + Math.PI / 2); // nose points in travel direction

  const s = 14; // scale

  // --- Engine glow ---
  const glow = ctx.createRadialGradient(0, s * 0.4, 0, 0, s * 0.4, s * 1.1);
  glow.addColorStop(0, "rgba(147,210,255,0.22)");
  glow.addColorStop(1, "rgba(147,210,255,0)");
  ctx.beginPath();
  ctx.arc(0, s * 0.4, s * 1.1, 0, Math.PI * 2);
  ctx.fillStyle = glow;
  ctx.fill();

  // --- Fuselage ---
  ctx.beginPath();
  ctx.moveTo(0, -s * 1.1);           // nose
  ctx.bezierCurveTo( s * 0.22, -s * 0.5,  s * 0.22,  s * 0.6,  s * 0.12,  s * 1.0);
  ctx.lineTo(-s * 0.12, s * 1.0);
  ctx.bezierCurveTo(-s * 0.22,  s * 0.6, -s * 0.22, -s * 0.5,  0, -s * 1.1);
  ctx.closePath();
  const fuselageGrd = ctx.createLinearGradient(-s * 0.22, 0, s * 0.22, 0);
  fuselageGrd.addColorStop(0,   "#cbd5e1");
  fuselageGrd.addColorStop(0.4, "#f1f5f9");
  fuselageGrd.addColorStop(1,   "#94a3b8");
  ctx.fillStyle = fuselageGrd;
  ctx.shadowColor = "rgba(186,230,253,0.6)";
  ctx.shadowBlur = 6;
  ctx.fill();

  // --- Main wings ---
  ctx.beginPath();
  ctx.moveTo(-s * 0.1, s * 0.05);
  ctx.lineTo(-s * 1.15, s * 0.55);
  ctx.lineTo(-s * 1.0,  s * 0.72);
  ctx.lineTo(-s * 0.12, s * 0.38);
  ctx.closePath();
  ctx.moveTo( s * 0.1, s * 0.05);
  ctx.lineTo( s * 1.15, s * 0.55);
  ctx.lineTo( s * 1.0,  s * 0.72);
  ctx.lineTo( s * 0.12, s * 0.38);
  ctx.closePath();
  const wingGrd = ctx.createLinearGradient(0, s * 0.05, 0, s * 0.72);
  wingGrd.addColorStop(0, "#e2e8f0");
  wingGrd.addColorStop(1, "#94a3b8");
  ctx.fillStyle = wingGrd;
  ctx.shadowBlur = 3;
  ctx.fill();

  // --- Tail fins ---
  ctx.beginPath();
  ctx.moveTo(-s * 0.05, s * 0.72);
  ctx.lineTo(-s * 0.52, s * 1.05);
  ctx.lineTo(-s * 0.45, s * 1.15);
  ctx.lineTo(-s * 0.12, s * 0.92);
  ctx.closePath();
  ctx.moveTo( s * 0.05, s * 0.72);
  ctx.lineTo( s * 0.52, s * 1.05);
  ctx.lineTo( s * 0.45, s * 1.15);
  ctx.lineTo( s * 0.12, s * 0.92);
  ctx.closePath();
  ctx.fillStyle = "#cbd5e1";
  ctx.shadowBlur = 0;
  ctx.fill();

  // --- Vertical stabiliser ---
  ctx.beginPath();
  ctx.moveTo(0, s * 0.6);
  ctx.lineTo(0, s * 0.95);
  ctx.lineTo(s * 0.06, s * 1.0);
  ctx.lineTo(s * 0.06, s * 0.62);
  ctx.closePath();
  ctx.fillStyle = "#e2e8f0";
  ctx.fill();

  // --- Window row ---
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.ellipse(0, -s * 0.55 + i * s * 0.28, s * 0.065, s * 0.09, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(186,230,253,0.85)";
    ctx.fill();
  }

  // --- Wing tip lights ---
  ctx.beginPath();
  ctx.arc(-s * 1.1, s * 0.58, s * 0.07, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(248,113,113,0.9)"; // red port light
  ctx.fill();
  ctx.beginPath();
  ctx.arc( s * 1.1, s * 0.58, s * 0.07, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(134,239,172,0.9)"; // green starboard light
  ctx.fill();

  ctx.restore();
}

function drawTrail(ctx: CanvasRenderingContext2D, trail: TrailPoint[]) {
  if (trail.length < 2) return;

  for (let i = 1; i < trail.length; i++) {
    const prev = trail[i - 1];
    const curr = trail[i];
    const progress = 1 - curr.age; // 1=fresh, 0=gone
    const width = progress * 2.2;

    if (width < 0.05) continue;

    // Dual contrail lines (offset perpendicular to direction)
    const dx = curr.x - prev.x;
    const dy = curr.y - prev.y;
    const len = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = (-dy / len) * 3.5; // perpendicular offset
    const ny = ( dx / len) * 3.5;

    const alpha = progress * 0.35;

    // Left contrail
    ctx.beginPath();
    ctx.moveTo(prev.x - nx, prev.y - ny);
    ctx.lineTo(curr.x - nx, curr.y - ny);
    ctx.strokeStyle = `rgba(219,234,254,${alpha})`;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.stroke();

    // Right contrail
    ctx.beginPath();
    ctx.moveTo(prev.x + nx, prev.y + ny);
    ctx.lineTo(curr.x + nx, curr.y + ny);
    ctx.strokeStyle = `rgba(219,234,254,${alpha})`;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

export default function FishCursor() {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const cursorRef   = useRef({ x: -200, y: -200 });
  const planeRef    = useRef<Plane>({ x: -200, y: -200, angle: 0, targetAngle: 0 });
  const trailRef    = useRef<TrailPoint[]>([]);
  const rafRef      = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMouseMove = (e: MouseEvent) => {
      cursorRef.current = { x: e.clientX, y: e.clientY };
    };
    const onTouchMove = (e: TouchEvent) => {
      cursorRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    const TRAIL_MAX   = 80;
    const TRAIL_DECAY = 0.018;
    const LAG         = 0.072;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cursor = cursorRef.current;
      const plane  = planeRef.current;

      const dx   = cursor.x - plane.x;
      const dy   = cursor.y - plane.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 1) {
        plane.x += dx * LAG;
        plane.y += dy * LAG;

        // Smooth angle interpolation
        const targetAngle = Math.atan2(dy, dx);
        let diff = targetAngle - plane.angle;
        // Wrap to [-π, π]
        while (diff >  Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        plane.angle += diff * 0.12;
      }

      // Add trail point
      trailRef.current.push({ x: plane.x, y: plane.y, age: 0 });
      if (trailRef.current.length > TRAIL_MAX) {
        trailRef.current.shift();
      }

      // Age trail
      trailRef.current.forEach((p) => { p.age = Math.min(1, p.age + TRAIL_DECAY); });

      // Draw
      drawTrail(ctx, trailRef.current);
      drawPlane(ctx, plane);

      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none"
    />
  );
}

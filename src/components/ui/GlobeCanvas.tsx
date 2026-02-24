"use client";

import { useEffect, useRef } from "react";

interface Arc {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  color: string;
  progress: number;
  speed: number;
}

function latLngToXY(
  lat: number,
  lng: number,
  radius: number,
  cx: number,
  cy: number,
  rotation: number
): { x: number; y: number; visible: boolean } {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + rotation) * Math.PI) / 180;
  const x = cx + radius * Math.sin(phi) * Math.cos(theta);
  const y = cy - radius * Math.cos(phi);
  const visible = Math.sin(phi) * Math.cos(theta) > -0.2;
  return { x, y, visible };
}

const ROUTES: Arc[] = [
  { startLat: 51.5, startLng: -0.1,   endLat: 40.7, endLng: -74.0, color: "#A855F7", progress: 0, speed: 0.003 },
  { startLat: 35.7, startLng: 139.7,  endLat: 22.3, endLng: 114.2, color: "#22D3EE", progress: 0.3, speed: 0.004 },
  { startLat: 1.3,  startLng: 103.8,  endLat: 48.9, endLng: 2.3,   color: "#C084FC", progress: 0.6, speed: 0.002 },
  { startLat: 25.2, startLng: 55.3,   endLat: 19.1, endLng: 72.9,  color: "#06B6D4", progress: 0.1, speed: 0.005 },
  { startLat: -33.9,startLng: 151.2,  endLat: 35.7, endLng: 139.7, color: "#8B5CF6", progress: 0.8, speed: 0.003 },
  { startLat: 40.7, startLng: -74.0,  endLat: -23.5,endLng: -46.6, color: "#7C3AED", progress: 0.45, speed: 0.004 },
];

export default function GlobeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef  = useRef<number>(0);
  const rotRef    = useRef(0);
  const arcsRef   = useRef<Arc[]>(ROUTES.map((a) => ({ ...a })));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const size = Math.min(canvas.parentElement?.offsetWidth ?? 600, 600);
      canvas.width  = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width  = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const DOTS: { lat: number; lng: number }[] = [];
    for (let lat = -80; lat <= 80; lat += 12) {
      const count = Math.max(1, Math.round(16 * Math.cos((lat * Math.PI) / 180)));
      for (let i = 0; i < count; i++) {
        DOTS.push({ lat, lng: (i / count) * 360 - 180 });
      }
    }

    const draw = () => {
      const size = parseInt(canvas.style.width);
      const cx = size / 2;
      const cy = size / 2;
      const r  = size * 0.4;

      ctx.clearRect(0, 0, size, size);
      rotRef.current += 0.12;

      // Outer glow
      const gradient = ctx.createRadialGradient(cx, cy, r * 0.5, cx, cy, r * 1.3);
      gradient.addColorStop(0,   "rgba(139,92,246,0.08)");
      gradient.addColorStop(0.7, "rgba(139,92,246,0.04)");
      gradient.addColorStop(1,   "transparent");
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.3, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Sphere base
      const sphere = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      sphere.addColorStop(0,   "rgba(100,60,200,0.15)");
      sphere.addColorStop(0.5, "rgba(60,20,120,0.08)");
      sphere.addColorStop(1,   "rgba(20,5,40,0.04)");
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = sphere;
      ctx.fill();
      ctx.strokeStyle = "rgba(139,92,246,0.2)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Latitude rings
      for (let lat = -60; lat <= 60; lat += 30) {
        const yr = cy - r * Math.sin((lat * Math.PI) / 180);
        const xr = r * Math.cos((lat * Math.PI) / 180);
        ctx.beginPath();
        ctx.ellipse(cx, yr, xr, xr * 0.15, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(139,92,246,0.12)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }

      // Longitude rings
      for (let lng = 0; lng < 180; lng += 60) {
        const angle = ((lng + rotRef.current) * Math.PI) / 180;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.scale(Math.abs(Math.cos(angle)), 1);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(139,92,246,0.08)";
        ctx.lineWidth = 0.5;
        ctx.stroke();
        ctx.restore();
      }

      // Dots
      DOTS.forEach(({ lat, lng }) => {
        const { x, y, visible } = latLngToXY(lat, lng, r, cx, cy, rotRef.current);
        if (!visible) return;
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(196,132,252,0.5)";
        ctx.fill();
      });

      // Arcs
      arcsRef.current.forEach((arc) => {
        arc.progress += arc.speed;
        if (arc.progress > 1) arc.progress = 0;

        const start = latLngToXY(arc.startLat, arc.startLng, r, cx, cy, rotRef.current);
        const end   = latLngToXY(arc.endLat,   arc.endLng,   r, cx, cy, rotRef.current);
        if (!start.visible || !end.visible) return;

        const mx = (start.x + end.x) / 2;
        const my = (start.y + end.y) / 2 - Math.hypot(end.x - start.x, end.y - start.y) * 0.35;

        const t = arc.progress;
        const steps = 40;
        ctx.beginPath();
        for (let i = 0; i <= steps * t; i++) {
          const u = i / steps;
          const bx = (1 - u) * (1 - u) * start.x + 2 * (1 - u) * u * mx + u * u * end.x;
          const by = (1 - u) * (1 - u) * start.y + 2 * (1 - u) * u * my + u * u * end.y;
          if (i === 0) ctx.moveTo(bx, by);
          else ctx.lineTo(bx, by);
        }
        ctx.strokeStyle = arc.color;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.7;
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Pulse dot at end
        if (t > 0.1) {
          const u = t;
          const px = (1 - u) * (1 - u) * start.x + 2 * (1 - u) * u * mx + u * u * end.x;
          const py = (1 - u) * (1 - u) * start.y + 2 * (1 - u) * u * my + u * u * end.y;
          ctx.beginPath();
          ctx.arc(px, py, 3, 0, Math.PI * 2);
          ctx.fillStyle = arc.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = arc.color;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Shimmer highlight
      const shine = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, 0, cx - r * 0.35, cy - r * 0.35, r * 0.5);
      shine.addColorStop(0, "rgba(255,255,255,0.07)");
      shine.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = shine;
      ctx.fill();

      frameRef.current = requestAnimationFrame(draw);
    };

    frameRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="block"
      style={{ imageRendering: "pixelated" }}
    />
  );
}

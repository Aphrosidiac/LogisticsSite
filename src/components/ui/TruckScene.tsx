"use client";

import { useEffect, useRef } from "react";

export default function TruckScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef  = useRef<number>(0);
  const timeRef   = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr  = window.devicePixelRatio || 1;
      const w    = canvas.parentElement?.offsetWidth  ?? 600;
      const h    = canvas.parentElement?.offsetHeight ?? 480;
      canvas.width  = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width  = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    // Road markings state
    const markings: { z: number }[] = Array.from({ length: 12 }, (_, i) => ({ z: i / 12 }));

    // Stars
    const stars = Array.from({ length: 80 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.55,
      r: Math.random() * 1.2 + 0.3,
      twinkle: Math.random() * Math.PI * 2,
    }));

    const drawTruck = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      scale: number,
      t: number
    ) => {
      c.save();
      c.translate(x, y);
      c.scale(scale, scale);

      const W = 260; // cab + trailer total width
      const cabW = 72;
      const trailerW = W - cabW - 6;
      const h = 68;
      const cabH = h;
      const trailerH = h - 10;
      const groundY = 0;

      // ── Trailer ──────────────────────────────────────────────
      const tX = -(trailerW + 8);
      const tY = groundY - trailerH;

      // trailer body gradient
      const tGrad = c.createLinearGradient(tX, tY, tX, tY + trailerH);
      tGrad.addColorStop(0, "#2D1F5E");
      tGrad.addColorStop(0.5, "#1E1040");
      tGrad.addColorStop(1, "#150B30");
      c.fillStyle = tGrad;
      c.beginPath();
      c.roundRect(tX, tY, trailerW, trailerH, [4, 4, 0, 0]);
      c.fill();

      // trailer top highlight
      c.fillStyle = "rgba(139,92,246,0.25)";
      c.fillRect(tX + 4, tY + 2, trailerW - 8, 5);

      // trailer side stripe
      const stripeGrad = c.createLinearGradient(tX, 0, tX + trailerW, 0);
      stripeGrad.addColorStop(0, "rgba(139,92,246,0)");
      stripeGrad.addColorStop(0.2, "rgba(139,92,246,0.6)");
      stripeGrad.addColorStop(0.8, "rgba(34,211,238,0.6)");
      stripeGrad.addColorStop(1, "rgba(34,211,238,0)");
      c.fillStyle = stripeGrad;
      c.fillRect(tX, tY + trailerH * 0.45, trailerW, 3);

      // SHUDA text on trailer
      c.fillStyle = "rgba(240,234,255,0.7)";
      c.font = "bold 14px 'Arial'";
      c.letterSpacing = "4px";
      c.fillText("SHUDA LOGISTICS", tX + 18, tY + trailerH * 0.32);
      c.letterSpacing = "0px";

      // trailer panel lines
      c.strokeStyle = "rgba(139,92,246,0.15)";
      c.lineWidth = 0.8;
      for (let i = 1; i < 4; i++) {
        const lx = tX + (trailerW / 4) * i;
        c.beginPath();
        c.moveTo(lx, tY + 8);
        c.lineTo(lx, tY + trailerH - 2);
        c.stroke();
      }

      // trailer rear lights
      c.fillStyle = "#FF2D2D";
      c.shadowColor = "#FF2D2D";
      c.shadowBlur = 8;
      c.fillRect(tX + 3, tY + 8, 6, 14);
      c.shadowBlur = 0;

      // ── Cab ─────────────────────────────────────────────────
      const cX = -cabW;
      const cY = groundY - cabH;

      const cabGrad = c.createLinearGradient(cX, cY, cX, cY + cabH);
      cabGrad.addColorStop(0, "#3B2870");
      cabGrad.addColorStop(0.6, "#251650");
      cabGrad.addColorStop(1, "#160B35");
      c.fillStyle = cabGrad;
      c.beginPath();
      c.roundRect(cX, cY, cabW, cabH, [8, 2, 0, 0]);
      c.fill();

      // cab roof spoiler
      c.fillStyle = "#2A1A5A";
      c.beginPath();
      c.roundRect(cX + 4, cY - 14, cabW - 8, 16, [6, 6, 0, 0]);
      c.fill();
      // spoiler light bar
      const barGrad = c.createLinearGradient(cX + 4, 0, cX + cabW - 4, 0);
      barGrad.addColorStop(0, "rgba(139,92,246,0)");
      barGrad.addColorStop(0.5, "rgba(139,92,246,0.9)");
      barGrad.addColorStop(1, "rgba(139,92,246,0)");
      c.fillStyle = barGrad;
      c.shadowColor = "#8B5CF6";
      c.shadowBlur = 12;
      c.fillRect(cX + 4, cY - 10, cabW - 8, 3);
      c.shadowBlur = 0;

      // windscreen
      c.fillStyle = "rgba(100,200,255,0.12)";
      c.strokeStyle = "rgba(139,92,246,0.4)";
      c.lineWidth = 1;
      c.beginPath();
      c.roundRect(cX + 8, cY + 6, cabW - 14, 26, 3);
      c.fill();
      c.stroke();
      // windscreen glare
      c.fillStyle = "rgba(255,255,255,0.06)";
      c.beginPath();
      c.moveTo(cX + 12, cY + 8);
      c.lineTo(cX + 22, cY + 8);
      c.lineTo(cX + 16, cY + 22);
      c.closePath();
      c.fill();

      // cab door line
      c.strokeStyle = "rgba(139,92,246,0.2)";
      c.lineWidth = 0.8;
      c.beginPath();
      c.moveTo(cX + cabW * 0.5, cY + 34);
      c.lineTo(cX + cabW * 0.5, groundY - 2);
      c.stroke();

      // side mirror
      c.fillStyle = "#1A0D3A";
      c.fillRect(cX - 8, cY + 12, 8, 10);

      // front bumper
      const bumpGrad = c.createLinearGradient(cX, groundY - 12, cX + cabW, groundY - 12);
      bumpGrad.addColorStop(0, "#1A0D3A");
      bumpGrad.addColorStop(0.5, "#2D1A5C");
      bumpGrad.addColorStop(1, "#1A0D3A");
      c.fillStyle = bumpGrad;
      c.fillRect(cX, groundY - 12, cabW, 12);

      // headlights
      const headlightY = groundY - 10;
      [-1, 1].forEach((side) => {
        const hlx = side === 1 ? cX + 6 : cX + cabW - 16;
        // headlight housing
        c.fillStyle = "#0A0520";
        c.fillRect(hlx, headlightY, 10, 8);
        // headlight glow
        c.fillStyle = side === 1 ? "#FFF5CC" : "#CCE8FF";
        c.shadowColor = side === 1 ? "#FFE066" : "#88CCFF";
        c.shadowBlur = 16;
        c.fillRect(hlx + 1, headlightY + 1, 8, 6);
        c.shadowBlur = 0;
      });

      // ── Wheels ──────────────────────────────────────────────
      const wheelY = groundY + 10;
      const wheels = [
        { x: cX + 14,        r: 16 },
        { x: tX + 30,        r: 16 },
        { x: tX + trailerW - 30, r: 16 },
      ];

      wheels.forEach(({ x, r }) => {
        // tyre shadow
        c.fillStyle = "rgba(0,0,0,0.3)";
        c.beginPath();
        c.ellipse(x, wheelY + r + 2, r * 0.9, r * 0.3, 0, 0, Math.PI * 2);
        c.fill();

        // tyre
        c.fillStyle = "#0D0820";
        c.strokeStyle = "#1E1040";
        c.lineWidth = 2;
        c.beginPath();
        c.arc(x, wheelY, r, 0, Math.PI * 2);
        c.fill();
        c.stroke();

        // tyre tread marks (rotate with time)
        c.save();
        c.translate(x, wheelY);
        c.rotate(t * 3.5);
        c.strokeStyle = "rgba(139,92,246,0.25)";
        c.lineWidth = 1.5;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          c.beginPath();
          c.moveTo(Math.cos(a) * (r - 5), Math.sin(a) * (r - 5));
          c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          c.stroke();
        }
        c.restore();

        // rim
        const rimGrad = c.createRadialGradient(x, wheelY, 0, x, wheelY, r - 4);
        rimGrad.addColorStop(0, "#3D2880");
        rimGrad.addColorStop(0.6, "#1E1040");
        rimGrad.addColorStop(1, "#0D0820");
        c.fillStyle = rimGrad;
        c.beginPath();
        c.arc(x, wheelY, r - 4, 0, Math.PI * 2);
        c.fill();

        // hub
        c.fillStyle = "#8B5CF6";
        c.shadowColor = "#8B5CF6";
        c.shadowBlur = 6;
        c.beginPath();
        c.arc(x, wheelY, 4, 0, Math.PI * 2);
        c.fill();
        c.shadowBlur = 0;
      });

      // ── Exhaust smoke ────────────────────────────────────────
      c.save();
      for (let i = 0; i < 5; i++) {
        const age   = ((t * 0.8 + i * 0.2) % 1);
        const sx    = cX - 2 + Math.sin(age * 8 + i) * 6;
        const sy    = cY - 14 - age * 40;
        const alpha = (1 - age) * 0.25;
        const radius = 4 + age * 10;
        c.fillStyle = `rgba(139,92,246,${alpha})`;
        c.beginPath();
        c.arc(sx, sy, radius, 0, Math.PI * 2);
        c.fill();
      }
      c.restore();

      c.restore();
    };

    const draw = (timestamp: number) => {
      const w = parseInt(canvas.style.width);
      const h = parseInt(canvas.style.height);
      const t = timestamp / 1000;
      timeRef.current = t;

      ctx.clearRect(0, 0, w, h);

      // ── Sky ────────────────────────────────────────────────
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
      sky.addColorStop(0, "#030110");
      sky.addColorStop(0.5, "#0A0520");
      sky.addColorStop(1, "#120830");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Stars
      stars.forEach((s) => {
        const twinkle = 0.5 + 0.5 * Math.sin(t * 1.5 + s.twinkle);
        ctx.fillStyle = `rgba(240,234,255,${twinkle * 0.7})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Distant city glow on horizon
      const cityGlow = ctx.createRadialGradient(w * 0.65, h * 0.58, 0, w * 0.65, h * 0.58, w * 0.35);
      cityGlow.addColorStop(0, "rgba(139,92,246,0.12)");
      cityGlow.addColorStop(0.5, "rgba(100,60,180,0.05)");
      cityGlow.addColorStop(1, "transparent");
      ctx.fillStyle = cityGlow;
      ctx.fillRect(0, 0, w, h);

      // ── Ground / Road ──────────────────────────────────────
      const horizon = h * 0.58;
      const roadLeft  = w * 0.15;
      const roadRight = w * 0.85;

      // Ground
      const ground = ctx.createLinearGradient(0, horizon, 0, h);
      ground.addColorStop(0, "#0A0520");
      ground.addColorStop(1, "#060318");
      ctx.fillStyle = ground;
      ctx.beginPath();
      ctx.moveTo(0, horizon);
      ctx.lineTo(w, horizon);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.fill();

      // Road surface
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(roadLeft, horizon);
      ctx.lineTo(roadRight, horizon);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();

      const road = ctx.createLinearGradient(0, horizon, 0, h);
      road.addColorStop(0, "#0E0828");
      road.addColorStop(0.4, "#130C30");
      road.addColorStop(1, "#0A0620");
      ctx.fillStyle = road;
      ctx.fill();

      // Road edge lines
      ctx.strokeStyle = "rgba(139,92,246,0.35)";
      ctx.lineWidth = 2;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(roadLeft, horizon);
      ctx.lineTo(0, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(roadRight, horizon);
      ctx.lineTo(w, h);
      ctx.stroke();

      // Road center dashes — perspective
      markings.forEach((m) => {
        m.z += 0.008;
        if (m.z > 1) m.z -= 1;

        const prog  = m.z;
        const roadW = (roadRight - roadLeft) + (w - (roadRight - roadLeft)) * prog;
        const lx    = w * 0.5 - roadW * 0.5;
        const rx    = w * 0.5 + roadW * 0.5;
        const cy    = horizon + (h - horizon) * prog;
        const mx    = lx + (rx - lx) * 0.5;

        const dLen   = 14 * prog;
        const alpha  = prog * 0.5;

        ctx.strokeStyle = `rgba(139,92,246,${alpha})`;
        ctx.lineWidth = 1.5 * prog;
        ctx.setLineDash([dLen, dLen * 1.5]);
        ctx.beginPath();
        ctx.moveTo(mx, cy - dLen);
        ctx.lineTo(mx, cy + dLen);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Road reflections / wet shine
      const shine = ctx.createLinearGradient(w * 0.3, horizon, w * 0.7, h);
      shine.addColorStop(0, "rgba(139,92,246,0.08)");
      shine.addColorStop(0.4, "rgba(34,211,238,0.04)");
      shine.addColorStop(1, "transparent");
      ctx.fillStyle = shine;
      ctx.beginPath();
      ctx.moveTo(w * 0.4, horizon);
      ctx.lineTo(w * 0.6, horizon);
      ctx.lineTo(w * 0.7, h);
      ctx.lineTo(w * 0.3, h);
      ctx.closePath();
      ctx.fill();

      ctx.restore();

      // ── Horizon line ────────────────────────────────────────
      const hl = ctx.createLinearGradient(0, 0, w, 0);
      hl.addColorStop(0,   "transparent");
      hl.addColorStop(0.3, "rgba(139,92,246,0.4)");
      hl.addColorStop(0.7, "rgba(34,211,238,0.3)");
      hl.addColorStop(1,   "transparent");
      ctx.fillStyle = hl;
      ctx.fillRect(0, horizon - 1, w, 2);

      // ── Headlight beams on road ─────────────────────────────
      const truckX = w * 0.62;
      const truckY = h * 0.73;

      const beam = (offsetX: number, color: string) => {
        const bx = truckX + offsetX;
        const g  = ctx.createRadialGradient(bx, truckY, 0, bx + 80, horizon + 20, 180);
        g.addColorStop(0, color.replace("1)", "0.12)"));
        g.addColorStop(0.4, color.replace("1)", "0.05)"));
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(bx, truckY);
        ctx.lineTo(bx + 240, horizon);
        ctx.lineTo(bx + 280, h * 0.85);
        ctx.lineTo(bx - 20, h * 0.85);
        ctx.closePath();
        ctx.fill();
      };
      beam(-30, "rgba(255,230,100,1)");
      beam(10,  "rgba(180,220,255,1)");

      // ── Truck ───────────────────────────────────────────────
      const scale = (h / 500) * 0.82;
      drawTruck(ctx, truckX, truckY, scale, t);

      // ── Motion blur lines ───────────────────────────────────
      for (let i = 0; i < 8; i++) {
        const ly     = h * (0.62 + i * 0.045);
        const speed  = 1 - (ly - h * 0.6) / (h * 0.4);
        const length = 30 + speed * 120;
        const alpha  = speed * 0.25;
        const grad   = ctx.createLinearGradient(0, 0, w * 0.35, 0);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, `rgba(139,92,246,${alpha})`);
        grad.addColorStop(1, "transparent");
        ctx.strokeStyle = grad;
        ctx.lineWidth = speed * 1.5;
        ctx.setLineDash([length, length * 2]);
        ctx.lineDashOffset = -(t * 200 * speed);
        ctx.beginPath();
        ctx.moveTo(0, ly);
        ctx.lineTo(w * 0.38, ly);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineDashOffset = 0;
      }

      frameRef.current = requestAnimationFrame(draw);
    };

    frameRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="block w-full h-full" />;
}

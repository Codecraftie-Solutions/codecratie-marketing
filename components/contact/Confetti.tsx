"use client";

import { useEffect, useRef } from "react";

const COLOURS = ["#d6f59b", "#b4e25e", "#0e3b45", "#0e1f24", "#f6f6f3", "#ffd27a"];

type Bit = { x: number; y: number; vx: number; vy: number; r: number; vr: number; w: number; h: number; c: string; star: boolean };

/**
 * One burst of lime and petrol confetti from the element it sits in, drawn on
 * a canvas over the page for about three seconds and then removed. Nothing
 * happens when motion is reduced.
 */
export function Confetti() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    const from = ref.current?.parentElement?.getBoundingClientRect();
    if (!from) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100vw", height: "100vh", pointerEvents: "none", zIndex: "90" });
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }
    ctx.scale(dpr, dpr);

    const ox = from.left + from.width / 2;
    const oy = from.top + Math.min(from.height / 2, 80);
    const bits: Bit[] = Array.from({ length: 150 }, (_, i) => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.3;
      const speed = 7 + Math.random() * 11;
      return {
        x: ox + (Math.random() - 0.5) * from.width * 0.4,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        r: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.35,
        w: 7 + Math.random() * 8,
        h: 4 + Math.random() * 6,
        c: COLOURS[i % COLOURS.length]!,
        star: i % 9 === 0,
      };
    });

    const start = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      const t = now - start;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalAlpha = t > 2200 ? Math.max(0, 1 - (t - 2200) / 800) : 1;
      for (const b of bits) {
        b.vy += 0.32;
        b.vx *= 0.985;
        b.vy *= 0.985;
        b.x += b.vx;
        b.y += b.vy;
        b.r += b.vr;
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.r);
        ctx.fillStyle = b.c;
        ctx.strokeStyle = "#0e1f24";
        ctx.lineWidth = 1;
        if (b.star) {
          ctx.beginPath();
          for (let k = 0; k < 8; k++) {
            const rad = k % 2 ? 3 : 9;
            const a = (k * Math.PI) / 4;
            ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          // Squash the width with the spin so each piece flutters.
          ctx.scale(Math.cos(b.r * 2), 1);
          ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        }
        ctx.restore();
      }
      if (t < 3000) frame = requestAnimationFrame(draw);
      else canvas.remove();
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      canvas.remove();
    };
  }, []);

  return <span ref={ref} hidden />;
}

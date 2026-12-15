"use client";

import { useEffect, useRef } from "react";
import { nextCircuitPoint, type CircuitPoint } from "@/src/lib/energy-path";

type Signal = {
  position: CircuitPoint;
  target: CircuitPoint;
  horizontal: boolean;
  history: (CircuitPoint & { time: number })[];
  speed: number;
};

export function EnergyCircuits({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const resumeRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    pausedRef.current = paused;
    resumeRef.current?.();
  }, [paused]);
  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0,
      height = 0,
      frame = 0,
      last = 0,
      elapsed = 0;
    let signals: Signal[] = [];
    const resize = () => {
      width = parent.clientWidth;
      height = parent.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      signals = Array.from({ length: 8 }, (_, index) => {
        const position = {
          x: width * ((index + 0.5) / 8),
          y: height * (0.2 + Math.random() * 0.6),
        };
        const horizontal = index % 2 === 0;
        return {
          position,
          horizontal,
          target: nextCircuitPoint(position, horizontal, width, height),
          history: [],
          speed: 95 + (index % 4) * 16,
        };
      });
    };
    const draw = (now: number) => {
      if (now - last < 1000 / 30) {
        frame = requestAnimationFrame(draw);
        return;
      }
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += delta;
      ctx.clearRect(0, 0, width, height);
      const color = getComputedStyle(canvas).color;
      for (const signal of signals) {
        const dx = signal.target.x - signal.position.x,
          dy = signal.target.y - signal.position.y;
        const distance = Math.hypot(dx, dy),
          step = signal.speed * delta;
        if (distance <= step) {
          signal.position = { ...signal.target };
          signal.horizontal = !signal.horizontal;
          signal.target = nextCircuitPoint(
            signal.position,
            signal.horizontal,
            width,
            height,
          );
        } else {
          signal.position = {
            x: signal.position.x + (dx / distance) * step,
            y: signal.position.y + (dy / distance) * step,
          };
        }
        signal.history.push({ ...signal.position, time: elapsed });
        while (signal.history.length && elapsed - signal.history[0].time > 3.6)
          signal.history.shift();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        for (let index = 1; index < signal.history.length; index++) {
          const a = signal.history[index - 1],
            b = signal.history[index];
          ctx.globalAlpha = 0.36 * (1 - (elapsed - b.time) / 3.6);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.9;
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(signal.position.x, signal.position.y, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };
    const synchronize = () => {
      cancelAnimationFrame(frame);
      if (reduced.matches) ctx.clearRect(0, 0, width, height);
      else if (
        !pausedRef.current &&
        width > 36 &&
        height > 36 &&
        !document.hidden
      ) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };
    resize();
    const observer = new ResizeObserver(() => {
      resize();
      synchronize();
    });
    observer.observe(parent);
    const visibility = () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else synchronize();
    };
    resumeRef.current = synchronize;
    reduced.addEventListener("change", synchronize);
    document.addEventListener("visibilitychange", visibility);
    synchronize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", synchronize);
      document.removeEventListener("visibilitychange", visibility);
      resumeRef.current = null;
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      className="auth-energy-circuits"
      aria-hidden="true"
    />
  );
}

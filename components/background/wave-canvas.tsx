"use client";

import { useEffect, useRef } from "react";
import { runScene, type DrawFrame } from "@/lib/canvas-scene";
import { cn } from "@/lib/utils";

const ROWS = 26;
const NEAR = 40;
const ROW_GAP = 20;
const FAR = NEAR + (ROWS - 1) * ROW_GAP;
const SPREAD = 11000;

const TOP = 0.54;
const BOTTOM = 1.04;

const scaleAt = (z: number) => 300 / (200 + z);

function createWave(): DrawFrame {
  let liftX = 0;
  let liftZ = 200;
  let lift = 0;

  return ({ ctx, width, height, time, pointer, primary, secondary }) => {
    const gap = width < 640 ? 30 : 36;
    const floor = ((BOTTOM - TOP) * height) / (scaleAt(NEAR) - scaleAt(FAR));
    const horizon = TOP * height - floor * scaleAt(FAR);
    const swell = height * 0.026;
    const maxLift = height * 0.1;

    let targetX = 0;
    let targetZ = 200;
    if (pointer.active) {
      const scale = Math.min(
        scaleAt(NEAR),
        Math.max(scaleAt(FAR), (pointer.py - horizon) / floor)
      );
      targetX = (pointer.px - width / 2) / scale;
      targetZ = 300 / scale - 200;
    }
    liftX += (targetX - liftX) * 0.08;
    liftZ += (targetZ - liftZ) * 0.08;
    lift += ((pointer.active ? 1 : 0) - lift) * 0.05;

    for (let row = ROWS - 1; row >= 0; row--) {
      const z = NEAR + row * ROW_GAP;
      const scale = scaleAt(z);
      const columns = Math.ceil(width / 2 / scale / gap);
      const size = Math.max(1.3, 2.8 * scale);
      const fade = 1 - row / ROWS;
      const raised: [number, number, number][] = [];

      ctx.fillStyle = `rgba(${primary}, ${0.08 + fade * 0.34})`;
      ctx.beginPath();
      for (let column = -columns; column <= columns; column++) {
        const x = column * gap;
        const distance = (x - liftX) ** 2 + (z - liftZ) ** 2;
        const glow = Math.exp(-distance / SPREAD) * lift;
        const y =
          Math.sin(column * 0.34 + time * 0.9) * swell +
          Math.cos(row * 0.42 + time * 0.7) * swell -
          maxLift * glow;
        const screenX = width / 2 + x * scale;
        const screenY = horizon + (floor + y) * scale;
        if (glow > 0.12) raised.push([screenX, screenY, glow]);
        else ctx.rect(screenX - size / 2, screenY - size / 2, size, size);
      }
      ctx.fill();

      for (const [x, y, glow] of raised) {
        ctx.fillStyle = `rgba(${secondary}, ${0.3 + glow * 0.5})`;
        ctx.beginPath();
        ctx.arc(x, y, size / 2 + glow * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };
}

export function WaveCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => (ref.current ? runScene(ref.current, createWave()) : undefined), []);
  return <canvas ref={ref} aria-hidden="true" className={cn("h-full w-full", className)} />;
}

"use client";

import { useEffect, useRef } from "react";
import { runScene, type DrawFrame } from "@/lib/canvas-scene";
import { cn } from "@/lib/utils";

const LINK = 135;
const REACH = 190;
const CAMERA = 620;

interface NetworkNode {
  x: number;
  y: number;
  z: number;
  phase: number;
  label?: string;
}

function createNetwork(labels: string[]): DrawFrame {
  let nodes: NetworkNode[] = [];

  const populate = (large: boolean) => {
    const between = (min: number, max: number) => min + Math.random() * (max - min);
    nodes = Array.from({ length: large ? 125 : 42 }, (_, index) => ({
      x: large && index % 3 !== 0 ? between(0.02, 0.6) : between(-0.6, 0.6),
      y: between(-0.6, 0.6),
      z: between(-240, 240),
      phase: Math.random() * Math.PI * 2,
    }));
    if (!large) return;
    labels.forEach((label, index) => {
      const angle = Math.PI * (0.64 + (0.72 * index) / Math.max(1, labels.length - 1));
      nodes.push({
        x: Math.cos(angle) * 300 + (index % 2 ? 34 : -6),
        y: -Math.sin(angle) * 300,
        z: between(-50, 50),
        phase: Math.random() * Math.PI * 2,
        label,
      });
    });
  };

  let populatedFor = "";

  return ({ ctx, width, height, time, pointer, primary, secondary }) => {
    const layout = width < 1024 ? "small" : "large";
    if (populatedFor !== layout) {
      populate(layout === "large");
      populatedFor = layout;
    }

    const photoOffset = Math.min(width, 1280) * 0.29;

    const turn = Math.sin(time * 0.12) * 0.16 + pointer.x * 0.12;
    const tilt = Math.cos(time * 0.1) * 0.08 + pointer.y * 0.15;
    const [sinY, cosY] = [Math.sin(turn), Math.cos(turn)];
    const [sinX, cosX] = [Math.sin(tilt), Math.cos(tilt)];

    const points = nodes.map((node) => {
      const x = (node.label ? photoOffset + node.x : node.x * width) + Math.cos(time * 0.4 + node.phase) * 12;
      const y = (node.label ? node.y : node.y * height) + Math.sin(time * 0.5 + node.phase) * 14;
      const x1 = x * cosY - node.z * sinY;
      const z1 = x * sinY + node.z * cosY;
      const y1 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      const scale = CAMERA / Math.max(200, CAMERA + z2);
      return {
        x: width / 2 + x1 * scale,
        y: height / 2 + y1 * scale,
        scale,
        label: node.label,
      };
    });

    ctx.lineWidth = 1;
    for (let i = 0; i < points.length; i++) {
      const a = points[i];
      for (let j = i + 1; j < points.length; j++) {
        const b = points[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance > LINK) continue;
        ctx.strokeStyle = `rgba(${primary}, ${(1 - distance / LINK) * 0.4})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      const toPointer = Math.hypot(a.x - pointer.px, a.y - pointer.py);
      if (toPointer < REACH) {
        ctx.strokeStyle = `rgba(${secondary}, ${(1 - toPointer / REACH) * 0.75})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(pointer.px, pointer.py);
        ctx.stroke();
      }
    }

    ctx.font = `600 12px ${getComputedStyle(ctx.canvas).fontFamily}`;
    for (const point of points) {
      const alpha = Math.max(0.25, Math.min(0.95, (point.scale - 0.6) * 1.3));
      ctx.fillStyle = `rgba(${point.label ? secondary : primary}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(point.x, point.y, (point.label ? 3.4 : 2.1) * point.scale, 0, Math.PI * 2);
      ctx.fill();
      if (point.label) ctx.fillText(point.label, point.x + 8, point.y + 4);
    }
  };
}

interface NetworkCanvasProps {
  labels: string[];
  className?: string;
}

export function NetworkCanvas({ labels, className }: NetworkCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(
    () => (ref.current ? runScene(ref.current, createNetwork(labels)) : undefined),
    [labels]
  );
  return <canvas ref={ref} aria-hidden="true" className={cn("h-full w-full", className)} />;
}

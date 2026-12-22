export interface Pointer {
  px: number;
  py: number;
  x: number;
  y: number;
  active: boolean;
}

export interface Frame {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
  pointer: Pointer;
  primary: string;
  secondary: string;
}

export type DrawFrame = (frame: Frame) => void;

const STILL_TIME = 4;

export function runScene(canvas: HTMLCanvasElement, draw: DrawFrame): () => void {
  const ctx = canvas.getContext("2d");
  const host = canvas.parentElement;
  if (!ctx || !host) return () => {};

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer: Pointer = { px: -9999, py: -9999, x: 0, y: 0, active: false };
  let clientX = 0;
  let clientY = 0;
  let width = 0;
  let height = 0;
  let primary = "";
  let secondary = "";
  let visible = false;
  let frameId = 0;

  const readColors = () => {
    const style = getComputedStyle(canvas);
    primary = style.getPropertyValue("--fx-primary").trim();
    secondary = style.getPropertyValue("--fx-secondary").trim();
  };

  const render = (time: number) => {
    if (!width || !height) return;
    let targetX = 0;
    let targetY = 0;
    if (pointer.active) {
      const rect = canvas.getBoundingClientRect();
      pointer.px = clientX - rect.left;
      pointer.py = clientY - rect.top;
      targetX = Math.max(-1, Math.min(1, (pointer.px / width) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, (pointer.py / height) * 2 - 1));
    } else {
      pointer.px = pointer.py = -9999;
    }
    pointer.x += (targetX - pointer.x) * 0.05;
    pointer.y += (targetY - pointer.y) * 0.05;
    ctx.clearRect(0, 0, width, height);
    draw({ ctx, width, height, time, pointer, primary, secondary });
  };

  const loop = (ms: number) => {
    render(ms / 1000);
    frameId = requestAnimationFrame(loop);
  };

  const update = () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
    if (reducedMotion.matches) {
      pointer.active = false;
      render(STILL_TIME);
    } else if (visible && !document.hidden) {
      frameId = requestAnimationFrame(loop);
    }
  };

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    render(reducedMotion.matches ? STILL_TIME : performance.now() / 1000);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (reducedMotion.matches) return;
    clientX = event.clientX;
    clientY = event.clientY;
    pointer.active = true;
  };
  const onPointerEnd = () => {
    pointer.active = false;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") onPointerEnd();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  visibilityObserver.observe(host);
  const themeObserver = new MutationObserver(() => {
    readColors();
    if (reducedMotion.matches) render(STILL_TIME);
  });
  themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] });

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerdown", onPointerMove, { passive: true });
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerEnd);
  document.documentElement.addEventListener("pointerleave", onPointerEnd);
  document.addEventListener("visibilitychange", update);
  reducedMotion.addEventListener("change", update);

  readColors();

  return () => {
    cancelAnimationFrame(frameId);
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    themeObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerdown", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerEnd);
    document.documentElement.removeEventListener("pointerleave", onPointerEnd);
    document.removeEventListener("visibilitychange", update);
    reducedMotion.removeEventListener("change", update);
  };
}

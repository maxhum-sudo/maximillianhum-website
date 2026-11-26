'use client';

import { useEffect, useRef } from 'react';

type Blob = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  hue: number;
  phase: number;
  speed: number;
};

const BLOBS: Blob[] = [
  { x: 0.3, y: 0.78, r: 0.24, vx: 0, vy: 0, hue: 18, phase: 0.2, speed: 0.35 },
  { x: 0.66, y: 0.84, r: 0.19, vx: 0, vy: 0, hue: 36, phase: 1.5, speed: 0.28 },
  { x: 0.48, y: 0.58, r: 0.16, vx: 0, vy: 0, hue: 348, phase: 2.3, speed: 0.42 },
  { x: 0.2, y: 0.42, r: 0.15, vx: 0, vy: 0, hue: 8, phase: 3.2, speed: 0.31 },
  { x: 0.76, y: 0.48, r: 0.21, vx: 0, vy: 0, hue: 46, phase: 4.1, speed: 0.24 },
  { x: 0.4, y: 0.26, r: 0.13, vx: 0, vy: 0, hue: 328, phase: 5.2, speed: 0.38 },
  { x: 0.58, y: 0.16, r: 0.15, vx: 0, vy: 0, hue: 22, phase: 0.9, speed: 0.33 },
  { x: 0.16, y: 0.9, r: 0.18, vx: 0, vy: 0, hue: 356, phase: 2.7, speed: 0.27 },
];

export default function LavaLamp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) return;

    const blobs = BLOBS.map((blob) => ({ ...blob }));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let gx = 0;
    let gy = 0.9;
    let targetX = 0;
    let targetY = 0.9;
    let hasMotion = false;
    let listening = false;
    let frame = 0;
    let last = performance.now();
    const started = last;

    const onMotion = (event: DeviceMotionEvent) => {
      const accel = event.accelerationIncludingGravity;
      if (!accel || accel.x == null || accel.y == null) return;
      hasMotion = true;
      targetX = clamp(accel.x / 6.5, -1.15, 1.15);
      targetY = clamp(-(accel.y ?? 0) / 6.5, -1.15, 1.15);
    };

    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta == null || event.gamma == null) return;
      hasMotion = true;
      targetX = clamp(event.gamma / 32, -1.15, 1.15);
      targetY = clamp((event.beta - 40) / 42, -1.15, 1.15);
    };

    const startListening = () => {
      if (listening) return;
      listening = true;
      window.addEventListener('devicemotion', onMotion);
      window.addEventListener('deviceorientation', onOrientation);
    };

    const motionEvent = DeviceMotionEvent as unknown as {
      requestPermission?: () => Promise<string>;
    };
    const orientationEvent = DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<string>;
    };
    const needsGesture =
      typeof motionEvent.requestPermission === 'function' ||
      typeof orientationEvent.requestPermission === 'function';

    if (!needsGesture) startListening();

    const onFirstGesture = () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      const ask = (request?: () => Promise<string>) => {
        if (typeof request !== 'function') return Promise.resolve('granted');
        return request().catch(() => 'denied');
      };
      Promise.all([
        ask(motionEvent.requestPermission?.bind(motionEvent)),
        ask(orientationEvent.requestPermission?.bind(orientationEvent)),
      ]).then((states) => {
        if (states.some((state) => state === 'granted')) startListening();
      });
    };
    if (needsGesture) window.addEventListener('pointerdown', onFirstGesture);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const elapsed = (now - started) / 1000;
      const width = canvas.width;
      const height = canvas.height;

      if (!reduced) {
        if (!hasMotion) {
          targetX = Math.sin(elapsed * 0.22) * 0.62;
          targetY = 0.55 + Math.cos(elapsed * 0.18) * 0.4;
        }
        const follow = Math.min(1, dt * 2.2);
        gx += (targetX - gx) * follow;
        gy += (targetY - gy) * follow;
        const damp = Math.exp(-1.15 * dt);

        for (const blob of blobs) {
          const heat = 0.5 + 0.5 * Math.sin(elapsed * blob.speed + blob.phase);
          const lift = (heat - 0.48) * 2.4;
          const ax = gx * (1 - lift);
          const ay = gy * (1 - lift);
          blob.vx = (blob.vx + ax * dt * 2.4) * damp;
          blob.vy = (blob.vy + ay * dt * 2.4) * damp;
          blob.x += blob.vx * dt;
          blob.y += blob.vy * dt;
          blob.x += Math.sin(elapsed * 0.45 + blob.phase) * dt * 0.03;
          blob.y += Math.cos(elapsed * 0.33 + blob.phase) * dt * 0.03;

          const pad = blob.r * 0.45;
          if (blob.x < pad) {
            blob.x = pad;
            blob.vx *= -0.15;
          } else if (blob.x > 1 - pad) {
            blob.x = 1 - pad;
            blob.vx *= -0.15;
          }
          if (blob.y < pad) {
            blob.y = pad;
            blob.vy *= -0.15;
          } else if (blob.y > 1 - pad) {
            blob.y = 1 - pad;
            blob.vy *= -0.15;
          }
        }
      }

      context.setTransform(1, 0, 0, 1, 0, 0);
      const background = context.createLinearGradient(0, 0, width * 0.2, height);
      background.addColorStop(0, '#3a1020');
      background.addColorStop(0.42, '#16060f');
      background.addColorStop(1, '#4a160e');
      context.fillStyle = background;
      context.fillRect(0, 0, width, height);

      context.globalCompositeOperation = 'lighter';
      paintWash(
        context,
        width * (0.42 + gx * 0.22),
        height * (0.38 + gy * 0.16),
        Math.max(width, height) * 0.58,
        'rgba(255, 78, 28, 0.34)'
      );
      paintWash(
        context,
        width * (0.7 - gx * 0.16),
        height * (0.62 + gy * 0.1),
        Math.max(width, height) * 0.5,
        'rgba(210, 24, 96, 0.28)'
      );
      paintWash(
        context,
        width * (0.3 + gx * 0.12),
        height * (0.86 - gy * 0.05),
        Math.max(width, height) * 0.42,
        'rgba(255, 176, 48, 0.26)'
      );

      for (const blob of blobs) {
        const pulse = reduced ? 1 : 1 + Math.sin(elapsed * 0.7 + blob.phase) * 0.07;
        const radius = blob.r * Math.min(width, height) * pulse;
        const x = blob.x * width;
        const y = blob.y * height;
        const gradient = context.createRadialGradient(x, y, radius * 0.05, x, y, radius);
        gradient.addColorStop(0, `hsla(${blob.hue}, 98%, 74%, 0.98)`);
        gradient.addColorStop(0.32, `hsla(${blob.hue}, 92%, 54%, 0.62)`);
        gradient.addColorStop(0.68, `hsla(${blob.hue + 8}, 88%, 46%, 0.22)`);
        gradient.addColorStop(1, `hsla(${blob.hue}, 80%, 40%, 0)`);
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }

      context.globalCompositeOperation = 'source-over';
      const vignette = context.createRadialGradient(
        width / 2,
        height / 2,
        Math.min(width, height) * 0.15,
        width / 2,
        height * 0.55,
        Math.max(width, height) * 0.75
      );
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignette.addColorStop(1, 'rgba(18, 2, 8, 0.38)');
      context.fillStyle = vignette;
      context.fillRect(0, 0, width, height);

      if (!reduced) frame = window.requestAnimationFrame(draw);
    };

    frame = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('devicemotion', onMotion);
      window.removeEventListener('deviceorientation', onOrientation);
      window.removeEventListener('pointerdown', onFirstGesture);
    };
  }, []);

  return <canvas ref={canvasRef} className="lava-lamp" aria-hidden="true" />;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function paintWash(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string
) {
  const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  context.fillStyle = gradient;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fill();
}

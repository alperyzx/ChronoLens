'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
};

function getDeterministicFraction(index: number, multiplier: number): number {
  const value = (index + 1) * multiplier;
  return value - Math.floor(value);
}

function readCurrentColor(element: HTMLElement): [number, number, number] {
  const channels = getComputedStyle(element).color.match(/[\d.]+/g);
  if (!channels || channels.length < 3) return [99, 102, 241];

  return [Number(channels[0]), Number(channels[1]), Number(channels[2])];
}

export function ParticleBackground({
  isTodayView,
  placement = 'page',
}: {
  isTodayView: boolean;
  placement?: 'page' | 'header';
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isHeaderField = placement === 'header';

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let color: [number, number, number] = readCurrentColor(canvas);
    let frameId = 0;
    let lastFrameAt = 0;
    let isVisible = !document.hidden;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let motionReduced = reducedMotion.matches;

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (width === 0 || height === 0) return;

      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const count = Math.max(18, Math.min(64, Math.round((width * height) / 26000)));
      particles = Array.from({ length: count }, (_, index) => {
        const angle = getDeterministicFraction(index, 0.61803398875) * Math.PI * 2;
        const speed = 0.07 + getDeterministicFraction(index, 0.41421356237) * 0.12;

        return {
          x: getDeterministicFraction(index, 0.75487766625) * width,
          y: getDeterministicFraction(index, 0.56984029099) * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: index % 11 === 0 ? 2 : 1.15 + getDeterministicFraction(index, 0.73205080757) * 0.45,
          opacity: index % 11 === 0 ? 0.58 : 0.3 + getDeterministicFraction(index, 0.2360679775) * 0.18,
        };
      });
    };

    const drawFrame = (timestamp: number) => {
      frameId = 0;
      if (!isVisible) return;
      if (!motionReduced && timestamp - lastFrameAt < 30) {
        frameId = window.requestAnimationFrame(drawFrame);
        return;
      }

      const elapsed = lastFrameAt ? Math.min((timestamp - lastFrameAt) / 16.67, 2) : 1;
      lastFrameAt = timestamp;
      context.clearRect(0, 0, width, height);

      if (!motionReduced) {
        for (const particle of particles) {
          particle.x += particle.vx * elapsed;
          particle.y += particle.vy * elapsed;

          if (particle.x < 0 || particle.x > width) particle.vx *= -1;
          if (particle.y < 0 || particle.y > height) particle.vy *= -1;
          particle.x = Math.max(0, Math.min(width, particle.x));
          particle.y = Math.max(0, Math.min(height, particle.y));
        }
      }

      const maxDistance = Math.min(168, Math.max(112, width * 0.12));
      for (let first = 0; first < particles.length; first++) {
        const a = particles[first];

        for (let second = first + 1; second < particles.length; second++) {
          const b = particles[second];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance >= maxDistance) continue;

          const opacity = (1 - distance / maxDistance) * (isHeaderField ? 0.22 : 0.14);
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.strokeStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${opacity})`;
          context.lineWidth = 0.8;
          context.stroke();
        }
      }

      for (const particle of particles) {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        const opacity = isHeaderField ? Math.min(0.9, particle.opacity * 1.5) : particle.opacity;
        context.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${opacity})`;
        context.fill();
      }

      if (!motionReduced) frameId = window.requestAnimationFrame(drawFrame);
    };

    const startAnimation = () => {
      if (!isVisible || motionReduced || frameId) return;
      frameId = window.requestAnimationFrame(drawFrame);
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible) {
        lastFrameAt = 0;
        if (motionReduced) drawFrame(performance.now());
        else startAnimation();
      } else if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      motionReduced = event.matches;
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrameAt = 0;
      if (motionReduced) drawFrame(performance.now());
      else startAnimation();
    };

    const colorObserver = new MutationObserver(() => {
      color = readCurrentColor(canvas);
      if (motionReduced && isVisible) drawFrame(performance.now());
    });
    const resizeObserver = new ResizeObserver(resizeCanvas);

    resizeCanvas();
    resizeObserver.observe(canvas.parentElement || canvas);
    colorObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    colorObserver.observe(canvas, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', resizeCanvas, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotion.addEventListener('change', handleMotionPreferenceChange);

    if (motionReduced) drawFrame(performance.now());
    else startAnimation();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      colorObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotion.removeEventListener('change', handleMotionPreferenceChange);
    };
  }, [isHeaderField]);

  return (
    <div
      className={cn(
        'pointer-events-none z-0 overflow-hidden',
        isHeaderField ? 'absolute inset-0' : 'fixed inset-0'
      )}
      aria-hidden="true"
    >
      {!isHeaderField && (
        <>
          <div
            className={cn(
              'absolute inset-0 transition-colors duration-700',
              isTodayView
                ? 'bg-[radial-gradient(ellipse_at_50%_0%,rgba(99,102,241,0.07),transparent_54%),radial-gradient(ellipse_at_0%_50%,rgba(56,189,248,0.045),transparent_42%)] dark:bg-[radial-gradient(ellipse_at_50%_0%,rgba(99,102,241,0.17),transparent_56%),radial-gradient(ellipse_at_0%_55%,rgba(56,189,248,0.07),transparent_44%)]'
                : 'bg-[radial-gradient(ellipse_at_12%_8%,rgba(251,191,36,0.075),transparent_48%),radial-gradient(ellipse_at_100%_72%,rgba(244,63,94,0.06),transparent_46%)] dark:bg-[radial-gradient(ellipse_at_12%_8%,rgba(245,158,11,0.13),transparent_48%),radial-gradient(ellipse_at_100%_72%,rgba(244,63,94,0.1),transparent_48%)]'
            )}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),transparent_48%,rgba(255,255,255,0.1))] dark:bg-[linear-gradient(180deg,rgba(2,6,23,0.02),transparent_45%,rgba(2,6,23,0.12))]" />
        </>
      )}
      <canvas
        ref={canvasRef}
        className={cn(
          'absolute inset-0 h-full w-full transition-colors duration-700',
          isTodayView ? 'text-indigo-500 dark:text-sky-300' : 'text-amber-600 dark:text-rose-300'
        )}
      />
    </div>
  );
}

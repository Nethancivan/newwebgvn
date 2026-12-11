'use client';

import { useEffect, useRef } from 'react';
import { makeDitherPattern } from './dither-pattern';
import styles from './dither-veil.module.css';

type Props = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
};

type Point = { x: number; y: number };
type Frame = Point & { width: number; height: number };

const revealRadius = 195;
const softness = .6;
const linger = 1000;
const burstDuration = 630;

export default function DitherVeil({ src, srcSet, sizes, alt, width, height }: Props) {
  const veil = useRef<HTMLDivElement>(null);
  const fallback = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = veil.current;
    const image = fallback.current;
    const surface = canvas.current;
    if (!container || !image || !surface || !('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;

    const context = surface.getContext('2d');
    if (!context) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    const events = new AbortController();
    let inView = false;
    let frameId = 0;
    let layer: HTMLCanvasElement | null = null;
    let cacheKey = '';
    let decodedSource = '';
    let decodingSource = '';
    let bounds: Frame = { x: 0, y: 0, width: 0, height: 0 };
    let containerWidth = 0;
    let containerHeight = 0;
    let dpr = 1;
    let pointer: Point | null = null;
    let target: Point | null = null;
    let departed = 0;
    let previousTime = 0;
    let burst: (Point & { time: number }) | null = null;

    function canDraw() {
      return inView && !document.hidden && !reducedMotion.matches;
    }

    function schedule() {
      if (!frameId && layer && canDraw()) frameId = requestAnimationFrame(draw);
    }

    function stop() {
      cancelAnimationFrame(frameId);
      frameId = 0;
      pointer = null;
      target = null;
      burst = null;
      departed = 0;
      previousTime = 0;
    }

    function prepare() {
      if (!canDraw() || !image!.complete || !image!.naturalWidth) return;

      const source = image!.currentSrc;
      if (decodedSource !== source) {
        if (decodingSource === source) return;
        decodingSource = source;
        image!.decode().then(() => {
          if (events.signal.aborted || image!.currentSrc !== source) return;
          decodedSource = source;
          prepare();
        }).catch(() => {
          if (events.signal.aborted || image!.currentSrc !== source) return;
          layer = null;
          cacheKey = '';
          stop();
          delete container!.dataset.ready;
        }).finally(() => {
          if (decodingSource === source) decodingSource = '';
        });
        return;
      }

      const { width: viewWidth, height: viewHeight } = container!.getBoundingClientRect();
      if (!viewWidth || !viewHeight) return;
      const scale = Math.min(viewWidth / width, viewHeight / height);
      const artWidth = width * scale;
      const artHeight = height * scale;
      const resolution = Math.min(window.devicePixelRatio || 1, 1.5);
      const key = `${viewWidth}:${viewHeight}:${resolution}:${source}`;

      if (key !== cacheKey) {
        try {
          layer = makeDitherPattern(image!, artWidth, artHeight);
        } catch {
          layer = null;
        }
        if (!layer) {
          delete container!.dataset.ready;
          return;
        }
        cacheKey = key;
        if (containerWidth !== viewWidth || containerHeight !== viewHeight || dpr !== resolution) stop();
        containerWidth = viewWidth;
        containerHeight = viewHeight;
        dpr = resolution;
        surface!.width = Math.ceil(viewWidth * dpr);
        surface!.height = Math.ceil(viewHeight * dpr);
        bounds = { x: (viewWidth - artWidth) / 2, y: (viewHeight - artHeight) / 2, width: artWidth, height: artHeight };
      }

      schedule();
    }

    function paintMask(point: Point, radius: number, opacity: number) {
      const gradient = context!.createRadialGradient(point.x, point.y, radius * (1 - softness), point.x, point.y, radius);
      gradient.addColorStop(0, `rgba(0, 0, 0, ${opacity})`);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      context!.fillStyle = gradient;
      context!.fillRect(point.x - radius, point.y - radius, radius * 2, radius * 2);
    }

    function draw(now: number) {
      frameId = 0;
      if (!layer || !canDraw()) return;

      const elapsed = previousTime ? Math.min(40, now - previousTime) : 16;
      previousTime = now;
      let follow = false;
      if (pointer && target) {
        const smoothing = 1 - Math.exp(-elapsed / 56);
        pointer.x += (target.x - pointer.x) * smoothing;
        pointer.y += (target.y - pointer.y) * smoothing;
        follow = Math.hypot(target.x - pointer.x, target.y - pointer.y) > .35;
        if (!follow) pointer = { ...target };
      }

      const fade = departed ? Math.max(0, 1 - (now - departed) / linger) : 1;
      const progress = burst ? Math.min(1, (now - burst.time) / burstDuration) : 1;
      if (fade === 0) pointer = null;
      if (progress === 1) burst = null;

      const { x, y, width, height } = bounds;
      const radius = coarsePointer.matches ? Math.min(125, width * .66) : revealRadius;
      context!.setTransform(dpr, 0, 0, dpr, 0, 0);
      context!.globalCompositeOperation = 'source-over';
      context!.clearRect(0, 0, containerWidth, containerHeight);

      if (pointer || burst) {
        if (pointer) paintMask(pointer, radius, fade * fade);
        if (burst) paintMask(burst, radius * (.3 + 1.35 * (1 - (1 - progress) ** 2)), (1 - progress) ** .65);
        context!.globalCompositeOperation = 'source-in';
        context!.imageSmoothingEnabled = true;
        context!.drawImage(image!, x, y, width, height);
        context!.globalCompositeOperation = 'destination-over';
      }
      context!.imageSmoothingEnabled = false;
      context!.drawImage(layer, x, y, width, height);
      container!.dataset.ready = 'true';

      if (follow || (departed && pointer) || burst) schedule();
      else previousTime = 0;
    }

    function localPoint(event: MouseEvent) {
      const { left, top } = container!.getBoundingClientRect();
      const x = event.clientX - left;
      const y = event.clientY - top;
      return x >= bounds.x && y >= bounds.y && x < bounds.x + bounds.width && y < bounds.y + bounds.height ? { x, y } : null;
    }

    function leave() {
      target = null;
      if (pointer && !departed) departed = performance.now();
      schedule();
    }

    function move(event: PointerEvent) {
      if (event.pointerType === 'touch' || !layer || !canDraw()) return;
      const point = localPoint(event);
      if (!point) {
        leave();
        return;
      }
      target = point;
      pointer ??= { ...point };
      departed = 0;
      schedule();
    }

    function click(event: MouseEvent) {
      if (!layer || !canDraw()) return;
      const point = localPoint(event);
      if (!point) return;
      burst = { ...point, time: performance.now() };
      schedule();
    }

    function updateVisibility() {
      if (canDraw()) prepare();
      else stop();
    }

    function updateMotion() {
      if (reducedMotion.matches) delete container!.dataset.ready;
      updateVisibility();
    }

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });
    const resize = new ResizeObserver(prepare);
    visibility.observe(container);
    resize.observe(container);
    image.addEventListener('load', prepare, { signal: events.signal });
    container.addEventListener('pointermove', move, { passive: true, signal: events.signal });
    container.addEventListener('pointerleave', leave, { passive: true, signal: events.signal });
    container.addEventListener('click', click, { signal: events.signal });
    window.addEventListener('resize', prepare, { passive: true, signal: events.signal });
    document.addEventListener('visibilitychange', updateVisibility, { signal: events.signal });
    reducedMotion.addEventListener('change', updateMotion, { signal: events.signal });

    return () => {
      stop();
      events.abort();
      visibility.disconnect();
      resize.disconnect();
      delete container.dataset.ready;
    };
  }, [src, srcSet, sizes, width, height]);

  return (
    <div className={styles.veil} ref={veil}>
      {/* eslint-disable-next-line @next/next/no-img-element -- Pre-optimized art doubles as the server-rendered fallback. */}
      <img ref={fallback} src={src} srcSet={srcSet} sizes={sizes} alt={alt} width={width} height={height} fetchPriority="high" decoding="async" />
      <canvas ref={canvas} aria-hidden="true" />
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface AnimatedNumberProps {
  value: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatter?: (value: number) => string;
  className?: string;
}

export function AnimatedNumber({
  value,
  duration = 900,
  decimals = 0,
  prefix = '',
  suffix = '',
  formatter,
  className,
}: AnimatedNumberProps) {
  const safeTarget = Number.isFinite(value) ? value : 0;
  const [displayValue, setDisplayValue] = useState<number>(0);
  const [inView, setInView] = useState(false);
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const currentRef = useRef<number>(0);
  const hasAnimatedInitial = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      currentRef.current = safeTarget;
      setDisplayValue(safeTarget);
      hasAnimatedInitial.current = true;
      return;
    }

    const from = hasAnimatedInitial.current ? currentRef.current : 0;
    const to = safeTarget;

    if (from === to && hasAnimatedInitial.current) {
      setDisplayValue(to);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const animDuration = hasAnimatedInitial.current ? Math.min(duration, 550) : duration;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / Math.max(animDuration, 1), 1);
      const eased = easeOutCubic(progress);
      const next = from + (to - from) * eased;

      currentRef.current = next;
      setDisplayValue(next);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentRef.current = to;
        setDisplayValue(to);
        hasAnimatedInitial.current = true;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [safeTarget, duration, inView]);

  const rounded =
    decimals > 0
      ? Number(displayValue.toFixed(decimals))
      : Math.round(displayValue);

  const formatted = formatter
    ? formatter(rounded)
    : rounded.toLocaleString('id-ID', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });

  return (
    <span ref={spanRef} className={cn('tabular-nums inline-block', className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

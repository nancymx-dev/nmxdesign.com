import { useEffect, useRef, useState } from 'react';

export function AnimatedNumber({ value, prefix = '', suffix = '', className = 'case-study-number', decimals = 0 }: { value: number; prefix?: string; suffix?: string; className?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [number, setNumber] = useState(() => typeof window !== 'undefined' && typeof IntersectionObserver !== 'undefined' && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : value);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min((now - start) / 1200, 1);
        const scale = 10 ** decimals;
        setNumber(Math.round(value * (1 - Math.pow(1 - progress, 3)) * scale) / scale);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      setNumber(0);
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value, decimals]);
  const format = (amount: number) => amount.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return <span ref={ref} className={className} aria-label={`${prefix}${format(value)}${suffix}`}>{prefix}{format(number)}{suffix}</span>;
}
export default function ImpactStats({ children }: { children: React.ReactNode }) {
  return <div className="case-study-stats">{children}</div>;
}

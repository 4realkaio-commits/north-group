"use client";

import { useEffect, useRef, useState } from "react";

type AnimatedCounterProps = {
  value: number;
  className?: string;
};

export default function AnimatedCounter({
  value,
  className = "",
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLParagraphElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let frameId = 0;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || startedRef.current) return;

      startedRef.current = true;
      observer.disconnect();

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCount(value);
        return;
      }

      const duration = 2000;
      const startTime = performance.now();

      const animate = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);

        setCount(Math.floor(eased * value));

        if (progress < 1) {
          frameId = requestAnimationFrame(animate);
        } else {
          setCount(value);
        }
      };

      frameId = requestAnimationFrame(animate);
    }, { threshold: 0.35 });

    observer.observe(element);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [value]);

  const formatted = value >= 1000
    ? count < 1000
      ? `${count}+`
      : `${Math.floor(count / 1000)} mil+`
    : `${count}+`;

  return (
    <p ref={elementRef} className={className}>
      {formatted}
    </p>
  );
}
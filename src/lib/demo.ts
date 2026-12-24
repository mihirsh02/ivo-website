import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';

/**
 * A looping clock for the small product demos.
 * - Runs only while the demo is on screen, so off-screen demos cost nothing.
 * - Starts from `rest`, a finished-looking frame, so the server-rendered page and
 *   reduced-motion visitors see a complete picture instead of an empty one.
 */
export function useDemoClock(total: number, rest: number, tick = 80) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [t, setT] = useState<number>(rest);
  const started = useRef(false);

  useEffect(() => {
    if (reduce || !inView) return;
    if (!started.current) {
      started.current = true;
      setT(0);
    }
    const id = setInterval(() => setT((p: number) => (p + tick) % total), tick);
    return () => clearInterval(id);
  }, [reduce, inView, total, tick]);

  return { ref, t: reduce ? rest : t, still: Boolean(reduce) };
}

/** The first characters of `text` that have been typed by time `t`. */
export function typed(text: string, t: number, start: number, cps = 24): string {
  const n = Math.floor(((t - start) / 1000) * cps);
  return text.slice(0, Math.max(0, Math.min(text.length, n)));
}

/** True while `t` is in [a, b). */
export function at(t: number, a: number, b = Infinity): boolean {
  return t >= a && t < b;
}

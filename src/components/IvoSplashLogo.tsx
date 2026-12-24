import { motion, useReducedMotion } from 'motion/react';

const FACETS = [
  { points: '128,8 22,128 128,128', fill: '#8467FF', x: -60, y: -50, rotate: -34, delay: 0.1 },
  { points: '22,128 128,248 128,128', fill: '#7155F5', x: -60, y: 50, rotate: 30, delay: 0.2 },
  { points: '128,8 234,128 128,128', fill: '#5ADBEE', x: 60, y: -50, rotate: 32, delay: 0.3 },
  { points: '234,128 128,248 128,128', fill: '#22D3EE', x: 60, y: 50, rotate: -28, delay: 0.4 },
] as const;

/** The four crystal facets fly in and lock together, then the wordmark slides in. */
export default function IvoSplashLogo({ size = 88 }: { size?: number }) {
  const reduce = useReducedMotion();

  return (
    <div className="inline-flex items-center gap-4">
      <div className="relative">
        <motion.span
          aria-hidden="true"
          className="absolute -inset-6 rounded-full bg-[radial-gradient(closest-side,rgba(124,92,255,0.55),rgba(34,211,238,0.18)_60%,transparent)] blur-xl"
          initial={reduce ? false : { opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.5, ease: 'easeOut' }}
        />
        <svg width={size} height={size} viewBox="0 0 256 256" fill="none" aria-hidden="true" className="relative">
          {FACETS.map((f) => (
            <motion.polygon
              key={f.fill}
              points={f.points}
              fill={f.fill}
              initial={reduce ? false : { opacity: 0, x: f.x, y: f.y, rotate: f.rotate }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ duration: 0.7, delay: f.delay, type: 'spring', stiffness: 200, damping: 16 }}
              style={{ transformOrigin: '128px 128px' }}
            />
          ))}
        </svg>
      </div>
      <motion.span
        initial={reduce ? false : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.85, ease: 'easeOut' }}
        className="text-5xl font-semibold tracking-tight text-[#F2F0FF] sm:text-6xl"
      >
        Ivo
      </motion.span>
    </div>
  );
}

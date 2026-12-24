import { motion, useReducedMotion } from 'motion/react';
import { at, typed, useDemoClock } from '../../lib/demo';

const KEY = 'sk-demo-4f9a2c71';

function Key({ children }: { children: string }) {
  return <span className="rounded bg-[#fbbf24]/15 px-1 text-[#fcd34d]">{children}</span>;
}
function Mask() {
  return <span className="rounded bg-[#a78bfa]/20 px-1 text-[#c4b5fd]">‹secret 1›</span>;
}

/** Secret masking: what you type, what the model sees, what you get back. */
export function MaskDemo() {
  const { ref, t } = useDemoClock(10000, 9000);
  const typedLen = typed(`Deploy with key ${KEY}`, t, 300, 22).length;
  const head = 'Deploy with key ';
  const youHead = head.slice(0, typedLen);
  const youKey = typedLen > head.length ? KEY.slice(0, typedLen - head.length) : '';

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: a message containing a key is typed, the key is swapped for a placeholder before the message reaches a cloud model, and swapped back in the reply you read."
      className="rounded-2xl border border-white/10 bg-[#0d0f18]/90 p-5"
    >
      <div className="space-y-3 font-mono text-[12px] leading-6">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-zinc-400">You type</p>
          <p className="mt-1 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-zinc-100">{youHead}{youKey && <Key>{youKey}</Key>}</p>
        </div>
        <motion.div animate={{ opacity: at(t, 2400) ? 1 : 0.2 }} transition={{ duration: 0.3 }}>
          <p className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-zinc-400">
            Sent to the cloud model <span className="rounded bg-[#4ade80]/12 px-1.5 py-0.5 normal-case tracking-normal text-[#86efac]">masked on your PC</span>
          </p>
          <p className="mt-1 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-zinc-100">Deploy with key <Mask /></p>
        </motion.div>
        <motion.div animate={{ opacity: at(t, 4600) ? 1 : 0.2 }} transition={{ duration: 0.3 }}>
          <p className="text-[10px] uppercase tracking-wider text-zinc-400">You read</p>
          <p className="mt-1 rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-zinc-100">
            Put {at(t, 6500) ? <Key>{KEY}</Key> : <Mask />} in your .env file.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/** The app lock: PIN dots fill, the lock opens. */
export function LockDemo() {
  const { ref, t } = useDemoClock(7500, 4600);
  const filled = Math.max(0, Math.min(6, Math.floor((t - 500) / 330)));
  const open = at(t, 3000, 6600);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: six PIN dots fill and Ivo unlocks."
      className="flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0d0f18]/90 p-6 text-center"
    >
      <motion.span
        animate={{ scale: open ? [1, 1.15, 1] : 1 }}
        transition={{ duration: 0.4 }}
        className={`grid h-14 w-14 place-items-center rounded-2xl ${open ? 'bg-[#22d3ee]/15 text-[#67e8f9]' : 'bg-[#a78bfa]/15 text-[#c4b5fd]'}`}
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d={open ? 'M8 11V8a4 4 0 0 1 7.5-2' : 'M8 11V8a4 4 0 0 1 8 0v3'} />
        </svg>
      </motion.span>
      <div className="mt-5 flex gap-2" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className={`h-2.5 w-2.5 rounded-full transition-colors ${i < filled ? 'bg-white' : 'bg-white/20'}`} />
        ))}
      </div>
      <p className="mt-4 text-sm font-medium text-white">{open ? 'Welcome back' : 'Ivo is locked'}</p>
      <p className="mt-1 text-[11px] text-zinc-400">Chats, inbox and settings are sealed with AES-256-GCM</p>
    </div>
  );
}

/** Where data goes: nowhere but the two places you choose. */
export function DataFlow() {
  const still = Boolean(useReducedMotion());
  const dot = (x1: number, y1: number, x2: number, y2: number, color: string, delay: number) =>
    still ? null : (
      <motion.circle
        r="4"
        fill={color}
        initial={{ cx: x1, cy: y1, opacity: 0 }}
        animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.4, delay, ease: 'easeInOut' }}
      />
    );

  return (
    <div
      role="img"
      aria-label="Diagram: your PC holds your chats, keys and notes. It talks only to the AI provider you choose and, for calls, straight to a friend's PC. There is no Ivo server."
      className="rounded-2xl border border-white/10 bg-[#0d0f18]/90 p-4"
    >
      <svg viewBox="0 0 420 360" className="h-auto w-full" aria-hidden="true">
        <rect x="120" y="8" width="180" height="58" rx="14" fill="none" stroke="#a3a3b8" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.7" />
        <text x="210" y="33" textAnchor="middle" fontSize="14" fill="#d4d4e0">Ivo servers</text>
        <text x="210" y="52" textAnchor="middle" fontSize="12" fill="#a3a3b8">None, by design</text>
        <line x1="210" y1="66" x2="210" y2="128" stroke="#a3a3b8" strokeWidth="1.5" strokeDasharray="3 6" opacity="0.5" />
        <circle cx="210" cy="97" r="11" fill="#0d0f18" stroke="#f87171" strokeWidth="1.5" />
        <path d="m205 92 10 10m0-10-10 10" stroke="#f87171" strokeWidth="1.8" strokeLinecap="round" />

        <rect x="100" y="132" width="220" height="108" rx="18" fill="#141824" stroke="#7c5cff" strokeWidth="1.5" />
        <text x="210" y="170" textAnchor="middle" fontSize="17" fontWeight="600" fill="#ffffff">Your PC</text>
        <text x="210" y="194" textAnchor="middle" fontSize="12" fill="#a3a3b8">chats · keys · notes</text>
        <text x="210" y="216" textAnchor="middle" fontSize="12" fill="#67e8f9">sealed with your app lock</text>

        <line x1="160" y1="240" x2="95" y2="296" stroke="#7c5cff" strokeWidth="2" className={still ? '' : 'flow-line'} />
        <line x1="260" y1="240" x2="325" y2="296" stroke="#22d3ee" strokeWidth="2" className={still ? '' : 'flow-line'} />
        {dot(160, 240, 95, 296, '#a78bfa', 0)}
        {dot(260, 240, 325, 296, '#22d3ee', 0.8)}

        <rect x="10" y="296" width="170" height="56" rx="14" fill="#141824" stroke="rgba(255,255,255,0.14)" />
        <text x="95" y="320" textAnchor="middle" fontSize="14" fill="#ffffff">AI you chose</text>
        <text x="95" y="338" textAnchor="middle" fontSize="11" fill="#a3a3b8">only when you ask</text>

        <rect x="240" y="296" width="170" height="56" rx="14" fill="#141824" stroke="rgba(255,255,255,0.14)" />
        <text x="325" y="320" textAnchor="middle" fontSize="14" fill="#ffffff">A friend’s PC</text>
        <text x="325" y="338" textAnchor="middle" fontSize="11" fill="#a3a3b8">direct, end to end</text>
      </svg>
    </div>
  );
}

import { motion } from 'motion/react';
import { at, typed, useDemoClock } from '../../lib/demo';

const SEGS: [string, string][] = [
  ['Call mom ', ''],
  ['tomorrow 6pm', 'text-[#67e8f9]'],
  [' ', ''],
  ['!high', 'text-[#fca5a5]'],
  [' ', ''],
  ['#family', 'text-[#c4b5fd]'],
  [' ', ''],
  ['~Home', 'text-[#fcd34d]'],
  [' ', ''],
  ['every week', 'text-[#86efac]'],
];
const FULL = SEGS.map((s) => s[0]).join('');

const FIELDS: [string, string, string][] = [
  ['Due', 'Tomorrow, 6:00 pm', 'bg-[#22d3ee]/12 text-[#67e8f9]'],
  ['Priority', 'High', 'bg-[#f87171]/12 text-[#fca5a5]'],
  ['Tag', 'family', 'bg-[#a78bfa]/15 text-[#c4b5fd]'],
  ['List', 'Home', 'bg-[#fcd34d]/12 text-[#fcd34d]'],
  ['Repeats', 'Every week', 'bg-[#4ade80]/12 text-[#86efac]'],
];

export default function QuickAddDemo() {
  const { ref, t, still } = useDemoClock(10000, 6500);
  const shown = typed(FULL, t, 500, 18).length;

  let used = 0;
  const parts = SEGS.map(([text, cls], i) => {
    const part = text.slice(0, Math.max(0, shown - used));
    used += text.length;
    return part ? <span key={i} className={cls}>{part}</span> : null;
  });

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: the line 'Call mom tomorrow 6pm !high #family ~Home every week' is typed, and Ivo picks out the due time, priority, tag, list and repeat."
      className="rounded-2xl border border-white/10 bg-[#0d0f18]/90 p-5 shadow-[0_30px_90px_-30px_rgba(124,92,255,0.4)]"
    >
      <p className="text-[11px] uppercase tracking-wider text-zinc-400">New to-do</p>
      <div className="mt-2 min-h-[3.25rem] rounded-xl border border-white/10 bg-black/30 px-4 py-3 font-mono text-[13px] leading-6 text-zinc-100">
        {parts}
        {!still && <span className="caret" />}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {FIELDS.map(([label, value, tone], i) => {
          const on = at(t, 3600 + i * 380);
          return (
            <motion.div
              key={label}
              animate={{ opacity: on ? 1 : 0.25, y: on ? 0 : 6 }}
              transition={{ duration: 0.3 }}
              className="rounded-lg border border-white/8 bg-white/[0.03] p-2.5"
            >
              <p className="text-[10px] uppercase tracking-wider text-zinc-400">{label}</p>
              <p className={`mt-1 inline-block rounded-md px-2 py-0.5 text-xs font-medium ${tone}`}>{value}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

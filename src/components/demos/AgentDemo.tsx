import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { at, useDemoClock } from '../../lib/demo';

const MODES = ['Plan', 'Normal', 'Autopilot'] as const;
const LEN = 3400;

function Row({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <motion.div animate={{ opacity: show ? 1 : 0, y: show ? 0 : 6 }} transition={{ duration: 0.3 }}>
      {children}
    </motion.div>
  );
}

export default function AgentDemo() {
  const { ref, t } = useDemoClock(LEN * 3, 5000);
  const mode = Math.floor(t / LEN);
  const s = t - mode * LEN;
  const undone = mode === 1 && at(s, 2500);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: an agent in Plan mode proposes steps, in Normal mode shows a diff you can keep or undo, and in Autopilot mode works through the task by itself."
      className="rounded-2xl border border-white/10 bg-[#0d0f18]/90 p-5 shadow-[0_30px_90px_-30px_rgba(124,92,255,0.4)]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="relative grid grid-cols-3 rounded-lg bg-white/5 p-0.5 text-[11px] font-medium">
          <span
            aria-hidden="true"
            className="absolute inset-y-0.5 left-0.5 w-[calc(33.333%-2px)] rounded-md bg-[#6d4aff] transition-transform duration-300"
            style={{ transform: `translateX(${mode * 100}%)` }}
          />
          {MODES.map((m, i) => (
            <span key={m} className={`relative px-3 py-1.5 text-center ${i === mode ? 'text-white' : 'text-zinc-300'}`}>{m}</span>
          ))}
        </div>
        <span className="hidden rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] text-zinc-300 sm:block">~/app</span>
      </div>

      <div className="mt-4 h-[210px] overflow-hidden text-[13px]">
        {mode === 0 && (
          <div className="space-y-2.5">
            <Row show={at(s, 0)}><p className="text-zinc-400">Reading 14 files…</p></Row>
            <Row show={at(s, 900)}><p className="font-medium text-white">Plan</p></Row>
            <Row show={at(s, 1300)}><p className="text-zinc-200">1. Return an undo from remindAt</p></Row>
            <Row show={at(s, 1800)}><p className="text-zinc-200">2. Add a test for it</p></Row>
            <Row show={at(s, 2400)}><span className="inline-block rounded-md bg-white/8 px-2 py-1 text-[11px] text-zinc-300">Nothing has been changed yet</span></Row>
          </div>
        )}

        {mode === 1 && (
          <div>
            <Row show={at(s, 150)}>
              <p className="font-medium text-white">
                Edited reminders.ts <span className="text-[#4ade80]">+2</span> <span className="text-[#f87171]">−1</span>
              </p>
            </Row>
            <Row show={at(s, 500)}>
              <div className={`mt-3 rounded-lg border border-white/10 bg-black/30 p-3 font-mono text-[12px] leading-6 transition-opacity ${undone ? 'opacity-40' : ''}`}>
                <p className="rounded bg-[#f87171]/10 px-2 text-[#fca5a5]">- return {'{ id };'}</p>
                <p className="rounded bg-[#4ade80]/10 px-2 text-[#86efac]">+ return {'{ id, undo };'}</p>
              </div>
            </Row>
            <Row show={at(s, 1100)}>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <span className={`rounded-md px-3 py-1.5 transition-colors ${undone ? 'bg-[#a78bfa] text-[#0b0b12]' : 'bg-white/10 text-zinc-200'}`}>Undo</span>
                <span className="rounded-md bg-[#6d4aff] px-3 py-1.5 text-white">Keep</span>
                {undone && <span className="text-zinc-300">Change undone</span>}
              </div>
            </Row>
          </div>
        )}

        {mode === 2 && (
          <ul className="space-y-3">
            {[['Edited 2 files', 500], ['Ran the checks', 1300], ['Done: 12 passed', 2100]].map(([label, start]) => (
              <li key={label as string}>
                <Row show={at(s, start as number)}>
                  <p className="flex items-center gap-2.5 text-zinc-100">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-[#22d3ee]">
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="#07070c" strokeWidth="4" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
                    </span>
                    {label}
                  </p>
                </Row>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

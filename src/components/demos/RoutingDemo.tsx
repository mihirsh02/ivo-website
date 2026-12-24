import { at, useDemoClock } from '../../lib/demo';

const ROWS = [
  { name: 'OpenAI', start: 700, fail: 'Rate limited' },
  { name: 'Gemini', start: 2600, fail: 'No credit left' },
  { name: 'Ollama · on your PC', start: 4500, fail: null },
] as const;

function Status({ t, start, fail }: { t: number; start: number; fail: string | null }) {
  if (t < start) return <span className="text-xs text-zinc-400">Waiting</span>;
  if (at(t, start, start + 1100))
    return (
      <span className="flex items-center gap-2 text-xs text-zinc-300">
        <span className="spin h-3 w-3 rounded-full border-2 border-white/20 border-t-[#a78bfa]" />
        Trying…
      </span>
    );
  return fail ? (
    <span className="rounded-md bg-[#f87171]/12 px-2 py-0.5 text-xs text-[#fca5a5]">{fail}</span>
  ) : (
    <span className="rounded-md bg-[#4ade80]/12 px-2 py-0.5 text-xs text-[#86efac]">Answered</span>
  );
}

export default function RoutingDemo() {
  const { ref, t } = useDemoClock(9500, 8000);
  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: Auto tries OpenAI and is rate limited, tries Gemini and has no credit, then gets an answer from a model running on your PC."
      className="rounded-2xl border border-white/10 bg-[#0d0f18]/90 p-5 shadow-[0_30px_90px_-30px_rgba(34,211,238,0.3)]"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-white">Auto</p>
        <span className="rounded-md border border-white/10 px-2 py-0.5 text-[10px] text-zinc-300">Falls back for you</span>
      </div>
      <ul className="mt-4 space-y-2">
        {ROWS.map((r) => {
          const live = at(t, r.start, r.start + 1100);
          return (
            <li
              key={r.name}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-3 transition-colors duration-300 ${
                live ? 'border-[#a78bfa]/50 bg-[#a78bfa]/8' : 'border-white/8 bg-white/[0.03]'
              }`}
            >
              <span className="text-sm text-zinc-100">{r.name}</span>
              <Status t={t} start={r.start} fail={r.fail} />
            </li>
          );
        })}
      </ul>
      <div className="mt-4">
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span>Daily spending limit</span>
          <span>Within your limit</span>
        </div>
        <div className="mt-1.5 h-1.5 rounded-full bg-white/10">
          <div className="h-1.5 w-[34%] rounded-full bg-gradient-to-r from-[#8467FF] to-[#22D3EE]" />
        </div>
      </div>
    </div>
  );
}

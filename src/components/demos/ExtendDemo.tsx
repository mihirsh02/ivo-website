import { motion } from 'motion/react';
import { at, typed, useDemoClock } from '../../lib/demo';

const JSON_TEXT = `{
  "mcpServers": {
    "github": { "command": "npx" },
    "notion": { "url": "https://…" }
  }
}`;

const HOOKS = [
  { at: 5200, dot: '#E01E5A', where: 'Slack', text: 'Morning briefing: 3 reminders today' },
  { at: 6500, dot: '#5865F2', where: 'Discord', text: 'Task result: weekly report is ready' },
  { at: 7800, dot: '#6264A7', where: 'Teams', text: 'Focus session finished: 25 min' },
] as const;

export default function ExtendDemo() {
  const { ref, t, still } = useDemoClock(11000, 9500);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: an MCP server config is typed and the servers connect, then webhook messages arrive in Slack, Discord and Microsoft Teams."
      className="grid gap-3 sm:grid-cols-2"
    >
      <div className="rounded-2xl border border-white/10 bg-[#0d0f18]/90 p-4">
        <p className="text-[11px] uppercase tracking-wider text-zinc-400">MCP servers</p>
        <pre className="mt-2 min-h-[132px] whitespace-pre-wrap rounded-lg bg-black/30 p-3 font-mono text-[11px] leading-5 text-[#c4b5fd]">
          {typed(JSON_TEXT, t, 300, 40)}
          {!still && <span className="caret" />}
        </pre>
        <div className="mt-3 space-y-1.5 text-[12px]">
          {['github', 'notion'].map((n, i) => (
            <motion.p
              key={n}
              animate={{ opacity: at(t, 3200 + i * 500) ? 1 : 0.2 }}
              className="flex items-center gap-2 text-zinc-100"
            >
              <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
              {n} connected, tools ready
            </motion.p>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#0d0f18]/90 p-4">
        <p className="text-[11px] uppercase tracking-wider text-zinc-400">Webhooks</p>
        <div className="mt-2 space-y-2">
          {HOOKS.map((h) => (
            <motion.div
              key={h.where}
              animate={{ opacity: at(t, h.at) ? 1 : 0, x: at(t, h.at) ? 0 : 16 }}
              transition={{ duration: 0.35 }}
              className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5"
            >
              <p className="flex items-center gap-2 text-[11px] text-zinc-300">
                <span className="h-2 w-2 rounded-full" style={{ background: h.dot }} />
                {h.where}
              </p>
              <p className="mt-1 text-[12px] text-zinc-100">{h.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { AnimatePresence, motion } from 'motion/react';
import { at, typed, useDemoClock } from '../../lib/demo';
import SceneBar from './SceneBar';

const SCENE = 6000;
const LABELS = ['Quick capture', 'Ask any model', 'Blub', 'Portal call'] as const;

const fade = (still: boolean) => ({
  initial: still ? false : { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: 'easeOut' as const },
});

function Chip({ children, tone }: { children: string; tone: 'cyan' | 'red' | 'violet' }) {
  const c = {
    cyan: 'bg-[#22d3ee]/12 text-[#67e8f9]',
    red: 'bg-[#f87171]/12 text-[#fca5a5]',
    violet: 'bg-[#a78bfa]/15 text-[#c4b5fd]',
  }[tone];
  return <span className={`rounded-md px-2 py-0.5 ${c}`}>{children}</span>;
}

function Bars({ n = 5 }: { n?: number }) {
  return (
    <span className="eq" aria-hidden="true">
      {Array.from({ length: n }).map((_, i) => <span key={i} />)}
    </span>
  );
}

export default function HeroDemo({ blubSrc }: { blubSrc: string }) {
  const { ref, t, still } = useDemoClock(SCENE * 4, 4600);
  const scene = Math.floor(t / SCENE);
  const s = t - scene * SCENE;
  const f = fade(still);

  const input =
    scene === 0 ? typed('Call mom tomorrow 6pm !high #family', s, 900, 22)
    : scene === 1 ? typed('Explain recursion in one line', s, 300, 24)
    : scene === 2 ? typed('play something calm', s, 300, 16)
    : typed('call Sam', s, 300, 10);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A short animation of Ivo at work: a one-line to-do is captured, a model answers a question, Blub plays music, and a Portal call connects directly to a friend."
      className="mx-auto w-full max-w-2xl"
    >
      <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0d0f18]/90 shadow-[0_40px_120px_-30px_rgba(124,92,255,0.55)] backdrop-blur-xl">
        <div className="flex items-center gap-3 border-b border-white/8 px-4 py-3.5">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-zinc-400" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
          </svg>
          <p className="min-w-0 flex-1 truncate text-[15px] text-white">
            {input || <span className="text-zinc-400">Type, or just say it</span>}
            {!still && <span className="caret" />}
          </p>
          <span className="shrink-0 rounded-md border border-white/10 px-2 py-0.5 text-[10px] text-zinc-300">{LABELS[scene]}</span>
        </div>

        <div className="relative h-[196px] overflow-hidden px-4 py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={scene}
              initial={still ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={still ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {scene === 0 && (
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                    {['Ctrl', 'Alt', 'N'].map((k) => (
                      <kbd key={k} className={`keycap !h-6 !min-w-6 !px-1.5 !text-[10px] ${at(s, 0, 900) ? 'translate-y-px !border-[#a78bfa]' : ''}`}>{k}</kbd>
                    ))}
                    <span className="ml-1">from anywhere in Windows</span>
                  </div>
                  {at(s, 2900) && (
                    <motion.div {...f} className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5">
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-colors ${at(s, 4100) ? 'border-[#22d3ee] bg-[#22d3ee]' : 'border-white/30'}`}>
                        {at(s, 4100) && (
                          <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="#07070c" strokeWidth="4" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white">Call mom</p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10px]">
                          <Chip tone="cyan">Tomorrow 6:00 pm</Chip>
                          <Chip tone="red">High</Chip>
                          <Chip tone="violet">#family</Chip>
                        </div>
                      </div>
                      <span className="ml-auto hidden text-[11px] text-zinc-400 sm:block">Added to your day</span>
                    </motion.div>
                  )}
                </div>
              )}

              {scene === 1 && (
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                    <span className="rounded-md border border-white/10 px-2 py-0.5 text-zinc-300">Auto</span>
                    {at(s, 1500) && <motion.span {...f}>picked a model that works</motion.span>}
                  </div>
                  {at(s, 1700) && (
                    <p className="mt-4 text-[15px] leading-relaxed text-zinc-100">
                      {typed('A function that solves a problem by calling itself on a smaller piece of it.', s, 1700, 46)}
                    </p>
                  )}
                </div>
              )}

              {scene === 2 && (
                <div>
                  {at(s, 1500) && (
                    <motion.div {...f} className="flex items-start gap-3">
                      <img src={blubSrc} alt="" width={32} height={32} className="h-8 w-8 shrink-0" />
                      <p className="rounded-2xl rounded-tl-md bg-white/8 px-3.5 py-2 text-sm text-zinc-100">Playing Calm Focus.</p>
                    </motion.div>
                  )}
                  {at(s, 2300) && (
                    <motion.div {...f} className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                      <span className="h-11 w-11 shrink-0 rounded-lg bg-gradient-to-br from-[#22d3ee] via-[#6d4aff] to-[#f472b6]" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">Calm Focus</p>
                        <div className="mt-2 h-1 rounded-full bg-white/10">
                          <div className="h-1 rounded-full bg-[#1ed760]" style={{ width: `${Math.min(70, 8 + (s - 2300) / 60)}%` }} />
                        </div>
                      </div>
                      <Bars />
                    </motion.div>
                  )}
                </div>
              )}

              {scene === 3 && (
                <div>
                  <div className="flex items-center gap-4">
                    <span className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#f472b6] to-[#6d4aff] text-lg font-semibold text-white ${at(s, 800, 3200) ? 'ring-pulse' : ''}`}>S</span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white">
                        {at(s, 0, 3200) ? 'Calling Sam…' : `In call with Sam · 00:0${Math.min(9, Math.floor((s - 3200) / 1000))}`}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">Direct between your two PCs, no server in the middle</p>
                    </div>
                    {at(s, 3200) && <span className="ml-auto"><Bars n={4} /></span>}
                  </div>
                  {at(s, 3200) && (
                    <motion.div {...f} className="mt-5 flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="rounded-full border border-white/10 px-3 py-1 text-zinc-300">Mute</span>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-zinc-300">Camera</span>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-zinc-300">Share screen</span>
                      <span className="ml-auto rounded-full bg-[#4ade80]/12 px-3 py-1 text-[#86efac]">Encrypted end to end</span>
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <SceneBar labels={LABELS} active={scene} progress={s / SCENE} />
      </div>
    </div>
  );
}

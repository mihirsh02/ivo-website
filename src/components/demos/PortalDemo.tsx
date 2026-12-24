import { AnimatePresence, motion } from 'motion/react';
import { at, useDemoClock } from '../../lib/demo';
import SceneBar from './SceneBar';

const SCENE = 6500;
const LABELS = ['Video call', 'Screen sharing', 'Chat'] as const;

function Avatar({ letter, from, speaking }: { letter: string; from: string; speaking?: boolean }) {
  return (
    <div className={`relative grid aspect-video place-items-center overflow-hidden rounded-xl bg-gradient-to-br ${from} transition-shadow duration-300 ${speaking ? 'shadow-[0_0_0_2px_#22d3ee]' : 'shadow-[0_0_0_1px_rgba(255,255,255,0.1)]'}`}>
      <span className="grid h-12 w-12 place-items-center rounded-full bg-black/30 text-lg font-semibold text-white">{letter}</span>
      <span className="absolute bottom-2 left-2 rounded-md bg-black/45 px-2 py-0.5 text-[10px] text-white">{letter === 'Y' ? 'You' : 'Sam'}</span>
    </div>
  );
}

export default function PortalDemo({ iconSrc }: { iconSrc: string }) {
  const { ref, t, still } = useDemoClock(SCENE * 3, 3000);
  const scene = Math.floor(t / SCENE);
  const s = t - scene * SCENE;
  const speaker = Math.floor(s / 1400) % 2;
  const enter = (d = 0) => ({
    initial: still ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3, delay: d },
  });

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation of Ivo Portal: a video call, then screen sharing, then a text chat with reactions, read receipts and a shared file, all straight between two PCs."
      className="overflow-hidden rounded-2xl border border-white/12 bg-[#0d0f18]/90 shadow-[0_40px_120px_-30px_rgba(34,211,238,0.35)]"
    >
      <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <img src={iconSrc} alt="" width={22} height={22} className="h-[22px] w-[22px] rounded-md" />
          <span className="text-sm font-semibold text-white">Ivo Portal</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-zinc-300">
          <span>You</span>
          <svg viewBox="0 0 60 8" className="h-2 w-14" aria-hidden="true">
            <line x1="2" y1="4" x2="58" y2="4" stroke="#22d3ee" strokeWidth="2" className="flow-line" />
          </svg>
          <span>Sam</span>
          <span className="ml-1 hidden rounded-full bg-[#4ade80]/12 px-2 py-0.5 text-[#86efac] sm:inline">Direct · encrypted</span>
        </div>
      </div>

      <div className="relative h-[270px] overflow-hidden p-4">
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
                <div className="grid grid-cols-2 gap-3">
                  <Avatar letter="Y" from="from-[#6d4aff]/70 to-[#22d3ee]/50" speaking={speaker === 0} />
                  <Avatar letter="S" from="from-[#f472b6]/60 to-[#6d4aff]/60" speaking={speaker === 1} />
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 text-[11px]">
                  {['Mute', 'Camera', 'Share'].map((b) => (
                    <span key={b} className="rounded-full border border-white/10 px-3.5 py-1.5 text-zinc-300">{b}</span>
                  ))}
                  <span className="rounded-full bg-[#dc2626] px-3.5 py-1.5 font-medium text-white">End</span>
                </div>
              </div>
            )}

            {scene === 1 && (
              <div>
                <div className="rounded-xl border border-white/10 bg-[#0a0c13] p-3">
                  <div className="mb-2 flex items-center justify-between text-[10px] text-zinc-400">
                    <span className="rounded-md bg-[#22d3ee]/12 px-2 py-0.5 text-[#67e8f9]">Sharing one window</span>
                    <span>Text stays sharp</span>
                  </div>
                  {[['w-1/3', 'bg-[#c4b5fd]'], ['w-2/3', 'bg-white/30'], ['w-1/2', 'bg-[#67e8f9]'], ['w-3/5', 'bg-white/30'], ['w-1/4', 'bg-[#fcd34d]'], ['w-2/5', 'bg-white/30']].map(([w, c], i) => (
                    <motion.div
                      key={i}
                      className={`mt-2 h-2 rounded-full ${w} ${c}`}
                      initial={still ? false : { opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.25, duration: 0.3 }}
                    />
                  ))}
                </div>
                <p className="mt-3 text-center text-[11px] text-zinc-400">Share the whole screen, or just one app window.</p>
              </div>
            )}

            {scene === 2 && (
              <div className="space-y-2.5 text-sm">
                {at(s, 200) && (
                  <motion.div {...enter()} className="flex items-end gap-2">
                    <p className="rounded-2xl rounded-bl-md bg-white/8 px-3.5 py-2 text-zinc-100">Free for a quick call?</p>
                    {at(s, 1300) && <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-xs">👍</span>}
                  </motion.div>
                )}
                {at(s, 900) && (
                  <motion.div {...enter()} className="flex flex-col items-end gap-1">
                    <p className="rounded-2xl rounded-br-md bg-[#6d4aff] px-3.5 py-2 text-white">Give me 5 minutes</p>
                    {at(s, 1700) && <span className="text-[10px] text-zinc-400">Read</span>}
                  </motion.div>
                )}
                {at(s, 2400) && (
                  <motion.div {...enter()} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#22d3ee]/12 text-[10px] font-semibold text-[#67e8f9]">PDF</span>
                    <div>
                      <p className="text-[12px] text-zinc-100">notes.pdf</p>
                      <p className="text-[10px] text-zinc-400">2 MB · sealed before it leaves your PC</p>
                    </div>
                  </motion.div>
                )}
                {at(s, 3300) && (
                  <motion.p {...enter()} className="text-center text-[11px] text-zinc-400">Ask Blub to message or call anyone in your contacts.</motion.p>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <SceneBar labels={LABELS} active={scene} progress={s / SCENE} />
    </div>
  );
}

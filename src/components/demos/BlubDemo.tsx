import { motion } from 'motion/react';
import { at, useDemoClock } from '../../lib/demo';

type Msg = { at: number; who: 'me' | 'blub'; text: string; tag?: string; eq?: boolean };

const CHAT: Msg[] = [
  { at: 600, who: 'me', text: 'remind me at 5 to call mom' },
  { at: 1900, who: 'blub', text: 'Done. Reminder set for 5:00 pm.', tag: 'Undo' },
  { at: 3900, who: 'me', text: 'message Sam: running late' },
  { at: 5200, who: 'blub', text: 'Sent to Sam on Portal.', tag: 'Delivered' },
  { at: 7200, who: 'me', text: 'play something calm' },
  { at: 8500, who: 'blub', text: 'Playing Calm Focus on Spotify.', eq: true },
];

export default function BlubDemo({ blubSrc }: { blubSrc: string }) {
  const { ref, t, still } = useDemoClock(12500, 11000);
  const typing = CHAT.some((m) => m.who === 'blub' && at(t, m.at - 900, m.at));

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Animation: you tell Blub to set a reminder, message a friend and play music, and she does each one and answers."
      className="rounded-2xl border border-white/10 bg-[#0d0f18]/90 shadow-[0_30px_90px_-30px_rgba(124,92,255,0.45)]"
    >
      <div className="flex items-center gap-3 border-b border-white/8 px-4 py-3">
        <img src={blubSrc} alt="" width={32} height={32} className="h-8 w-8" />
        <div>
          <p className="text-sm font-semibold text-white">Blub</p>
          <p className="text-[11px] text-zinc-400">Your assistant · always here</p>
        </div>
      </div>
      <div className="flex h-[360px] flex-col justify-end gap-3 overflow-hidden px-4 py-4 text-sm">
        {CHAT.filter((m) => t >= m.at).map((m) => (
          <motion.div
            key={m.text}
            initial={still ? false : { opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
            className={m.who === 'me' ? 'flex justify-end' : 'flex items-start gap-2'}
          >
            {m.who === 'blub' && <img src={blubSrc} alt="" width={24} height={24} className="mt-1 h-6 w-6 shrink-0" />}
            <div
              className={`flex max-w-[82%] items-center gap-2.5 rounded-2xl px-3.5 py-2 ${
                m.who === 'me' ? 'rounded-br-md bg-[#6d4aff] text-white' : 'rounded-tl-md bg-white/8 text-zinc-100'
              }`}
            >
              <span>{m.text}</span>
              {m.tag && <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] text-[#67e8f9]">{m.tag}</span>}
              {m.eq && <span className="eq" aria-hidden="true"><span /><span /><span /><span /></span>}
            </div>
          </motion.div>
        ))}
        {typing && (
          <div className="flex items-center gap-2">
            <img src={blubSrc} alt="" width={24} height={24} className="h-6 w-6 shrink-0" />
            <span className="flex gap-1 rounded-2xl bg-white/8 px-3 py-2.5" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-zinc-300"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/** A row of scene names with a progress line under the active one. Decorative. */
export default function SceneBar({ labels, active, progress }: { labels: readonly string[]; active: number; progress: number }) {
  return (
    <div className="flex items-center justify-between gap-2 border-t border-white/8 px-4 py-2.5 text-[11px]">
      {labels.map((l, i) => (
        <div key={l} className="min-w-0 flex-1">
          <p className={`truncate ${i === active ? 'text-white' : 'text-zinc-400'}`}>{l}</p>
          <div className="mt-1.5 h-0.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8467FF] to-[#22D3EE]"
              style={{ width: i < active ? '100%' : i === active ? `${Math.round(progress * 100)}%` : '0%' }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

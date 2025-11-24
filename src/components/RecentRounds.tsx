// src/components/RecentRounds.tsx
'use client';
import useRounds from "@/hooks/useRounds";

export default function RecentRounds() {
  const { rounds, loading } = useRounds();

  if (loading) return <div className="p-4">Loading...</div>;
  if (!rounds.length) return <div className="p-4 text-neutral-500">No rounds yet.</div>;

  return (
    <div className="space-y-2">
      {rounds.slice(0, 6).map(r => (
        <div key={r.id} className="flex items-center justify-between bg-[var(--card)] p-3 rounded-md border border-neutral-300 dark:border-neutral-800">
          <div>
            <div className="font-semibold">{r.game}</div>
            <div className="text-xs text-neutral-400">{r.emotion ?? '—'}</div>
          </div>
          <div className="text-right">
            <div className={`font-semibold ${r.cashout >= r.bet ? 'text-black dark:text-white' : 'text-neutral-500'}`}>
              {r.cashout}
            </div>
            <div className="text-xs text-neutral-400">{new Date(r.timestamp?.seconds ? r.timestamp.seconds * 1000 : r.timestamp).toLocaleString()}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

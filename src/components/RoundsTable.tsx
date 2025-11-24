// src/components/RoundsTable.tsx
'use client';
import useRounds from "@/hooks/useRounds";

export default function RoundsTable() {
  const { rounds, loading } = useRounds();

  if (loading) return <div>Loading...</div>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full">
        <thead>
          <tr className="text-left border-b border-neutral-300 dark:border-neutral-800">
            <th className="py-3 px-4">Game</th>
            <th className="py-3 px-4">Bet</th>
            <th className="py-3 px-4">Cashout</th>
            <th className="py-3 px-4">Emotion</th>
            <th className="py-3 px-4">When</th>
          </tr>
        </thead>
        <tbody>
          {rounds.map(r => (
            <tr key={r.id} className="border-b border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900/50">
              <td className="py-3 px-4">{r.game}</td>
              <td className="py-3 px-4">{r.bet}</td>
              <td className="py-3 px-4">{r.cashout}</td>
              <td className="py-3 px-4">{r.emotion}</td>
              <td className="py-3 px-4">{new Date(r.timestamp?.seconds ? r.timestamp.seconds * 1000 : r.timestamp).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

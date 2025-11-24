// src/app/dashboard/history/page.tsx
'use client';

import { useEffect, useState } from "react";
import { fetchSessions } from "@/lib/firestore";
import type { Session } from "@/types";

export default function DashboardHistory() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions().then(s => { setSessions(s); setLoading(false); }).catch(()=>setLoading(false));
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Session History</h1>
      <div className="space-y-4">
        {sessions.map(s => (
          <div key={s.id} className="bg-[var(--card)] p-4 rounded-lg border border-neutral-300 dark:border-neutral-800">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{s.game}</div>
                <div className="text-xs text-neutral-400">{s.emotion ?? '—'}</div>
              </div>
              <div className="text-right">
                <div className="font-semibold">{s.result === 'win' ? `R${s.amount.toFixed(2)}` : `-R${s.amount.toFixed(2)}`}</div>
                <div className="text-xs text-neutral-400">{new Date(s.timestamp?.seconds ? s.timestamp.seconds * 1000 : s.timestamp).toLocaleString()}</div>
              </div>
            </div>
            {s.reason && <p className="mt-2 text-neutral-500">{s.reason}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

// src/app/dashboard/page.tsx
'use client';

import StatsCard from "@/components/StatsCard";
import RecentRounds from "@/components/RecentRounds";
import BankrollChart from "@/components/BankrollChart";
import { useEffect, useState } from "react";
import { fetchSessions } from "@/lib/firestore";
import type { Session } from "@/types";
import { TrendingUp, Percent, BarChart3 } from "lucide-react";
import { formatCurrency } from "@/lib/format";


export default function DashboardPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions().then(s => { setSessions(s); setLoading(false); }).catch(()=>setLoading(false));
  }, []);

  const totalProfit = sessions.reduce((acc, s) => acc + (s.result === 'win' ? s.amount : -s.amount), 0);
  const winCount = sessions.filter(s => s.result === 'win').length;
  const winRate = sessions.length ? Math.round((winCount / sessions.length) * 100) + '%' : '—';

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </header>

      <StatsCard
  title="Current Profit"
  value={formatCurrency(totalProfit)}
  sub="All-time"
  icon={<TrendingUp size={20} />}
/>

<StatsCard
  title="Win Rate"
  value={winRate}
  icon={<Percent size={20} />}
/>

<StatsCard
  title="Sessions"
  value={sessions.length}
  icon={<BarChart3 size={20} />}
/>


      <section className="grid lg:grid-cols-2 gap-6">
        <div className="bg-[var(--card)] p-6 rounded-xl border border-neutral-300 dark:border-neutral-800">
          <h2 className="text-lg font-semibold mb-4">Bankroll</h2>
          <BankrollChart />
        </div>

        <div className="bg-[var(--card)] p-6 rounded-xl border border-neutral-300 dark:border-neutral-800">
          <h2 className="text-lg font-semibold mb-4">Recent Rounds</h2>
          <RecentRounds />
        </div>
      </section>
    </div>
  );
}

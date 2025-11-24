// src/app/dashboard/rounds/page.tsx
'use client';

import RoundsTable from "@/components/RoundsTable";
import RoundLogger from "@/components/RoundLogger";

export default function DashboardRounds() {
  return (
    <div className="space-y-6">
      <header><h1 className="text-2xl font-bold">Rounds</h1></header>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-[var(--card)] p-6 rounded-xl border border-neutral-300 dark:border-neutral-800">
          <h2 className="text-lg font-semibold mb-4">Log New Round</h2>
          <RoundLogger />
        </div>

        <div className="bg-[var(--card)] p-6 rounded-xl border border-neutral-300 dark:border-neutral-800">
          <h2 className="text-lg font-semibold mb-4">All Rounds</h2>
          <RoundsTable />
        </div>
      </div>
    </div>
  );
}

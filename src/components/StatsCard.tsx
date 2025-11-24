import { ReactNode } from "react";

export default function StatsCard({
  title,
  value,
  sub,
  icon,
}: {
  title: string;
  value: string | number;
  sub?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="bg-[var(--card)] p-4 rounded-xl border border-neutral-300 dark:border-neutral-800">
      <div className="flex items-center justify-between">
        <p className="text-sm text-neutral-500">{title}</p>
        {icon && <div className="text-neutral-600 dark:text-neutral-400">{icon}</div>}
      </div>

      <h3 className="text-2xl font-bold mt-2">{value}</h3>

      {sub && <p className="text-xs text-neutral-400 mt-1">{sub}</p>}
    </div>
  );
}

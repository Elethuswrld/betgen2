export default function KPIBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-[var(--card)] p-4 rounded-xl border border-gray-700 text-center">
      <p className="text-gray-400 text-sm">{label}</p>
      <p className="text-2xl font-bold text-cyan-300">{value}</p>
    </div>
  );
}

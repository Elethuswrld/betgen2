import PerformanceDashboard from '@/components/PerformanceDashboard';

export default function Performance() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Performance Dashboard</h1>

      <div className="bg-[var(--card)] p-6 rounded-xl border border-gray-700">
        <PerformanceDashboard />
      </div>
    </div>
  );
}


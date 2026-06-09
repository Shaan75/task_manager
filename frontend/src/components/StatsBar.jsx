// Small progress summary above the list. Mono numerals give it a "dashboard" feel.
export default function StatsBar({ stats }) {
  const { total = 0, completed = 0, pending = 0 } = stats || {};
  const pct = total ? Math.round((completed / total) * 100) : 0;

  const items = [
    { label: 'Total', value: total, color: 'text-cloud' },
    { label: 'Pending', value: pending, color: 'text-amber' },
    { label: 'Completed', value: completed, color: 'text-teal' },
  ];

  return (
    <div className="card p-5">
      <div className="flex items-end justify-between gap-4">
        <div className="flex gap-6">
          {items.map((i) => (
            <div key={i.label}>
              <div className={`font-mono text-2xl font-semibold ${i.color}`}>{i.value}</div>
              <div className="text-xs uppercase tracking-wider text-faint">{i.label}</div>
            </div>
          ))}
        </div>
        <div className="text-right">
          <div className="font-mono text-2xl font-semibold text-coral">{pct}%</div>
          <div className="text-xs uppercase tracking-wider text-faint">done</div>
        </div>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink-600">
        <div
          className="h-full rounded-full bg-gradient-to-r from-coral to-teal transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

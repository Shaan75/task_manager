export default function Spinner({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted">
      <span className="h-8 w-8 rounded-full border-2 border-ink-500 border-t-coral animate-spin" />
      <span className="text-sm">{label}</span>
    </div>
  );
}

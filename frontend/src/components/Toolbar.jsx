import { Icon } from './Icons';

const filters = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'completed', label: 'Completed' },
];

// Search + status filter + sort. Lifts all state up to Dashboard.
export default function Toolbar({ search, onSearch, status, onStatus, sort, onSort }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1 sm:max-w-xs">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint">
          <Icon.Search width={16} height={16} />
        </span>
        <input
          className="input pl-10"
          placeholder="Search tasks…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2">
        <div className="flex gap-1 rounded-xl border border-ink-600 bg-ink-800 p-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => onStatus(f.key)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                status === f.key ? 'bg-ink-600 text-cloud' : 'text-muted hover:text-cloud'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => onSort(e.target.value)}
          className="input w-auto cursor-pointer py-2 pr-8 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="title">A–Z</option>
        </select>
      </div>
    </div>
  );
}

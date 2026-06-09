// Simple prev/next + page indicator. Hidden when only one page.
export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-center gap-2 pt-2">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className="btn-ghost px-3 py-1.5 text-sm"
      >
        Prev
      </button>
      <span className="px-2 font-mono text-sm text-muted">
        {page} / {pages}
      </span>
      <button
        onClick={() => onChange(page + 1)}
        disabled={page >= pages}
        className="btn-ghost px-3 py-1.5 text-sm"
      >
        Next
      </button>
    </div>
  );
}

import { useState } from 'react';

// Handles both create (no `task`) and edit (with `task`).
export default function TaskForm({ task, onSubmit, onCancel, submitting }) {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [status, setStatus] = useState(task?.status || 'pending');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return setError('Give the task a title.');
    if (trimmed.length > 120) return setError('Title is a bit long — keep it under 120 characters.');
    setError('');
    onSubmit({ title: trimmed, description: description.trim(), status });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label" htmlFor="title">Title</label>
        <input
          id="title"
          className="input"
          placeholder="e.g. Finish the API documentation"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />
      </div>

      <div>
        <label className="label" htmlFor="description">Description <span className="text-faint">(optional)</span></label>
        <textarea
          id="description"
          className="input min-h-[90px] resize-y"
          placeholder="Add any details…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>

      <div>
        <label className="label">Status</label>
        <div className="flex gap-2">
          {['pending', 'completed'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`chip capitalize ${
                status === s
                  ? s === 'completed'
                    ? 'border-teal/50 bg-teal-dim text-teal'
                    : 'border-amber/50 bg-amber-dim text-amber'
                  : 'border-ink-500 text-muted hover:text-cloud'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-coral">{error}</p>}

      <div className="flex justify-end gap-2 pt-1">
        <button type="button" onClick={onCancel} className="btn-ghost">Cancel</button>
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? 'Saving…' : task ? 'Save changes' : 'Add task'}
        </button>
      </div>
    </form>
  );
}

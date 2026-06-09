import { Icon } from './Icons';

const formatDate = (d) =>
  new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

// The signature element: a colored status rail down the left edge that
// shifts coral->teal as a task is completed, with a soft strike on the title.
export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const done = task.status === 'completed';

  return (
    <article
      className={`card group relative overflow-hidden p-4 pl-5 transition animate-fade-up ${
        done ? 'opacity-75' : ''
      }`}
    >
      <span
        className={`absolute inset-y-0 left-0 w-1 transition-colors ${
          done ? 'bg-teal' : 'bg-coral'
        }`}
      />

      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task)}
          title={done ? 'Mark pending' : 'Mark complete'}
          className={`mt-0.5 grid h-6 w-6 flex-shrink-0 place-items-center rounded-full border transition ${
            done
              ? 'border-teal bg-teal text-ink-900'
              : 'border-ink-500 text-transparent hover:border-coral'
          }`}
        >
          <Icon.Check width={14} height={14} />
        </button>

        <div className="min-w-0 flex-1">
          <h3
            className={`break-words font-medium leading-snug ${
              done ? 'text-muted line-through decoration-teal/60' : 'text-cloud'
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-1 break-words text-sm text-muted">{task.description}</p>
          )}
          <div className="mt-2.5 flex items-center gap-3 text-xs text-faint">
            <span
              className={`chip px-2 py-0.5 text-xs ${
                done ? 'border-teal/40 text-teal' : 'border-amber/40 text-amber'
              }`}
            >
              {task.status}
            </span>
            <span className="font-mono">{formatDate(task.createdAt)}</span>
          </div>
        </div>

        <div className="flex flex-shrink-0 gap-1 opacity-60 transition group-hover:opacity-100">
          <button
            onClick={() => onEdit(task)}
            className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-ink-600 hover:text-cloud"
            title="Edit"
          >
            <Icon.Edit width={16} height={16} />
          </button>
          <button
            onClick={() => onDelete(task)}
            className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-coral-dim hover:text-coral"
            title="Delete"
          >
            <Icon.Trash width={16} height={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

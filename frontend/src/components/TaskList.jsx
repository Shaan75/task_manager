import TaskItem from './TaskItem';
import { Icon } from './Icons';

export default function TaskList({ tasks, loading, hasFilters, onToggle, onEdit, onDelete, onAdd }) {
  // Empty: distinguish "no tasks yet" from "no matches for current filter"
  if (!tasks.length) {
    return (
      <div className="card grid place-items-center gap-3 px-6 py-16 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-600 text-muted">
          <Icon.Inbox width={26} height={26} />
        </span>
        {hasFilters ? (
          <>
            <h3 className="font-display text-xl">Nothing matches that.</h3>
            <p className="max-w-xs text-sm text-muted">
              Try a different search term or clear your filters.
            </p>
          </>
        ) : (
          <>
            <h3 className="font-display text-xl">Your list is clear.</h3>
            <p className="max-w-xs text-sm text-muted">Add your first task and start chipping away.</p>
            <button onClick={onAdd} className="btn-primary mt-1">
              <Icon.Plus width={18} height={18} /> Add a task
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={`grid gap-3 transition-opacity ${loading ? 'opacity-60' : ''}`}>
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

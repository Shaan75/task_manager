import { useEffect, useState, useCallback, useRef } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Toolbar from '../components/Toolbar';
import StatsBar from '../components/StatsBar';
import TaskList from '../components/TaskList';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import TaskForm from '../components/TaskForm';
import Spinner from '../components/Spinner';
import { Icon } from '../components/Icons';
import toast from 'react-hot-toast';

const LIMIT = 6;

export default function Dashboard() {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({});
  const [pagination, setPagination] = useState({ page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);

  // Query controls
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const firstLoad = useRef(true);

  // Debounce search input (300ms)
  useEffect(() => {
    const t = setTimeout(() => {
      setDebounced(search);
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [search]);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/tasks', {
        params: { search: debounced, status, sort, page, limit: LIMIT },
      });
      setTasks(data.tasks);
      setStats(data.stats);
      setPagination(data.pagination);
    } catch (err) {
      toast.error('Could not load tasks');
    } finally {
      setLoading(false);
      firstLoad.current = false;
    }
  }, [debounced, status, sort, page]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Reset to page 1 when filter/sort changes
  useEffect(() => setPage(1), [status, sort]);

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };
  const openEdit = (task) => {
    setEditing(task);
    setModalOpen(true);
  };

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (editing) {
        await api.put(`/tasks/${editing._id}`, payload);
        toast.success('Task updated');
      } else {
        await api.post('/tasks', payload);
        toast.success('Task added');
      }
      setModalOpen(false);
      setEditing(null);
      fetchTasks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  // Optimistic toggle for snappy feel
  const handleToggle = async (task) => {
    const next = task.status === 'completed' ? 'pending' : 'completed';
    setTasks((prev) => prev.map((t) => (t._id === task._id ? { ...t, status: next } : t)));
    try {
      await api.patch(`/tasks/${task._id}/toggle`);
      fetchTasks(); // refresh stats + pagination
    } catch {
      toast.error('Could not update task');
      fetchTasks();
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await api.delete(`/tasks/${task._id}`);
      toast.success('Task deleted');
      // If we just emptied the last item on a page, step back
      if (tasks.length === 1 && page > 1) setPage(page - 1);
      else fetchTasks();
    } catch {
      toast.error('Could not delete task');
    }
  };

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  })();

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-muted">{greeting},</p>
            <h1 className="font-display text-3xl tracking-tight sm:text-4xl">
              {user?.name?.split(' ')[0]}.
            </h1>
          </div>
          <button onClick={openAdd} className="btn-primary">
            <Icon.Plus width={18} height={18} /> New task
          </button>
        </div>

        <div className="space-y-5">
          <StatsBar stats={stats} />
          <Toolbar
            search={search}
            onSearch={setSearch}
            status={status}
            onStatus={setStatus}
            sort={sort}
            onSort={setSort}
          />

          {loading && firstLoad.current ? (
            <Spinner label="Loading your tasks…" />
          ) : (
            <>
              <TaskList
                tasks={tasks}
                loading={loading}
                hasFilters={Boolean(debounced) || status !== 'all'}
                onToggle={handleToggle}
                onEdit={openEdit}
                onDelete={handleDelete}
                onAdd={openAdd}
              />
              <Pagination page={pagination.page} pages={pagination.pages} onChange={setPage} />
            </>
          )}
        </div>
      </main>

      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        title={editing ? 'Edit task' : 'New task'}
      >
        <TaskForm
          task={editing}
          submitting={submitting}
          onSubmit={handleSubmit}
          onCancel={() => {
            setModalOpen(false);
            setEditing(null);
          }}
        />
      </Modal>
    </div>
  );
}

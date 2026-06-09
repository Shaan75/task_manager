import { useAuth } from '../context/AuthContext';
import { Icon } from './Icons';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success('Signed out');
  };

  const initials = user?.name
    ?.split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-ink-600 bg-ink-900/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-coral-dim text-coral">
            <Icon.Lamp />
          </span>
          <span className="font-display text-xl tracking-tight">Tasklight</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2.5 sm:flex">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-600 text-sm font-semibold text-cloud">
              {initials || '?'}
            </span>
            <span className="text-sm text-muted">{user?.name}</span>
          </div>
          <button onClick={handleLogout} className="btn-ghost px-3 py-2 text-sm" title="Sign out">
            <Icon.Logout width={16} height={16} />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </div>
    </header>
  );
}

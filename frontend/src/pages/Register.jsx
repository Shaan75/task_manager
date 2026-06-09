import { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Icon } from '../components/Icons';
import toast from 'react-hot-toast';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Tell us your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'At least 6 characters';
    if (form.confirm !== form.password) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const u = await register(form.name.trim(), form.email, form.password);
      toast.success(`Account created — welcome, ${u.name.split(' ')[0]}`);
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-sm animate-fade-up">
        <div className="mb-8 flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-coral-dim text-coral">
            <Icon.Lamp />
          </span>
          <span className="font-display text-2xl tracking-tight">Tasklight</span>
        </div>

        <h1 className="font-display text-3xl">Make a home for your tasks.</h1>
        <p className="mt-1 text-muted">Takes about ten seconds.</p>

        <form onSubmit={submit} className="mt-7 space-y-4" noValidate>
          <div>
            <label className="label" htmlFor="name">Name</label>
            <input id="name" className="input" value={form.name} onChange={set('name')} placeholder="Your name" />
            {errors.name && <p className="mt-1 text-sm text-coral">{errors.name}</p>}
          </div>

          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" type="email" className="input" value={form.email} onChange={set('email')} placeholder="you@example.com" />
            {errors.email && <p className="mt-1 text-sm text-coral">{errors.email}</p>}
          </div>

          <div>
            <label className="label" htmlFor="password">Password</label>
            <div className="relative">
              <input id="password" type={showPw ? 'text' : 'password'} className="input pr-11" value={form.password} onChange={set('password')} placeholder="At least 6 characters" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-faint hover:text-cloud" tabIndex={-1}>
                {showPw ? <Icon.EyeOff /> : <Icon.Eye />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-coral">{errors.password}</p>}
          </div>

          <div>
            <label className="label" htmlFor="confirm">Confirm password</label>
            <input id="confirm" type={showPw ? 'text' : 'password'} className="input" value={form.confirm} onChange={set('confirm')} placeholder="Repeat your password" />
            {errors.confirm && <p className="mt-1 text-sm text-coral">{errors.confirm}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-coral hover:text-coral-soft">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

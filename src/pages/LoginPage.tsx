import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase/config';
import { getAuthErrorMessage } from '../firebase/authErrors';
import { useAppSelector } from '../store/hooks';
import AuthCard from '../components/AuthCard';
import GoogleButton from '../components/GoogleButton';
import FirebaseNotice from '../components/FirebaseNotice';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/';
  const user = useAppSelector((state) => state.auth.user);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate(from, { replace: true });
  }, [user, from, navigate]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth) return;
    setError(null);
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setLoading(false);
    }
  }

  async function handleGoogle() {
    if (!auth) return;
    setError(null);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err) {
      setError(getAuthErrorMessage(err));
    }
  }

  return (
    <AuthCard title="Вхід" subtitle="Увійдіть, щоб оформлювати замовлення та зберігати кошик">
      {!isFirebaseConfigured && <FirebaseNotice />}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="email" className="label">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="password" className="label">
            Пароль
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
          />
        </div>

        {error && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}

        <button type="submit" className="btn-primary py-2.5" disabled={loading || !isFirebaseConfigured}>
          {loading ? 'Входимо…' : 'Увійти'}
        </button>
      </form>

      <div className="flex items-center gap-3 text-xs uppercase text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        або
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <GoogleButton onClick={handleGoogle} disabled={!isFirebaseConfigured} />

      <p className="text-center text-sm text-slate-500">
        Немає акаунта?{' '}
        <Link to="/register" state={{ from }} className="font-medium text-indigo-600 hover:underline">
          Зареєструватися
        </Link>
      </p>
    </AuthCard>
  );
}

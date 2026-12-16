import { useEffect, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase/config';
import { getAuthErrorMessage } from '../firebase/authErrors';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setUser } from '../store/authSlice';
import AuthCard from '../components/AuthCard';
import FirebaseNotice from '../components/FirebaseNotice';

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/';
  const user = useAppSelector((state) => state.auth.user);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate(from, { replace: true });
  }, [user, from, navigate]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth) return;
    setError(null);

    if (password.length < 6) {
      setError('Пароль має містити щонайменше 6 символів');
      return;
    }
    if (password !== confirm) {
      setError('Паролі не збігаються');
      return;
    }

    setLoading(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(credential.user, { displayName: name.trim() });
      dispatch(
        setUser({
          uid: credential.user.uid,
          email: credential.user.email,
          displayName: name.trim(),
        }),
      );
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setLoading(false);
    }
  }

  return (
    <AuthCard title="Реєстрація" subtitle="Створіть акаунт, щоб зберігати кошик і замовлення">
      {!isFirebaseConfigured && <FirebaseNotice />}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="name" className="label">
            Ім'я
          </label>
          <input
            id="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
          />
        </div>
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
            autoComplete="new-password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
          />
        </div>
        <div>
          <label htmlFor="confirm" className="label">
            Повторіть пароль
          </label>
          <input
            id="confirm"
            type="password"
            autoComplete="new-password"
            required
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className="input"
          />
        </div>

        {error && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}

        <button type="submit" className="btn-primary py-2.5" disabled={loading || !isFirebaseConfigured}>
          {loading ? 'Створюємо акаунт…' : 'Зареєструватися'}
        </button>
      </form>

      <p className="text-center text-sm text-slate-500">
        Вже є акаунт?{' '}
        <Link to="/login" state={{ from }} className="font-medium text-indigo-600 hover:underline">
          Увійти
        </Link>
      </p>
    </AuthCard>
  );
}

import { Link, NavLink, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loggedOut } from '../store/authSlice';
import { selectCartCount } from '../store/cartSlice';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex items-center rounded-xl px-3 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-indigo-50 text-indigo-700'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
  }`;

function Badge({ count }: { count: number }) {
  if (!count) return null;
  return (
    <span className="ml-1.5 rounded-full bg-indigo-600 px-2 py-0.5 text-xs font-semibold text-white">
      {count}
    </span>
  );
}

export default function Header() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  const cartCount = useAppSelector(selectCartCount);
  const favoritesCount = useAppSelector((state) => state.favorites.items.length);

  async function handleLogout() {
    dispatch(loggedOut());
    if (auth) await signOut(auth);
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-page flex flex-wrap items-center justify-between gap-3 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white">
            T
          </span>
          TechShop
        </Link>

        <nav className="flex flex-wrap items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            Обране
            <Badge count={favoritesCount} />
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Кошик
            <Badge count={cartCount} />
          </NavLink>

          {user ? (
            <>
              <NavLink to="/orders" className={linkClass}>
                Замовлення
              </NavLink>
              <span className="hidden max-w-40 truncate px-2 text-sm text-slate-500 lg:inline">
                {user.displayName || user.email}
              </span>
              <button type="button" onClick={handleLogout} className="btn-secondary">
                Вийти
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-primary ml-1">
              Увійти
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

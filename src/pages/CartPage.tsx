import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  clearCart,
  removeFromCart,
  selectCartCount,
  selectCartTotal,
  setQuantity,
} from '../store/cartSlice';
import { isFirebaseConfigured } from '../firebase/config';
import { createOrder } from '../firebase/firestore';
import { formatPrice } from '../utils/format';
import EmptyState from '../components/EmptyState';

export default function CartPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector((state) => state.cart.items);
  const count = useAppSelector(selectCartCount);
  const total = useAppSelector(selectCartTotal);
  const user = useAppSelector((state) => state.auth.user);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setError(null);
    if (!isFirebaseConfigured) {
      setError('Щоб оформлювати замовлення, налаштуйте Firebase (див. README).');
      return;
    }
    if (!user) {
      navigate('/login', { state: { from: '/cart' } });
      return;
    }

    setSubmitting(true);
    try {
      const orderId = await createOrder(user.uid, items, total);
      dispatch(clearCart());
      navigate('/orders', { state: { orderId } });
    } catch (err) {
      console.error(err);
      setError('Не вдалося оформити замовлення. Спробуйте ще раз.');
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="Кошик порожній"
        description="Додайте товари з каталогу, і вони з'являться тут."
        action={
          <Link to="/" className="btn-primary">
            До каталогу
          </Link>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <h1 className="page-title">Кошик</h1>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <ul className="card divide-y divide-slate-100">
          {items.map((item) => (
            <li key={item.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              <Link to={`/product/${item.id}`} className="shrink-0">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-20 w-20 rounded-xl bg-slate-50 object-contain p-1"
                />
              </Link>

              <div className="flex-1">
                <Link
                  to={`/product/${item.id}`}
                  className="font-semibold text-slate-900 hover:text-indigo-600"
                >
                  {item.title}
                </Link>
                <p className="text-sm text-slate-500">{formatPrice(item.price)} / шт.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="btn-secondary h-9 w-9 p-0"
                  disabled={item.quantity <= 1}
                  onClick={() => dispatch(setQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                  aria-label="Зменшити кількість"
                >
                  −
                </button>
                <span className="w-8 text-center font-semibold" aria-live="polite">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  className="btn-secondary h-9 w-9 p-0"
                  disabled={item.quantity >= item.stock}
                  onClick={() => dispatch(setQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                  aria-label="Збільшити кількість"
                >
                  +
                </button>
              </div>

              <p className="w-28 font-bold text-slate-900 sm:text-right">
                {formatPrice(item.price * item.quantity)}
              </p>

              <button
                type="button"
                className="btn-danger"
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Видалити
              </button>
            </li>
          ))}
        </ul>

        <aside className="card flex h-fit flex-col gap-4 p-5 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold text-slate-900">Разом</h2>
          <div className="flex justify-between text-sm text-slate-600">
            <span>Товарів</span>
            <span>{count} шт.</span>
          </div>
          <div className="flex justify-between text-sm text-slate-600">
            <span>Доставка</span>
            <span className="text-emerald-600">Безкоштовно</span>
          </div>
          <div className="flex justify-between border-t border-slate-100 pt-4 text-lg font-bold text-slate-900">
            <span>До сплати</span>
            <span>{formatPrice(total)}</span>
          </div>

          {error && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}

          <button
            type="button"
            className="btn-primary py-3 text-base"
            onClick={handleCheckout}
            disabled={submitting}
          >
            {submitting ? 'Оформлюємо…' : user ? 'Оформити замовлення' : 'Увійти та оформити'}
          </button>
          <button type="button" className="btn-secondary" onClick={() => dispatch(clearCart())}>
            Очистити кошик
          </button>
        </aside>
      </div>
    </div>
  );
}

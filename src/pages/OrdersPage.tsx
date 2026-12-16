import { Link, useLocation } from 'react-router-dom';
import { fetchOrders } from '../firebase/firestore';
import { useAsync } from '../hooks/useAsync';
import { useAppSelector } from '../store/hooks';
import { formatDate, formatPrice } from '../utils/format';
import Spinner from '../components/Spinner';
import EmptyState from '../components/EmptyState';

const STATUS_LABELS: Record<string, string> = {
  new: 'Нове',
  processing: 'В обробці',
  shipped: 'Відправлено',
  delivered: 'Доставлено',
};

export default function OrdersPage() {
  const location = useLocation();
  const newOrderId = (location.state as { orderId?: string } | null)?.orderId;
  const uid = useAppSelector((state) => state.auth.user?.uid ?? '');
  const { data: orders, loading, error } = useAsync(() => fetchOrders(uid), [uid]);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="page-title">Мої замовлення</h1>

      {newOrderId && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
          <p className="font-semibold">Дякуємо! Замовлення оформлено ✓</p>
          <p className="text-sm">Номер замовлення: {newOrderId}</p>
        </div>
      )}

      {loading ? (
        <Spinner />
      ) : error ? (
        <EmptyState tone="error" title="Не вдалося завантажити замовлення" description={error} />
      ) : !orders || orders.length === 0 ? (
        <EmptyState
          title="Замовлень ще немає"
          description="Оформіть перше замовлення в кошику."
          action={
            <Link to="/" className="btn-primary">
              До каталогу
            </Link>
          }
        />
      ) : (
        <ul className="flex flex-col gap-4">
          {orders.map((order) => (
            <li key={order.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <p className="font-semibold text-slate-900">Замовлення № {order.id.slice(0, 8)}</p>
                  <p className="text-sm text-slate-500">{formatDate(order.createdAt)}</p>
                </div>
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-700">
                  {STATUS_LABELS[order.status] ?? order.status}
                </span>
              </div>

              <ul className="divide-y divide-slate-100">
                {order.items.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 py-3">
                    <img
                      src={item.thumbnail}
                      alt=""
                      className="h-12 w-12 rounded-lg bg-slate-50 object-contain p-1"
                    />
                    <span className="flex-1 text-sm text-slate-700">{item.title}</span>
                    <span className="text-sm text-slate-500">× {item.quantity}</span>
                    <span className="w-24 text-right text-sm font-semibold">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end border-t border-slate-100 pt-3 text-lg font-bold">
                Разом: {formatPrice(order.total)}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

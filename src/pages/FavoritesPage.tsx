import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { formatPrice } from '../utils/format';
import EmptyState from '../components/EmptyState';
import FavoriteButton from '../components/FavoriteButton';
import Rating from '../components/Rating';

export default function FavoritesPage() {
  const favorites = useAppSelector((state) => state.favorites.items);

  if (favorites.length === 0) {
    return (
      <EmptyState
        title="В обраному поки порожньо"
        description="Натисніть на сердечко на картці товару, щоб зберегти його тут."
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
      <h1 className="page-title">Обране</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {favorites.map((item) => (
          <article key={item.id} className="card relative flex flex-col overflow-hidden">
            <Link to={`/product/${item.id}`} className="block aspect-square bg-slate-50">
              <img
                src={item.thumbnail}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-contain p-4"
              />
            </Link>
            <FavoriteButton item={item} className="absolute right-3 top-3" />
            <div className="flex flex-1 flex-col gap-2 p-4">
              <Link
                to={`/product/${item.id}`}
                className="line-clamp-2 font-semibold text-slate-900 hover:text-indigo-600"
              >
                {item.title}
              </Link>
              <Rating value={item.rating} />
              <p className="mt-auto text-lg font-bold text-slate-900">{formatPrice(item.price)}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

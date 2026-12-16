import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchProduct } from '../api/products';
import { useAsync } from '../hooks/useAsync';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/cartSlice';
import { formatPrice, getOldPrice, toFavorite } from '../utils/format';
import Spinner from '../components/Spinner';
import EmptyState from '../components/EmptyState';
import Rating from '../components/Rating';
import FavoriteButton from '../components/FavoriteButton';

export default function ProductPage() {
  const { id } = useParams();
  const productId = Number(id);
  const dispatch = useAppDispatch();
  const { data: product, loading, error } = useAsync(
    (signal) => fetchProduct(productId, signal),
    [productId],
  );
  const inCartQuantity = useAppSelector(
    (state) => state.cart.items.find((item) => item.id === productId)?.quantity ?? 0,
  );
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => setActiveImage(0), [productId]);

  if (loading) return <Spinner />;
  if (error || !product) {
    return (
      <EmptyState
        tone="error"
        title="Товар не знайдено"
        description="Можливо, його видалили або посилання некоректне."
        action={
          <Link to="/" className="btn-primary">
            До каталогу
          </Link>
        }
      />
    );
  }

  const images = product.images.length > 0 ? product.images : [product.thumbnail];
  const oldPrice = getOldPrice(product.price, product.discountPercentage);
  const canAddMore = inCartQuantity < product.stock;

  return (
    <div className="flex flex-col gap-6">
      <Link to="/" className="text-sm font-medium text-indigo-600 hover:underline">
        ← Назад до каталогу
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <div className="card relative aspect-square overflow-hidden">
            <img
              src={images[activeImage]}
              alt={product.title}
              className="h-full w-full object-contain p-6"
            />
            <FavoriteButton item={toFavorite(product)} className="absolute right-4 top-4" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Фото ${index + 1}`}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition ${
                    index === activeImage ? 'border-indigo-500' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <p className="text-sm uppercase tracking-wide text-slate-400">
            {product.brand ? `${product.brand} · ` : ''}
            {product.category}
          </p>
          <h1 className="page-title">{product.title}</h1>
          <Rating value={product.rating} />

          <div className="flex items-end gap-3">
            <span className="text-3xl font-bold text-slate-900">{formatPrice(product.price)}</span>
            {oldPrice && (
              <>
                <span className="text-lg text-slate-400 line-through">{formatPrice(oldPrice)}</span>
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-sm font-semibold text-rose-600">
                  −{Math.round(product.discountPercentage)}%
                </span>
              </>
            )}
          </div>

          <p className="leading-relaxed text-slate-600">{product.description}</p>

          <p className={`text-sm font-medium ${product.stock > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {product.stock > 0 ? `В наявності: ${product.stock} шт.` : 'Немає в наявності'}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="btn-primary px-6 py-3 text-base"
              disabled={!canAddMore}
              onClick={() => dispatch(addToCart(product))}
            >
              {product.stock === 0
                ? 'Немає в наявності'
                : canAddMore
                  ? 'Додати в кошик'
                  : 'Максимальна кількість'}
            </button>
            {inCartQuantity > 0 && (
              <Link to="/cart" className="text-sm font-medium text-indigo-600 hover:underline">
                У кошику: {inCartQuantity} шт. → Перейти
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

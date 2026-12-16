import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/cartSlice';
import { formatPrice, getOldPrice, toFavorite } from '../utils/format';
import FavoriteButton from './FavoriteButton';
import Rating from './Rating';

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const inCart = useAppSelector((state) => state.cart.items.some((i) => i.id === product.id));
  const oldPrice = getOldPrice(product.price, product.discountPercentage);
  const outOfStock = product.stock === 0;

  return (
    <article className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <Link to={`/product/${product.id}`} className="block aspect-square bg-slate-50">
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain p-4 transition duration-300 group-hover:scale-105"
          />
        </Link>
        {oldPrice && (
          <span className="absolute left-3 top-3 rounded-full bg-rose-500 px-2 py-0.5 text-xs font-semibold text-white">
            −{Math.round(product.discountPercentage)}%
          </span>
        )}
        <FavoriteButton item={toFavorite(product)} className="absolute right-3 top-3" />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs uppercase tracking-wide text-slate-400">{product.category}</p>
        <Link
          to={`/product/${product.id}`}
          className="line-clamp-2 font-semibold text-slate-900 hover:text-indigo-600"
        >
          {product.title}
        </Link>
        <Rating value={product.rating} />

        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            <p className="text-lg font-bold text-slate-900">{formatPrice(product.price)}</p>
            {oldPrice && (
              <p className="text-sm text-slate-400 line-through">{formatPrice(oldPrice)}</p>
            )}
          </div>
          <button
            type="button"
            disabled={outOfStock}
            onClick={() => dispatch(addToCart(product))}
            className={inCart ? 'btn-secondary' : 'btn-primary'}
          >
            {outOfStock ? 'Немає' : inCart ? 'Ще +1' : 'У кошик'}
          </button>
        </div>
      </div>
    </article>
  );
}

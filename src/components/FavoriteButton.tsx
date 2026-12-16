import type { FavoriteItem } from '../types';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleFavorite } from '../store/favoritesSlice';

interface Props {
  item: FavoriteItem;
  className?: string;
}

export default function FavoriteButton({ item, className = '' }: Props) {
  const dispatch = useAppDispatch();
  const active = useAppSelector((state) => state.favorites.items.some((f) => f.id === item.id));

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleFavorite(item))}
      aria-pressed={active}
      aria-label={active ? 'Прибрати з обраного' : 'Додати в обране'}
      title={active ? 'Прибрати з обраного' : 'Додати в обране'}
      className={`grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-sm ring-1 ring-slate-200 transition hover:scale-110 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 ${active ? 'fill-rose-500 stroke-rose-500' : 'fill-none stroke-slate-500'}`}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    </button>
  );
}

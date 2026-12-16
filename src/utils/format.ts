import type { FavoriteItem, Product } from '../types';

const priceFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'narrowSymbol',
});

export function formatPrice(value: number): string {
  return priceFormatter.format(value);
}

export function getOldPrice(price: number, discountPercentage: number): number | null {
  if (discountPercentage < 1) return null;
  return price / (1 - discountPercentage / 100);
}

export function toFavorite(product: Product | FavoriteItem): FavoriteItem {
  return {
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
    rating: product.rating,
    discountPercentage: product.discountPercentage,
  };
}

export function formatDate(date: Date | null): string {
  if (!date) return '—';
  return date.toLocaleString('uk-UA', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

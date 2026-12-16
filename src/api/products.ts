import axios from 'axios';
import type { Category, Product, ProductsResponse, SortOption } from '../types';

const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});

export const PAGE_SIZE = 12;

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'default', label: 'За замовчуванням' },
  { value: 'price-asc', label: 'Спочатку дешевші' },
  { value: 'price-desc', label: 'Спочатку дорожчі' },
  { value: 'rating-desc', label: 'За рейтингом' },
];

export function isSortOption(value: string | null): value is SortOption {
  return SORT_OPTIONS.some((option) => option.value === value);
}

function getSortParams(sort: SortOption): Record<string, string> {
  switch (sort) {
    case 'price-asc':
      return { sortBy: 'price', order: 'asc' };
    case 'price-desc':
      return { sortBy: 'price', order: 'desc' };
    case 'rating-desc':
      return { sortBy: 'rating', order: 'desc' };
    default:
      return {};
  }
}

interface FetchProductsParams {
  page: number;
  search?: string;
  category?: string;
  sort?: SortOption;
  signal?: AbortSignal;
}

export async function fetchProducts({
  page,
  search,
  category,
  sort = 'default',
  signal,
}: FetchProductsParams): Promise<ProductsResponse> {
  const params: Record<string, string | number> = {
    limit: PAGE_SIZE,
    skip: (page - 1) * PAGE_SIZE,
    ...getSortParams(sort),
  };

  let url = '/products';
  if (search) {
    url = '/products/search';
    params.q = search;
  } else if (category) {
    url = `/products/category/${encodeURIComponent(category)}`;
  }

  const { data } = await api.get<ProductsResponse>(url, { params, signal });
  return data;
}

export async function fetchProduct(id: number, signal?: AbortSignal): Promise<Product> {
  const { data } = await api.get<Product>(`/products/${id}`, { signal });
  return data;
}

export async function fetchCategories(signal?: AbortSignal): Promise<Category[]> {
  const { data } = await api.get<Category[]>('/products/categories', { signal });
  return data;
}

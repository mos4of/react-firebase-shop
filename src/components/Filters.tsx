import { useEffect, useState, type FormEvent } from 'react';
import type { Category, SortOption } from '../types';
import { SORT_OPTIONS } from '../api/products';

interface Props {
  search: string;
  category: string;
  sort: SortOption;
  categories: Category[];
  onChange: (patch: Record<string, string>) => void;
}

export default function Filters({ search, category, sort, categories, onChange }: Props) {
  const [query, setQuery] = useState(search);

  useEffect(() => setQuery(search), [search]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onChange({ q: query.trim(), category: '' });
  }

  return (
    <div className="card flex flex-col gap-3 p-4 md:flex-row md:items-center">
      <form onSubmit={handleSubmit} className="flex flex-1 gap-2" role="search">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Пошук товарів…"
          aria-label="Пошук товарів"
          className="input flex-1"
        />
        <button type="submit" className="btn-primary">
          Знайти
        </button>
      </form>

      <select
        value={category}
        onChange={(e) => onChange({ category: e.target.value, q: '' })}
        aria-label="Категорія"
        className="input md:w-56"
      >
        <option value="">Усі категорії</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => onChange({ sort: e.target.value === 'default' ? '' : e.target.value })}
        aria-label="Сортування"
        className="input md:w-52"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

import { useSearchParams } from 'react-router-dom';
import { PAGE_SIZE, fetchCategories, fetchProducts, isSortOption } from '../api/products';
import { useAsync } from '../hooks/useAsync';
import Filters from '../components/Filters';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import Spinner from '../components/Spinner';
import EmptyState from '../components/EmptyState';

export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number(params.get('page')) || 1);
  const search = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const sortParam = params.get('sort');
  const sort = isSortOption(sortParam) ? sortParam : 'default';

  const products = useAsync(
    (signal) => fetchProducts({ page, search, category, sort, signal }),
    [page, search, category, sort],
  );
  const categories = useAsync(fetchCategories, []);

  function updateParams(patch: Record<string, string>) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(patch)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    if (!('page' in patch)) next.delete('page');
    setParams(next);
  }

  function changePage(nextPage: number) {
    updateParams({ page: nextPage > 1 ? String(nextPage) : '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const totalPages = products.data ? Math.ceil(products.data.total / PAGE_SIZE) : 0;
  const categoryName = categories.data?.find((c) => c.slug === category)?.name;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="page-title">
          {search ? `Результати пошуку «${search}»` : (categoryName ?? 'Каталог товарів')}
        </h1>
        {products.data && (
          <p className="mt-1 text-sm text-slate-500">Знайдено товарів: {products.data.total}</p>
        )}
      </div>

      <Filters
        search={search}
        category={category}
        sort={sort}
        categories={categories.data ?? []}
        onChange={updateParams}
      />

      {products.loading ? (
        <Spinner />
      ) : products.error ? (
        <EmptyState tone="error" title="Щось пішло не так" description={products.error} />
      ) : products.data && products.data.products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <Pagination page={page} totalPages={totalPages} onChange={changePage} />
        </>
      ) : (
        <EmptyState
          title="Нічого не знайдено"
          description="Спробуйте змінити запит або обрати іншу категорію."
          action={
            <button type="button" className="btn-secondary" onClick={() => setParams({})}>
              Скинути фільтри
            </button>
          }
        />
      )}
    </div>
  );
}

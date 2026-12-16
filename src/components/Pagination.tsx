interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

type PageItem = number | 'gap';

function getPageItems(page: number, total: number): PageItem[] {
  const items: PageItem[] = [];
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || Math.abs(p - page) <= 1) {
      items.push(p);
    } else if (items[items.length - 1] !== 'gap') {
      items.push('gap');
    }
  }
  return items;
}

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;

  return (
    <nav className="flex flex-wrap items-center justify-center gap-2" aria-label="Пагінація">
      <button
        type="button"
        className="btn-secondary"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        aria-label="Попередня сторінка"
      >
        ←
      </button>

      {getPageItems(page, totalPages).map((item, index) =>
        item === 'gap' ? (
          <span key={`gap-${index}`} className="px-1 text-slate-400">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            aria-current={item === page ? 'page' : undefined}
            className={item === page ? 'btn-primary min-w-10' : 'btn-secondary min-w-10'}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        className="btn-secondary"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="Наступна сторінка"
      >
        →
      </button>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-page flex flex-col gap-1 py-6 text-sm text-slate-500 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} TechShop · Навчальний проєкт</p>
        <p>
          Дані товарів:{' '}
          <a
            href="https://dummyjson.com"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 hover:underline"
          >
            DummyJSON
          </a>
        </p>
      </div>
    </footer>
  );
}

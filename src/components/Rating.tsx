export default function Rating({ value }: { value: number }) {
  const rounded = Math.round(value);
  return (
    <div className="flex items-center gap-1 text-sm" aria-label={`Рейтинг ${value.toFixed(1)} з 5`}>
      <span className="text-amber-400" aria-hidden="true">
        {'★'.repeat(rounded)}
        <span className="text-slate-200">{'★'.repeat(5 - rounded)}</span>
      </span>
      <span className="text-slate-500">{value.toFixed(1)}</span>
    </div>
  );
}

import type { ReactNode } from 'react';

interface Props {
  title: string;
  description?: string;
  action?: ReactNode;
  tone?: 'default' | 'error';
}

export default function EmptyState({ title, description, action, tone = 'default' }: Props) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
      <div
        className={`grid h-14 w-14 place-items-center rounded-2xl text-2xl ${
          tone === 'error' ? 'bg-rose-50 text-rose-500' : 'bg-indigo-50 text-indigo-500'
        }`}
        aria-hidden="true"
      >
        {tone === 'error' ? '!' : '∅'}
      </div>
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      {description && <p className="max-w-md text-sm text-slate-500">{description}</p>}
      {action}
    </div>
  );
}

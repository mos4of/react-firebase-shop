import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';

export default function NotFoundPage() {
  return (
    <EmptyState
      title="Сторінку не знайдено (404)"
      description="Можливо, посилання застаріло або в ньому помилка."
      action={
        <Link to="/" className="btn-primary">
          На головну
        </Link>
      }
    />
  );
}

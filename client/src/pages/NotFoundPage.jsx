import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="max-w-lg space-y-3">
      <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">Page not found</h1>
      <p className="text-sm text-[var(--color-text-secondary)]">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="inline-block text-sm font-medium text-[var(--color-accent)] hover:underline"
      >
        Return to Home
      </Link>
    </section>
  );
}

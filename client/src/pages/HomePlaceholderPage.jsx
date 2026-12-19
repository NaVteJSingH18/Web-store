import { Link } from 'react-router-dom';

export function HomePlaceholderPage() {
  return (
    <section className="max-w-2xl space-y-6">
      <div className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight text-[var(--color-text-primary)]">
          Project Store
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          A centralized discovery and learning catalog for student and developer projects. Currently
          under active development.
        </p>
      </div>

      <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <h2 className="text-sm font-medium text-[var(--color-text-primary)]">
          API &amp; Database Status
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          Check whether the Express API and MongoDB connection are up.
        </p>
        <div className="mt-4">
          <Link
            to="/health"
            className="inline-flex items-center rounded-[var(--radius-sm)] bg-[var(--color-accent)] px-3.5 py-2 text-sm font-medium text-white hover:bg-[var(--color-accent-hover)]"
          >
            View System Health
          </Link>
        </div>
      </div>
    </section>
  );
}

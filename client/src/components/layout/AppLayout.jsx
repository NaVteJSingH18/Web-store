import { Link, NavLink, Outlet } from 'react-router-dom';

function navLinkClass({ isActive }) {
  return isActive
    ? 'text-sm font-medium text-[var(--color-text-primary)] underline underline-offset-4'
    : 'text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]';
}

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text-primary)]">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto flex h-14 max-w-[var(--container-max)] items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-sm font-semibold tracking-tight text-[var(--color-text-primary)]"
            >
              Project Store
            </Link>
          </div>

          <nav className="flex items-center gap-6" aria-label="Primary navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/health" className={navLinkClass}>
              System Health
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[var(--container-max)] flex-1 px-4 py-8 sm:px-6">
        <Outlet />
      </main>

      <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-[var(--container-max)] px-4 py-4 text-xs text-[var(--color-text-muted)] sm:px-6">
          Project Store — early development build.
        </div>
      </footer>
    </div>
  );
}

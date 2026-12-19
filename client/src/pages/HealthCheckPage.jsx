import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../lib/api.js';

function StatusBadge({ tone, label }) {
  const styles = {
    ok: 'bg-[var(--color-status-ok-bg)] text-[var(--color-status-ok-text)]',
    warn: 'bg-[var(--color-status-warn-bg)] text-[var(--color-status-warn-text)]',
    error: 'bg-[var(--color-status-err-bg)] text-[var(--color-status-err-text)]',
  };

  return (
    <span
      className={`inline-flex items-center rounded-[var(--radius-sm)] px-2.5 py-0.5 text-xs font-medium ${styles[tone]}`}
    >
      {label}
    </span>
  );
}

export function HealthCheckPage() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [checkCount, setCheckCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchHealth() {
      try {
        const response = await apiRequest('/health');
        if (!cancelled) {
          setHealth(response.data);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setHealth(null);
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchHealth();
    return () => {
      cancelled = true;
    };
  }, [checkCount]);

  const handleRecheck = useCallback(() => {
    setLoading(true);
    setError(null);
    setCheckCount((count) => count + 1);
  }, []);

  const dbTone = health?.database?.ready
    ? 'ok'
    : health?.database?.configured
      ? 'error'
      : 'warn';

  return (
    <section className="max-w-2xl space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            System Health Check
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Checks connectivity between the React client, Express API, and MongoDB.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRecheck}
          disabled={loading}
          className="rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-1.5 text-sm font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-subtle)] disabled:opacity-50"
        >
          {loading ? 'Checking...' : 'Re-check'}
        </button>
      </div>

      {loading && !health && !error && (
        <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text-secondary)]">
          Querying <code>/api/health</code>...
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-status-err-bg)] p-4 text-sm text-[var(--color-status-err-text)]"
        >
          <p className="font-medium">Backend unreachable</p>
          <p className="mt-1">{error}</p>
        </div>
      )}

      {health && (
        <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]">
          <div className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm font-medium text-[var(--color-text-primary)]">Express Server</p>
              <p className="text-xs text-[var(--color-text-muted)]">
                Environment: {health.server.environment}
              </p>
            </div>
            <StatusBadge
              tone={health.server.ready ? 'ok' : 'error'}
              label={health.server.ready ? 'Online' : 'Offline'}
            />
          </div>

          <div className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm font-medium text-[var(--color-text-primary)]">
                MongoDB Database
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">
                State: <code>{health.database.state}</code>
                {health.database.detail ? ` — ${health.database.detail}` : ''}
              </p>
            </div>
            <StatusBadge
              tone={dbTone}
              label={
                health.database.ready
                  ? 'Connected'
                  : health.database.configured
                    ? 'Disconnected'
                    : 'Not Configured'
              }
            />
          </div>

          <div className="flex items-center justify-between p-4 text-xs text-[var(--color-text-muted)]">
            <span>Overall status: {health.status}</span>
            <span>Checked at {new Date(health.timestamp).toLocaleTimeString()}</span>
          </div>
        </div>
      )}
    </section>
  );
}

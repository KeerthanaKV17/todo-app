import React from 'react';
import { useTodos } from '../../hooks/useTodos';
import { useFilters } from '../../context/FiltersContext';

export default function StatsBar() {
  const { queryFilters } = useFilters();
  const { data } = useTodos(queryFilters);
  const stats = data?.stats;

  if (!stats) return null;

  const pct = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <div className="stats-bar">
        <div className="stat-card">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: 'var(--text)' }}>{stats.pending}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: '#10b981' }}>{stats.completed}</span>
          <span className="stat-label">Done</span>
        </div>
        <div className="stat-card">
          <span className="stat-value" style={{ color: stats.overdue ? '#ef4444' : 'var(--text-tertiary)' }}>
            {stats.overdue}
          </span>
          <span className="stat-label">Overdue</span>
        </div>
      </div>

      {/* Completion progress */}
      {stats.total > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem', marginTop: '.5rem' }}>
          <div className="progress-track" style={{ flex: 1 }}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span style={{ fontSize: '.75rem', color: 'var(--text-secondary)', fontWeight: 600, minWidth: '2.5rem', textAlign: 'right' }}>
            {pct}%
          </span>
        </div>
      )}
    </div>
  );
}

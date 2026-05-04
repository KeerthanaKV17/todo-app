import React from 'react';

function SkeletonItem() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '.75rem',
      padding: '.8rem 1rem',
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
    }}>
      <div className="skeleton" style={{ width: 18, height: 18, borderRadius: '50%', flexShrink: 0 }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
        <div className="skeleton" style={{ height: 14, width: `${Math.random() * 30 + 50}%` }} />
        <div className="skeleton" style={{ height: 11, width: `${Math.random() * 20 + 25}%` }} />
      </div>
    </div>
  );
}

export default function TodoSkeleton({ count = 4 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
      {Array.from({ length: count }).map((_, i) => <SkeletonItem key={i} />)}
    </div>
  );
}

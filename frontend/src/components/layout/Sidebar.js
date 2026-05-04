import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useFilters } from '../../context/FiltersContext';
import { CATEGORIES, CATEGORY_ICONS } from '../../utils/helpers';
import { useTodos } from '../../hooks/useTodos';

export default function Sidebar() {
  const { dark, toggle } = useTheme();
  const { filters, set, reset } = useFilters();
  const { data } = useTodos({});
  const todos = data?.data || [];

  const categoryCounts = CATEGORIES.reduce((acc, c) => {
    acc[c] = todos.filter(t => t.category === c).length;
    return acc;
  }, {});

  function navCat(cat) {
    if (filters.category === cat) { set('category', ''); }
    else { set('category', cat); }
  }

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div style={{ padding: '.5rem .75rem 1.25rem', borderBottom: '1px solid var(--border)', marginBottom: '.5rem' }}>
        {/* <h1 style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-.03em' }}>
          ✓ todo
        </h1>
        <p style={{ fontSize: '.72rem', color: 'var(--text-tertiary)', marginTop: '.1rem' }}>
          {todos.filter(t => !t.completed).length} tasks remaining
        </p> */}

        <h1 style={{ fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-.03em' }}>
          My Companion
        </h1>
        <p style={{ fontSize: '.72rem', color: 'var(--text-tertiary)', marginTop: '.1rem' }}>
          {todos.filter(t => !t.completed).length} tasks remaining
        </p>
      </div>

      {/* All tasks */}
      <button
        className={`nav-item ${!filters.category && filters.completed === undefined ? 'active' : ''}`}
        onClick={reset}
      >
        <span>📋</span>
        <span style={{ flex: 1 }}>All tasks</span>
        <span style={{ fontSize: '.72rem', color: 'var(--text-tertiary)' }}>{todos.length}</span>
      </button>

      <button
        className={`nav-item ${filters.completed === false ? 'active' : ''}`}
        onClick={() => set('completed', filters.completed === false ? undefined : false)}
      >
        <span>⏳</span>
        <span style={{ flex: 1 }}>Active</span>
        <span style={{ fontSize: '.72rem', color: 'var(--text-tertiary)' }}>
          {todos.filter(t => !t.completed).length}
        </span>
      </button>

      <button
        className={`nav-item ${filters.completed === true ? 'active' : ''}`}
        onClick={() => set('completed', filters.completed === true ? undefined : true)}
      >
        <span>✓</span>
        <span style={{ flex: 1 }}>Completed</span>
        <span style={{ fontSize: '.72rem', color: 'var(--text-tertiary)' }}>
          {todos.filter(t => t.completed).length}
        </span>
      </button>

      {/* Overdue shortcut */}
      <button
        className={`nav-item`}
        onClick={() => {
          const now = new Date().toISOString();
          set('completed', false);
          set('dueTo', now);
        }}
        style={{ color: 'var(--priority-urgent)' }}
      >
        <span>🔴</span>
        <span style={{ flex: 1 }}>Overdue</span>
        <span style={{ fontSize: '.72rem' }}>
          {todos.filter(t => !t.completed && t.due_date && new Date(t.due_date) < new Date()).length}
        </span>
      </button>

      {/* Divider */}
      <div style={{ height: 1, background: 'var(--border)', margin: '.5rem 0' }} />

      {/* Categories */}
      <p style={{ fontSize: '.68rem', fontWeight: 700, letterSpacing: '.08em', color: 'var(--text-tertiary)', padding: '.25rem .75rem', textTransform: 'uppercase' }}>
        Categories
      </p>
      {CATEGORIES.map(cat => (
        <button
          key={cat}
          className={`nav-item ${filters.category === cat ? 'active' : ''}`}
          onClick={() => navCat(cat)}
        >
          <span>{CATEGORY_ICONS[cat]}</span>
          {/* <span style={{ flex: 1, textTransform: 'capitalize' }}>{cat}</span> */}
          <span style={{ flex: 1, textTransform: 'capitalize', textAlign: 'left' }}>{cat}</span>
          <span style={{ fontSize: '.72rem', color: 'var(--text-tertiary)' }}>{categoryCounts[cat] || 0}</span>
        </button>
      ))}

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Dark mode toggle */}
      <button
        className="nav-item"
        onClick={toggle}
        style={{ marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '.75rem' }}
      >
        <span>{dark ? '☀️' : '🌙'}</span>
        <span>{dark ? 'Light mode' : 'Dark mode'}</span>
      </button>
    </aside>
  );
}

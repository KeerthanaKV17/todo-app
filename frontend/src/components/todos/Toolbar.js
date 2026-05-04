import React from 'react';
import { useFilters } from '../../context/FiltersContext';
import { useUndoRedo } from '../../context/UndoRedoContext';
import { useBulkDelete } from '../../hooks/useTodos';
import { PRIORITIES, CATEGORIES, PRIORITY_CONFIG, CATEGORY_ICONS } from '../../utils/helpers';

export default function Toolbar({ view, setView }) {
  const { filters, set, reset } = useFilters();
  const { undo, redo, canUndo, canRedo } = useUndoRedo();
  const { mutate: bulkDelete } = useBulkDelete();

  const hasActiveFilters = filters.search || filters.priority || filters.category || filters.completed !== undefined;

  return (
    <div>
      {/* View switcher + undo/redo */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.75rem' }}>
        <div className="view-tabs">
          {['list', 'calendar'].map(v => (
            <button key={v} className={`view-tab ${view === v ? 'active' : ''}`} onClick={() => setView(v)}>
              {v === 'list' ? '≡ List' : '📅 Calendar'}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '.25rem', alignItems: 'center' }}>
          <button
            className="btn-icon"
            onClick={undo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            style={{ opacity: canUndo ? 1 : .35 }}
          >
            ↩
          </button>
          <button
            className="btn-icon"
            onClick={redo}
            disabled={!canRedo}
            title="Redo (Ctrl+Y)"
            style={{ opacity: canRedo ? 1 : .35 }}
          >
            ↪
          </button>
          <button
            className="btn btn-ghost"
            style={{ fontSize: '.8rem' }}
            onClick={() => bulkDelete([])}
            title="Clear all completed tasks"
          >
            Clear done
          </button>
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="toolbar">
        {/* Search */}
        <div className="search-wrap">
          <span className="icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            className="input input-search"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={e => set('search', e.target.value)}
          />
        </div>

        {/* Priority filter */}
        <select className="select" value={filters.priority} onChange={e => set('priority', e.target.value)}>
          <option value="">All priorities</option>
          {PRIORITIES.map(p => (
            <option key={p} value={p}>{PRIORITY_CONFIG[p].label}</option>
          ))}
        </select>

        {/* Category filter */}
        <select className="select" value={filters.category} onChange={e => set('category', e.target.value)}>
          <option value="">All categories</option>
          {/* {CATEGORIES.map(c => (
            <option key={c} value={c}>{CATEGORY_ICONS[c]} {c}</option>
          ))} */}
          {CATEGORIES.map(c => (
            <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
          ))}

        </select>

        {/* Completion filter */}
        <select
          className="select"
          value={filters.completed === undefined ? '' : String(filters.completed)}
          onChange={e => set('completed', e.target.value === '' ? undefined : e.target.value === 'true')}
        >
          <option value="">All tasks</option>
          <option value="false">Active</option>
          <option value="true">Completed</option>
        </select>

        {/* Sort */}
        <select className="select" value={filters.sortBy} onChange={e => set('sortBy', e.target.value)}>
          <option value="position">Manual order</option>
          <option value="created_at">Date created</option>
          <option value="due_date">Due date</option>
          <option value="priority">Priority</option>
          <option value="title">Title</option>
        </select>

        {/* Reset */}
        {hasActiveFilters && (
          <button className="btn btn-ghost" onClick={reset} style={{ color: 'var(--text-tertiary)', fontSize: '.8rem' }}>
            ✕ Reset
          </button>
        )}
      </div>
    </div>
  );
}

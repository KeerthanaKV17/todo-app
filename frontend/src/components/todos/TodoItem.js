import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useToggleTodo, useDeleteTodo } from '../../hooks/useTodos';
import { PRIORITY_CONFIG, CATEGORY_ICONS, formatDueDate, dueDateStatus, cn } from '../../utils/helpers';

const DUE_COLORS = {
  overdue: '#ef4444',
  today: '#f97316',
  tomorrow: '#f59e0b',
  soon: '#10b981',
  upcoming: 'var(--text-tertiary)',
};

export default function TodoItem({ todo, onEdit }) {
  const { mutate: toggle } = useToggleTodo();
  const { mutate: deleteTodo, isPending: deleting } = useDeleteTodo();
  const [showActions, setShowActions] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  const {
    attributes, listeners, setNodeRef,
    transform, transition, isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const priorityCfg = PRIORITY_CONFIG[todo.priority] || {};
  const dueFmt = formatDueDate(todo.due_date);
  const dueStatus = dueDateStatus(todo.due_date, todo.completed);

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className={cn('todo-item', todo.completed && 'completed', isDragging && 'dragging')}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
      >
        {/* Color accent bar */}
        {todo.color && (
          <div className="color-bar" style={{ background: todo.color }} />
        )}

        {/* Drag handle */}
        <span
          className="drag-handle"
          {...attributes}
          {...listeners}
          title="Drag to reorder"
          style={{ opacity: showActions ? 1 : 0 }}
        >
          <GripIcon />
        </span>

        {/* Checkbox */}
        <button
          className={cn('checkbox', todo.completed && 'checked')}
          onClick={() => toggle(todo.id)}
          title={todo.completed ? 'Mark incomplete' : 'Mark complete'}
        />

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Title row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', flexWrap: 'wrap' }}>
            <span
              className="todo-title"
              onClick={() => setShowDetail(true)}
              style={{
                fontSize: '.9rem',
                fontWeight: 500,
                color: 'var(--text)',
                wordBreak: 'break-word',
                cursor: 'pointer',
              }}
            >
              {todo.title}
            </span>
            <span
              className="priority-dot"
              style={{ background: priorityCfg.color }}
              title={priorityCfg.label}
            />
          </div>

          {/* Description — truncated in list view */}
          {todo.description && (
            <p style={{
              fontSize: '.78rem',
              color: 'var(--text-secondary)',
              marginTop: '.2rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}>
              {todo.description}
            </p>
          )}

          {/* Meta row */}
          <div style={{ display: 'flex', gap: '.5rem', marginTop: '.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
            {todo.category && (
              <span className="badge">
                {CATEGORY_ICONS[todo.category] || '📋'} {todo.category}
              </span>
            )}

            {dueFmt && (
              <span
                className="badge"
                style={{ color: DUE_COLORS[dueStatus] || 'var(--text-secondary)', background: 'transparent', paddingLeft: 0 }}
              >
                📅 {dueFmt}
                {dueStatus === 'overdue' && ' (overdue)'}
              </span>
            )}

            {todo.tags?.slice(0, 2).map(tag => (
              <span key={tag} className="tag-chip">#{tag}</span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div
          style={{
            display: 'flex',
            gap: '.15rem',
            opacity: showActions ? 1 : 0,
            transition: 'opacity 160ms',
            flexShrink: 0,
          }}
        >
          <button className="btn-icon" onClick={() => setShowDetail(true)} title="View details">
            <EyeIcon />
          </button>
          <button className="btn-icon" onClick={() => onEdit(todo)} title="Edit">
            <PencilIcon />
          </button>
          <button
            className="btn-icon btn-danger"
            onClick={() => deleteTodo(todo.id)}
            disabled={deleting}
            title="Delete"
          >
            {deleting ? <span className="spinner" style={{ width: 14, height: 14 }} /> : <TrashIcon />}
          </button>
        </div>
      </div>

      {/* ── Detail Modal ───────────────────────────────────────────── */}
      {showDetail && (
        <div className="overlay" onClick={() => setShowDetail(false)}>
          <div className="dialog" style={{ maxWidth: 460 }} onClick={e => e.stopPropagation()}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 600, flex: 1, paddingRight: '1rem', wordBreak: 'break-word', lineHeight: 1.4 }}>
                {todo.title}
              </h2>
              <button className="btn-icon" onClick={() => setShowDetail(false)} style={{ flexShrink: 0 }}>
                <CloseIcon />
              </button>
            </div>

            {/* Description */}
            <p style={{
              fontSize: '.85rem',
              color: 'var(--text-secondary)',
              marginBottom: '1.25rem',
              lineHeight: 1.6,
              padding: '.75rem',
              background: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-sm)',
              minHeight: '2.5rem',
            }}>
              {todo.description
                ? todo.description
                : <span style={{ color: 'var(--text-tertiary)', fontStyle: 'italic' }}>No description</span>
              }
            </p>

            {/* Meta rows */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '.65rem' }}>

              {/* Status */}
              <DetailRow label="Status">
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '.35rem',
                  fontSize: '.8rem', fontWeight: 500,
                  color: todo.completed ? '#10b981' : 'var(--text-secondary)',
                }}>
                  <span style={{
                    width: 7, height: 7, borderRadius: '50%',
                    background: todo.completed ? '#10b981' : 'var(--text-tertiary)',
                    display: 'inline-block', flexShrink: 0,
                  }} />
                  {todo.completed ? 'Completed' : 'Active'}
                </span>
              </DetailRow>

              {/* Priority */}
              <DetailRow label="Priority">
                <span style={{
                  fontSize: '.8rem', fontWeight: 600,
                  color: priorityCfg.color || 'var(--text-secondary)',
                  textTransform: 'capitalize',
                }}>
                  {todo.priority || '—'}
                </span>
              </DetailRow>

              {/* Due date */}
              {todo.due_date && (
                <DetailRow label="Due date">
                  <span style={{
                    fontSize: '.8rem',
                    color: DUE_COLORS[dueStatus] || 'var(--text-secondary)',
                  }}>
                    📅 {dueFmt}
                    {dueStatus === 'overdue' && (
                      <span style={{ color: '#ef4444', marginLeft: '.3rem', fontWeight: 600 }}>(overdue)</span>
                    )}
                  </span>
                </DetailRow>
              )}

              {/* Category */}
              {todo.category && (
                <DetailRow label="Category">
                  <span className="badge" style={{ textTransform: 'capitalize' }}>
                    {CATEGORY_ICONS[todo.category] || '📋'} {todo.category}
                  </span>
                </DetailRow>
              )}

              {/* Color */}
              {todo.color && (
                <DetailRow label="Color">
                  <span style={{
                    display: 'inline-block',
                    width: 16, height: 16,
                    borderRadius: '50%',
                    background: todo.color,
                    border: '1.5px solid var(--border)',
                    flexShrink: 0,
                  }} />
                </DetailRow>
              )}

              {/* Tags */}
              {todo.tags?.length > 0 && (
                <DetailRow label="Tags">
                  <div style={{ display: 'flex', gap: '.35rem', flexWrap: 'wrap' }}>
                    {todo.tags.map(tag => (
                      <span key={tag} className="tag-chip">#{tag}</span>
                    ))}
                  </div>
                </DetailRow>
              )}

            </div>

            {/* Footer */}
            <div style={{
              marginTop: '1.25rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <button
                className="btn btn-ghost"
                style={{ fontSize: '.85rem' }}
                onClick={() => { setShowDetail(false); onEdit(todo); }}
              >
                Edit task
              </button>
              <button
                className="btn btn-ghost"
                style={{ fontSize: '.85rem' }}
                onClick={() => setShowDetail(false)}
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

/* ── Detail row helper ────────────────────────────────────────────── */
function DetailRow({ label, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
      <span style={{
        fontSize: '.72rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '.04em',
        color: 'var(--text-tertiary)',
        minWidth: 68,
        flexShrink: 0,
      }}>
        {label}
      </span>
      {children}
    </div>
  );
}

/* ── Inline SVG icons ─────────────────────────────────────────────── */
const GripIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="4.5" cy="3.5" r="1" fill="currentColor" />
    <circle cx="9.5" cy="3.5" r="1" fill="currentColor" />
    <circle cx="4.5" cy="7" r="1" fill="currentColor" />
    <circle cx="9.5" cy="7" r="1" fill="currentColor" />
    <circle cx="4.5" cy="10.5" r="1" fill="currentColor" />
    <circle cx="9.5" cy="10.5" r="1" fill="currentColor" />
  </svg>
);

const EyeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const PencilIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
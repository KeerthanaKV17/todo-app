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

  const {
    attributes, listeners, setNodeRef,
    transform, transition, isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };

  const priorityCfg = PRIORITY_CONFIG[todo.priority];
  const dueFmt = formatDueDate(todo.due_date);
  const dueStatus = dueDateStatus(todo.due_date, todo.completed);

  return (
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', flexWrap: 'wrap' }}>
          <span
            style={{
              fontSize: '.9rem',
              fontWeight: 500,
              textDecoration: todo.completed ? 'line-through' : 'none',
              color: 'var(--text)',
              wordBreak: 'break-word',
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

        {todo.description && (
          <p style={{ fontSize: '.78rem', color: 'var(--text-secondary)', marginTop: '.2rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {todo.description}
          </p>
        )}

        <div style={{ display: 'flex', gap: '.5rem', marginTop: '.35rem', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Category */}
          <span className="badge">
            {CATEGORY_ICONS[todo.category] || '📋'} {todo.category}
          </span>

          {/* Due date */}
          {dueFmt && (
            <span
              className="badge"
              style={{ color: DUE_COLORS[dueStatus] || 'var(--text-secondary)', background: 'transparent', paddingLeft: 0 }}
            >
              📅 {dueFmt}
              {dueStatus === 'overdue' && ' (overdue)'}
            </span>
          )}

          {/* Tags */}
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
  );
}

/* ── Inline SVG icons ─────────────────────────────────────────────── */
const GripIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="4.5" cy="3.5" r="1" fill="currentColor"/>
    <circle cx="9.5" cy="3.5" r="1" fill="currentColor"/>
    <circle cx="4.5" cy="7" r="1" fill="currentColor"/>
    <circle cx="9.5" cy="7" r="1" fill="currentColor"/>
    <circle cx="4.5" cy="10.5" r="1" fill="currentColor"/>
    <circle cx="9.5" cy="10.5" r="1" fill="currentColor"/>
  </svg>
);

const PencilIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);

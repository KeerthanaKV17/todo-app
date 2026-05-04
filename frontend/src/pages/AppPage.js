import React, { useState, useCallback, useEffect } from 'react';
import TodoList from '../components/todos/TodoList';
import TodoForm from '../components/todos/TodoForm';
import QuickAdd from '../components/todos/QuickAdd';
import Toolbar from '../components/todos/Toolbar';
import StatsBar from '../components/todos/StatsBar';
import CalendarView from '../components/calendar/CalendarView';
import { useUndoRedo } from '../context/UndoRedoContext';

export default function AppPage() {
  const [editingTodo, setEditingTodo] = useState(undefined); // undefined=closed, null=new, obj=edit
  const [view, setView] = useState('list');
  const { undo, redo, canUndo, canRedo } = useUndoRedo();

  // Keyboard shortcuts
  useEffect(() => {
    function handler(e) {
      // Ctrl/Cmd + Z → undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        if (canUndo) undo();
      }
      // Ctrl/Cmd + Y or Ctrl+Shift+Z → redo
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        if (canRedo) redo();
      }
      // N → new task (when no input focused)
      if (e.key === 'n' && document.activeElement.tagName === 'BODY') {
        setEditingTodo(null);
      }
    }
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [undo, redo, canUndo, canRedo]);

  const handleEdit = useCallback((todo) => setEditingTodo(todo), []);
  const handleClose = useCallback(() => setEditingTodo(undefined), []);

  return (
    <main className="main">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1.5rem' }}>
        <div>
          <h1>My tasks</h1>
          <p style={{ fontSize: '.8rem', color: 'var(--text-tertiary)', marginTop: '.15rem' }}>
            Press <kbd style={{ fontFamily: 'var(--font-mono)', background: 'var(--bg-secondary)', padding: '.1rem .3rem', borderRadius: 4, fontSize: '.7rem' }}>N</kbd> to add a task
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setEditingTodo(null)}>
          + New task
        </button>
      </div>

      {/* Stats */}
      <StatsBar />

      {/* Toolbar (filters + view switcher) */}
      <Toolbar view={view} setView={setView} />

      {/* Quick add */}
      {view === 'list' && <QuickAdd onOpenForm={setEditingTodo} />}

      {/* Main content */}
      {view === 'list' ? (
        <TodoList onEdit={handleEdit} />
      ) : (
        <CalendarView />
      )}

      {/* Modal form */}
      {editingTodo !== undefined && (
        <TodoForm todo={editingTodo} onClose={handleClose} />
      )}
    </main>
  );
}

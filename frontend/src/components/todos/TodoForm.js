import React, { useState, useEffect, useRef } from 'react';
import { useCreateTodo, useUpdateTodo } from '../../hooks/useTodos';
import { PRIORITIES, CATEGORIES, PRIORITY_CONFIG, CATEGORY_ICONS } from '../../utils/helpers';
import { format } from 'date-fns';

const COLOR_OPTS = ['#6366f1', '#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#f97316', '#ec4899', null];

export default function TodoForm({ todo, onClose }) {
  const isEdit = !!todo?.id;
  const { mutate: create, isPending: creating } = useCreateTodo();
  const { mutate: update, isPending: updating } = useUpdateTodo();
  const titleRef = useRef(null);

  const [form, setForm] = useState({
    title: '', description: '', priority: 'medium',
    category: 'general', due_date: '', color: null, tags: [],
  });
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (todo) {
      setForm({
        title: todo.title || '',
        description: todo.description || '',
        priority: todo.priority || 'medium',
        category: todo.category || 'general',
        due_date: todo.due_date ? format(new Date(todo.due_date), "yyyy-MM-dd'T'HH:mm") : '',
        color: todo.color || null,
        tags: todo.tags || [],
      });
    }
    setTimeout(() => titleRef.current?.focus(), 80);
  }, [todo]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  function set(key, value) {
    setForm(f => ({ ...f, [key]: value }));
  }

  function addTag(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const tag = tagInput.trim().replace(/^#/, '');
      if (tag && !form.tags.includes(tag)) {
        set('tags', [...form.tags, tag]);
      }
      setTagInput('');
    }
  }

  function removeTag(tag) {
    set('tags', form.tags.filter(t => t !== tag));
  }

  function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;

    const payload = {
      ...form,
      due_date: form.due_date ? new Date(form.due_date).toISOString() : null,
    };

    if (isEdit) {
      update({ id: todo.id, ...payload }, { onSuccess: onClose });
    } else {
      create(payload, { onSuccess: onClose });
    }
  }

  const isPending = creating || updating;

  return (
    <div className="overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dialog">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2>{isEdit ? 'Edit task' : 'New task'}</h2>
          <button className="btn-icon" onClick={onClose}>✕</button>
        </div>

        <form className="todo-form" onSubmit={submit}>
          {/* Title */}
          <div>
            <label className="form-label">Title *</label>
            <input
              ref={titleRef}
              className="input"
              placeholder="What needs to be done?"
              value={form.title}
              onChange={e => set('title', e.target.value)}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="form-label">Description</label>
            <textarea
              className="input"
              placeholder="Add details..."
              rows={2}
              value={form.description}
              onChange={e => set('description', e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div className="form-row">
            {/* Priority */}
            <div>
              <label className="form-label">Priority</label>
              <select className="select" style={{ width: '100%' }} value={form.priority} onChange={e => set('priority', e.target.value)}>
                {PRIORITIES.map(p => (
                  <option key={p} value={p}>
                    {PRIORITY_CONFIG[p].dot} {PRIORITY_CONFIG[p].label}
                  </option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="form-label">Category</label>
              <select className="select" style={{ width: '100%' }} value={form.category} onChange={e => set('category', e.target.value)}>

                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Due date */}
          <div>
            <label className="form-label">Due date</label>
            <input
              type="datetime-local"
              className="input"
              value={form.due_date}
              onChange={e => set('due_date', e.target.value)}
            />
          </div>

          {/* Tags */}
          <div>
            <label className="form-label">Tags</label>
            <div className="tags-wrap" style={{ marginBottom: form.tags.length ? '.4rem' : 0 }}>
              {form.tags.map(tag => (
                <span key={tag} className="tag-chip">
                  #{tag}
                  <button type="button" onClick={() => removeTag(tag)} style={{ marginLeft: '.2rem', opacity: .6 }}>✕</button>
                </span>
              ))}
            </div>
            <input
              className="input"
              placeholder="Add tag, press Enter"
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={addTag}
            />
          </div>

          {/* Color */}
          <div>
            <label className="form-label">Accent color</label>
            <div style={{ display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
              {COLOR_OPTS.map((c, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => set('color', c)}
                  title={c || 'None'}
                  style={{
                    width: 24, height: 24,
                    borderRadius: '50%',
                    background: c || 'var(--bg-secondary)',
                    border: form.color === c ? '2px solid var(--border-focus)' : '1.5px solid var(--border)',
                    transform: form.color === c ? 'scale(1.25)' : 'scale(1)',
                    transition: 'transform 160ms',
                    cursor: 'pointer',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Submit */}
          <div style={{ display: 'flex', gap: '.5rem', justifyContent: 'flex-end', marginTop: '.25rem' }}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={isPending || !form.title.trim()}>
              {isPending ? <span className="spinner" /> : null}
              {isEdit ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

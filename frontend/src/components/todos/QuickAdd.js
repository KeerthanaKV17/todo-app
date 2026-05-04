import React, { useState, useRef } from 'react';
import { useCreateTodo } from '../../hooks/useTodos';

export default function QuickAdd({ onOpenForm }) {
  const [value, setValue] = useState('');
  const { mutate: create, isPending } = useCreateTodo();
  const inputRef = useRef(null);

  function submit(e) {
    e.preventDefault();
    const title = value.trim();
    if (!title) { onOpenForm(null); return; }
    create({ title }, { onSuccess: () => { setValue(''); inputRef.current?.focus(); } });
  }

  return (
    <form className="quick-add" onSubmit={submit}>
      <span style={{ color: 'var(--text-tertiary)', flexShrink: 0 }}>+</span>
      <input
        ref={inputRef}
        placeholder="Add task… or click for details"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Escape') { setValue(''); inputRef.current?.blur(); }
        }}
      />
      {value ? (
        <button type="submit" className="btn btn-primary" style={{ fontSize: '.8rem', padding: '.3rem .7rem' }} disabled={isPending}>
          {isPending ? <span className="spinner" style={{ width: 12, height: 12 }} /> : 'Add'}
        </button>
      ) : (
        <button type="button" className="btn btn-ghost" style={{ fontSize: '.8rem', padding: '.3rem .7rem' }} onClick={() => onOpenForm(null)}>
          Details
        </button>
      )}
    </form>
  );
}

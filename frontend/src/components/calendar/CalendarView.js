import React, { useState } from 'react';
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, format, addMonths, subMonths,
  addWeeks, subWeeks, isToday, isSameDay, isWithinInterval,
} from 'date-fns';
import { useTodos } from '../../hooks/useTodos';

export default function CalendarView() {
  const [current, setCurrent] = useState(new Date());
  const [mode, setMode] = useState('month'); // month | week | day
  const { data } = useTodos({});
  const todos = data?.data || [];

  // Filter todos that have a due date
  const withDue = todos.filter(t => t.due_date);

  function todosForDay(day) {
    return withDue.filter(t => isSameDay(new Date(t.due_date), day));
  }

  // ── Month view ───────────────────────────────────────────────────────
  function MonthView() {
    const monthStart = startOfMonth(current);
    const monthEnd = endOfMonth(current);
    const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    const days = eachDayOfInterval({ start: calStart, end: calEnd });

    return (
      <>
        {/* Day headers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 1, marginBottom: 4 }}>
          {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
            <div key={d} style={{ textAlign: 'center', fontSize: '.72rem', fontWeight: 600, color: 'var(--text-tertiary)', padding: '.4rem 0' }}>
              {d}
            </div>
          ))}
        </div>
        <div className="calendar-grid">
          {days.map(day => {
            const dayTodos = todosForDay(day);
            const inMonth = day.getMonth() === current.getMonth();
            return (
              <div
                key={day.toISOString()}
                className={`calendar-cell${isToday(day) ? ' today' : ''}${!inMonth ? ' other-month' : ''}`}
              >
                <span className={`cal-day-num${isToday(day) ? ' today' : ''}`}>
                  {format(day, 'd')}
                </span>
                {dayTodos.slice(0, 3).map(t => (
                  <div
                    key={t.id}
                    className="cal-todo-pill"
                    style={{ background: t.color ? `${t.color}22` : undefined, borderLeft: t.color ? `3px solid ${t.color}` : undefined }}
                    title={t.title}
                  >
                    {t.completed ? '✓ ' : ''}{t.title}
                  </div>
                ))}
                {dayTodos.length > 3 && (
                  <div style={{ fontSize: '.65rem', color: 'var(--text-tertiary)', marginTop: '.15rem' }}>
                    +{dayTodos.length - 3} more
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </>
    );
  }

  // ── Week view ────────────────────────────────────────────────────────
  function WeekView() {
    const weekStart = startOfWeek(current, { weekStartsOn: 0 });
    const weekEnd = endOfWeek(current, { weekStartsOn: 0 });
    const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: '.5rem' }}>
        {days.map(day => {
          const dayTodos = todosForDay(day);
          return (
            <div key={day.toISOString()} className="card" style={{ padding: '.75rem', minHeight: 160 }}>
              <div style={{
                fontSize: '.75rem', fontWeight: 700, marginBottom: '.5rem',
                color: isToday(day) ? 'var(--accent)' : 'var(--text-secondary)',
              }}>
                <div>{format(day, 'EEE').toUpperCase()}</div>
                <div style={{ fontSize: '1.1rem', color: isToday(day) ? 'var(--accent)' : 'var(--text)' }}>
                  {format(day, 'd')}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.2rem' }}>
                {dayTodos.map(t => (
                  <div
                    key={t.id}
                    className="cal-todo-pill"
                    style={{ background: t.color ? `${t.color}22` : undefined }}
                    title={t.title}
                  >
                    {t.title}
                  </div>
                ))}
                {dayTodos.length === 0 && (
                  <span style={{ fontSize: '.7rem', color: 'var(--text-tertiary)' }}>—</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // ── Day view ─────────────────────────────────────────────────────────
  function DayView() {
    const dayTodos = todosForDay(current);
    return (
      <div className="card" style={{ padding: '1.5rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>{format(current, 'EEEE, MMMM d')}</h2>
        {dayTodos.length === 0 ? (
          <div className="empty" style={{ padding: '2rem' }}>
            <span>📅</span>
            <p>No tasks due today</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
            {dayTodos.map(t => (
              <div key={t.id} className="todo-item" style={{ cursor: 'default' }}>
                <div className={`checkbox ${t.completed ? 'checked' : ''}`} />
                <span style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>{t.title}</span>
                <span className="badge" style={{ marginLeft: 'auto' }}>{t.priority}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ── Navigation helpers ────────────────────────────────────────────────
  function prev() {
    if (mode === 'month') setCurrent(d => subMonths(d, 1));
    else if (mode === 'week') setCurrent(d => subWeeks(d, 1));
    else setCurrent(d => { const n = new Date(d); n.setDate(n.getDate() - 1); return n; });
  }

  function next() {
    if (mode === 'month') setCurrent(d => addMonths(d, 1));
    else if (mode === 'week') setCurrent(d => addWeeks(d, 1));
    else setCurrent(d => { const n = new Date(d); n.setDate(n.getDate() + 1); return n; });
  }

  function navLabel() {
    if (mode === 'month') return format(current, 'MMMM yyyy');
    if (mode === 'week') {
      const s = startOfWeek(current, { weekStartsOn: 0 });
      const e = endOfWeek(current, { weekStartsOn: 0 });
      return `${format(s, 'MMM d')} – ${format(e, 'MMM d, yyyy')}`;
    }
    return format(current, 'EEEE, MMM d, yyyy');
  }

  return (
    <div>
      {/* Calendar header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
          <button className="btn-icon" onClick={prev}>‹</button>
          <h2 style={{ fontSize: '1rem', minWidth: '14rem', textAlign: 'center' }}>{navLabel()}</h2>
          <button className="btn-icon" onClick={next}>›</button>
          <button className="btn btn-ghost" style={{ fontSize: '.8rem' }} onClick={() => setCurrent(new Date())}>
            Today
          </button>
        </div>

        <div className="view-tabs">
          {['month', 'week', 'day'].map(m => (
            <button key={m} className={`view-tab ${mode === m ? 'active' : ''}`} onClick={() => setMode(m)}>
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {mode === 'month' && <MonthView />}
      {mode === 'week' && <WeekView />}
      {mode === 'day' && <DayView />}
    </div>
  );
}

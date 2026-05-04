// // import React, { useState } from 'react';
// // import {
// //   startOfMonth, endOfMonth, startOfWeek, endOfWeek,
// //   eachDayOfInterval, format, addMonths, subMonths,
// //   addWeeks, subWeeks, isToday, isSameDay, isWithinInterval,
// // } from 'date-fns';
// // import { useTodos } from '../../hooks/useTodos';

// // export default function CalendarView() {
// //   const [current, setCurrent] = useState(new Date());
// //   const [mode, setMode] = useState('month'); // month | week | day
// //   const { data } = useTodos({});
// //   const todos = data?.data || [];

// //   // Filter todos that have a due date
// //   const withDue = todos.filter(t => t.due_date);

// //   function todosForDay(day) {
// //     return withDue.filter(t => isSameDay(new Date(t.due_date), day));
// //   }

// //   // ── Month view ───────────────────────────────────────────────────────
// //   function MonthView() {
// //     const monthStart = startOfMonth(current);
// //     const monthEnd = endOfMonth(current);
// //     const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
// //     const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
// //     const days = eachDayOfInterval({ start: calStart, end: calEnd });

// //     return (
// //       <>
// //         {/* Day headers */}
// //         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 1, marginBottom: 4 }}>
// //           {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => (
// //             <div key={d} style={{ textAlign: 'center', fontSize: '.72rem', fontWeight: 600, color: 'var(--text-tertiary)', padding: '.4rem 0' }}>
// //               {d}
// //             </div>
// //           ))}
// //         </div>
// //         <div className="calendar-grid">
// //           {days.map(day => {
// //             const dayTodos = todosForDay(day);
// //             const inMonth = day.getMonth() === current.getMonth();
// //             return (
// //               <div
// //                 key={day.toISOString()}
// //                 className={`calendar-cell${isToday(day) ? ' today' : ''}${!inMonth ? ' other-month' : ''}`}
// //               >
// //                 <span className={`cal-day-num${isToday(day) ? ' today' : ''}`}>
// //                   {format(day, 'd')}
// //                 </span>
// //                 {dayTodos.slice(0, 3).map(t => (
// //                   <div
// //                     key={t.id}
// //                     className="cal-todo-pill"
// //                     style={{ background: t.color ? `${t.color}22` : undefined, borderLeft: t.color ? `3px solid ${t.color}` : undefined }}
// //                     title={t.title}
// //                   >
// //                     {t.completed ? '✓ ' : ''}{t.title}
// //                   </div>
// //                 ))}
// //                 {dayTodos.length > 3 && (
// //                   <div style={{ fontSize: '.65rem', color: 'var(--text-tertiary)', marginTop: '.15rem' }}>
// //                     +{dayTodos.length - 3} more
// //                   </div>
// //                 )}
// //               </div>
// //             );
// //           })}
// //         </div>
// //       </>
// //     );
// //   }

// //   // ── Week view ────────────────────────────────────────────────────────
// //   function WeekView() {
// //     const weekStart = startOfWeek(current, { weekStartsOn: 0 });
// //     const weekEnd = endOfWeek(current, { weekStartsOn: 0 });
// //     const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

// //     return (
// //       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: '.5rem' }}>
// //         {days.map(day => {
// //           const dayTodos = todosForDay(day);
// //           return (
// //             <div key={day.toISOString()} className="card" style={{ padding: '.75rem', minHeight: 160 }}>
// //               <div style={{
// //                 fontSize: '.75rem', fontWeight: 700, marginBottom: '.5rem',
// //                 color: isToday(day) ? 'var(--accent)' : 'var(--text-secondary)',
// //               }}>
// //                 <div>{format(day, 'EEE').toUpperCase()}</div>
// //                 <div style={{ fontSize: '1.1rem', color: isToday(day) ? 'var(--accent)' : 'var(--text)' }}>
// //                   {format(day, 'd')}
// //                 </div>
// //               </div>
// //               <div style={{ display: 'flex', flexDirection: 'column', gap: '.2rem' }}>
// //                 {dayTodos.map(t => (
// //                   <div
// //                     key={t.id}
// //                     className="cal-todo-pill"
// //                     style={{ background: t.color ? `${t.color}22` : undefined }}
// //                     title={t.title}
// //                   >
// //                     {t.title}
// //                   </div>
// //                 ))}
// //                 {dayTodos.length === 0 && (
// //                   <span style={{ fontSize: '.7rem', color: 'var(--text-tertiary)' }}>—</span>
// //                 )}
// //               </div>
// //             </div>
// //           );
// //         })}
// //       </div>
// //     );
// //   }

// //   // ── Day view ─────────────────────────────────────────────────────────
// //   function DayView() {
// //     const dayTodos = todosForDay(current);
// //     return (
// //       <div className="card" style={{ padding: '1.5rem' }}>
// //         <h2 style={{ marginBottom: '1rem' }}>{format(current, 'EEEE, MMMM d')}</h2>
// //         {dayTodos.length === 0 ? (
// //           <div className="empty" style={{ padding: '2rem' }}>
// //             <span>📅</span>
// //             <p>No tasks due today</p>
// //           </div>
// //         ) : (
// //           <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
// //             {dayTodos.map(t => (
// //               <div key={t.id} className="todo-item" style={{ cursor: 'default' }}>
// //                 <div className={`checkbox ${t.completed ? 'checked' : ''}`} />
// //                 <span style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>{t.title}</span>
// //                 <span className="badge" style={{ marginLeft: 'auto' }}>{t.priority}</span>
// //               </div>
// //             ))}
// //           </div>
// //         )}
// //       </div>
// //     );
// //   }

// //   // ── Navigation helpers ────────────────────────────────────────────────
// //   function prev() {
// //     if (mode === 'month') setCurrent(d => subMonths(d, 1));
// //     else if (mode === 'week') setCurrent(d => subWeeks(d, 1));
// //     else setCurrent(d => { const n = new Date(d); n.setDate(n.getDate() - 1); return n; });
// //   }

// //   function next() {
// //     if (mode === 'month') setCurrent(d => addMonths(d, 1));
// //     else if (mode === 'week') setCurrent(d => addWeeks(d, 1));
// //     else setCurrent(d => { const n = new Date(d); n.setDate(n.getDate() + 1); return n; });
// //   }

// //   function navLabel() {
// //     if (mode === 'month') return format(current, 'MMMM yyyy');
// //     if (mode === 'week') {
// //       const s = startOfWeek(current, { weekStartsOn: 0 });
// //       const e = endOfWeek(current, { weekStartsOn: 0 });
// //       return `${format(s, 'MMM d')} – ${format(e, 'MMM d, yyyy')}`;
// //     }
// //     return format(current, 'EEEE, MMM d, yyyy');
// //   }

// //   return (
// //     <div>
// //       {/* Calendar header */}
// //       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
// //         <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
// //           <button className="btn-icon" onClick={prev}>‹</button>
// //           <h2 style={{ fontSize: '1rem', minWidth: '14rem', textAlign: 'center' }}>{navLabel()}</h2>
// //           <button className="btn-icon" onClick={next}>›</button>
// //           <button className="btn btn-ghost" style={{ fontSize: '.8rem' }} onClick={() => setCurrent(new Date())}>
// //             Today
// //           </button>
// //         </div>

// //         <div className="view-tabs">
// //           {['month', 'week', 'day'].map(m => (
// //             <button key={m} className={`view-tab ${mode === m ? 'active' : ''}`} onClick={() => setMode(m)}>
// //               {m.charAt(0).toUpperCase() + m.slice(1)}
// //             </button>
// //           ))}
// //         </div>
// //       </div>

// //       {mode === 'month' && <MonthView />}
// //       {mode === 'week' && <WeekView />}
// //       {mode === 'day' && <DayView />}
// //     </div>
// //   );
// // }





// import React, { useState } from 'react';
// import {
//   startOfMonth, endOfMonth, startOfWeek, endOfWeek,
//   eachDayOfInterval, format, addMonths, subMonths,
//   addWeeks, subWeeks, isToday, isSameDay,
// } from 'date-fns';
// import { useTodos } from '../../hooks/useTodos';
// import { PRIORITY_CONFIG } from '../../utils/helpers';

// /* ── Task detail modal ─────────────────────────────────────────────── */
// function TaskDetailModal({ todo, onClose }) {
//   if (!todo) return null;
//   const priorityCfg = PRIORITY_CONFIG[todo.priority] || {};
//   const formattedDate = todo.due_date ? format(new Date(todo.due_date), 'MMMM d, yyyy') : null;

//   return (
//     <div className="overlay" onClick={onClose}>
//       <div className="dialog" style={{ maxWidth: 440 }} onClick={e => e.stopPropagation()}>
//         {/* Header */}
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
//           <h2 style={{ fontSize: '1.05rem', fontWeight: 600, flex: 1, paddingRight: '1rem', wordBreak: 'break-word' }}>
//             {todo.title}
//           </h2>
//           <button className="btn-icon" onClick={onClose} title="Close" style={{ flexShrink: 0 }}>
//             <CloseIcon />
//           </button>
//         </div>

//         {/* Description */}
//         {todo.description && (
//           <p style={{
//             fontSize: '.85rem',
//             color: 'var(--text-secondary)',
//             marginBottom: '1rem',
//             lineHeight: 1.6,
//             padding: '.75rem',
//             background: 'var(--bg-secondary)',
//             borderRadius: 'var(--radius-sm)',
//           }}>
//             {todo.description}
//           </p>
//         )}

//         {/* Meta rows */}
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '.6rem' }}>
//           {/* Status */}
//           <MetaRow label="Status">
//             <span style={{
//               display: 'inline-flex', alignItems: 'center', gap: '.35rem',
//               fontSize: '.8rem', fontWeight: 500,
//               color: todo.completed ? '#10b981' : 'var(--text-secondary)',
//             }}>
//               <span style={{
//                 width: 7, height: 7, borderRadius: '50%',
//                 background: todo.completed ? '#10b981' : 'var(--text-tertiary)',
//                 display: 'inline-block',
//               }} />
//               {todo.completed ? 'Completed' : 'Active'}
//             </span>
//           </MetaRow>

//           {/* Priority */}
//           <MetaRow label="Priority">
//             <span style={{
//               fontSize: '.8rem', fontWeight: 600,
//               color: priorityCfg.color || 'var(--text-secondary)',
//               textTransform: 'capitalize',
//             }}>
//               {todo.priority || '—'}
//             </span>
//           </MetaRow>

//           {/* Due date */}
//           {formattedDate && (
//             <MetaRow label="Due date">
//               <span style={{ fontSize: '.8rem', color: 'var(--text-secondary)' }}>
//                 📅 {formattedDate}
//               </span>
//             </MetaRow>
//           )}

//           {/* Category */}
//           {todo.category && (
//             <MetaRow label="Category">
//               <span className="badge">{todo.category}</span>
//             </MetaRow>
//           )}

//           {/* Tags */}
//           {todo.tags?.length > 0 && (
//             <MetaRow label="Tags">
//               <div style={{ display: 'flex', gap: '.35rem', flexWrap: 'wrap' }}>
//                 {todo.tags.map(tag => (
//                   <span key={tag} className="tag-chip">#{tag}</span>
//                 ))}
//               </div>
//             </MetaRow>
//           )}
//         </div>

//         {/* Footer */}
//         <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', textAlign: 'right' }}>
//           <button className="btn btn-ghost" onClick={onClose} style={{ fontSize: '.85rem' }}>
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function MetaRow({ label, children }) {
//   return (
//     <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
//       <span style={{
//         fontSize: '.72rem', fontWeight: 600, textTransform: 'uppercase',
//         letterSpacing: '.04em', color: 'var(--text-tertiary)',
//         minWidth: 64, flexShrink: 0,
//       }}>
//         {label}
//       </span>
//       {children}
//     </div>
//   );
// }

// const CloseIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
//     <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
//   </svg>
// );

// export default function CalendarView() {
//   const [current, setCurrent] = useState(new Date());
//   const [mode, setMode] = useState('month');
//   const [selectedTodo, setSelectedTodo] = useState(null);
//   const { data } = useTodos({});
//   const todos = data?.data || [];

//   const withDue = todos.filter(t => t.due_date);

//   function todosForDay(day) {
//     return withDue.filter(t => isSameDay(new Date(t.due_date), day));
//   }

//   function MonthView() {
//     const monthStart = startOfMonth(current);
//     const monthEnd = endOfMonth(current);
//     const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
//     const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
//     const days = eachDayOfInterval({ start: calStart, end: calEnd });

//     return (
//       <>
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 1, marginBottom: 4 }}>
//           {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
//             <div key={d} style={{ textAlign: 'center', fontSize: '.72rem', fontWeight: 600, color: 'var(--text-tertiary)', padding: '.4rem 0' }}>
//               {d}
//             </div>
//           ))}
//         </div>
//         <div className="calendar-grid">
//           {days.map(day => {
//             const dayTodos = todosForDay(day);
//             const inMonth = day.getMonth() === current.getMonth();
//             return (
//               <div
//                 key={day.toISOString()}
//                 className={`calendar-cell${isToday(day) ? ' today' : ''}${!inMonth ? ' other-month' : ''}`}
//               >
//                 <span className={`cal-day-num${isToday(day) ? ' today' : ''}`}>
//                   {format(day, 'd')}
//                 </span>
//                 {dayTodos.slice(0, 3).map(t => (
//                   <div
//                     key={t.id}
//                     className="cal-todo-pill"
//                     style={{ background: t.color ? `${t.color}22` : undefined, borderLeft: t.color ? `3px solid ${t.color}` : undefined }}
//                     title={t.title}
//                     onClick={() => setSelectedTodo(t)}
//                   >
//                     {t.completed ? '✓ ' : ''}{t.title}
//                   </div>
//                 ))}
//                 {dayTodos.length > 3 && (
//                   <div style={{ fontSize: '.65rem', color: 'var(--text-tertiary)', marginTop: '.15rem' }}>
//                     +{dayTodos.length - 3} more
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </>
//     );
//   }

//   function WeekView() {
//     const weekStart = startOfWeek(current, { weekStartsOn: 0 });
//     const weekEnd = endOfWeek(current, { weekStartsOn: 0 });
//     const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

//     return (
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: '.5rem' }}>
//         {days.map(day => {
//           const dayTodos = todosForDay(day);
//           return (
//             <div key={day.toISOString()} className="card" style={{ padding: '.75rem', minHeight: 160 }}>
//               <div style={{
//                 fontSize: '.75rem', fontWeight: 700, marginBottom: '.5rem',
//                 color: isToday(day) ? 'var(--accent)' : 'var(--text-secondary)',
//               }}>
//                 <div>{format(day, 'EEE').toUpperCase()}</div>
//                 <div style={{ fontSize: '1.1rem', color: isToday(day) ? 'var(--accent)' : 'var(--text)' }}>
//                   {format(day, 'd')}
//                 </div>
//               </div>
//               <div style={{ display: 'flex', flexDirection: 'column', gap: '.2rem' }}>
//                 {dayTodos.map(t => (
//                   <div
//                     key={t.id}
//                     className="cal-todo-pill"
//                     style={{ background: t.color ? `${t.color}22` : undefined, cursor: 'pointer' }}
//                     title={t.title}
//                     onClick={() => setSelectedTodo(t)}
//                   >
//                     {t.title}
//                   </div>
//                 ))}
//                 {dayTodos.length === 0 && (
//                   <span style={{ fontSize: '.7rem', color: 'var(--text-tertiary)' }}>—</span>
//                 )}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     );
//   }

//   function DayView() {
//     const dayTodos = todosForDay(current);
//     return (
//       <div className="card" style={{ padding: '1.5rem' }}>
//         <h2 style={{ marginBottom: '1rem' }}>{format(current, 'EEEE, MMMM d')}</h2>
//         {dayTodos.length === 0 ? (
//           <div className="empty" style={{ padding: '2rem' }}>
//             <span>📅</span>
//             <p>No tasks due today</p>
//           </div>
//         ) : (
//           <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
//             {dayTodos.map(t => (
//               <div
//                 key={t.id}
//                 className="todo-item"
//                 style={{ cursor: 'pointer' }}
//                 onClick={() => setSelectedTodo(t)}
//               >
//                 <div className={`checkbox ${t.completed ? 'checked' : ''}`} />
//                 <span className={t.completed ? 'todo-title' : ''} style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>
//                   {t.title}
//                 </span>
//                 <span className="badge" style={{ marginLeft: 'auto' }}>{t.priority}</span>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   }

//   function prev() {
//     if (mode === 'month') setCurrent(d => subMonths(d, 1));
//     else if (mode === 'week') setCurrent(d => subWeeks(d, 1));
//     else setCurrent(d => { const n = new Date(d); n.setDate(n.getDate() - 1); return n; });
//   }

//   function next() {
//     if (mode === 'month') setCurrent(d => addMonths(d, 1));
//     else if (mode === 'week') setCurrent(d => addWeeks(d, 1));
//     else setCurrent(d => { const n = new Date(d); n.setDate(n.getDate() + 1); return n; });
//   }

//   function navLabel() {
//     if (mode === 'month') return format(current, 'MMMM yyyy');
//     if (mode === 'week') {
//       const s = startOfWeek(current, { weekStartsOn: 0 });
//       const e = endOfWeek(current, { weekStartsOn: 0 });
//       return `${format(s, 'MMM d')} – ${format(e, 'MMM d, yyyy')}`;
//     }
//     return format(current, 'EEEE, MMM d, yyyy');
//   }

//   return (
//     <div>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
//           <button className="btn-icon" onClick={prev}>‹</button>
//           <h2 style={{ fontSize: '1rem', minWidth: '14rem', textAlign: 'center' }}>{navLabel()}</h2>
//           <button className="btn-icon" onClick={next}>›</button>
//           <button className="btn btn-ghost" style={{ fontSize: '.8rem' }} onClick={() => setCurrent(new Date())}>
//             Today
//           </button>
//         </div>
//         <div className="view-tabs">
//           {['month', 'week', 'day'].map(m => (
//             <button key={m} className={`view-tab ${mode === m ? 'active' : ''}`} onClick={() => setMode(m)}>
//               {m.charAt(0).toUpperCase() + m.slice(1)}
//             </button>
//           ))}
//         </div>
//       </div>

//       {mode === 'month' && <MonthView />}
//       {mode === 'week' && <WeekView />}
//       {mode === 'day' && <DayView />}

//       {selectedTodo && (
//         <TaskDetailModal todo={selectedTodo} onClose={() => setSelectedTodo(null)} />
//       )}
//     </div>
//   );
// }



// import React, { useState } from 'react';
// import {
//   startOfMonth, endOfMonth, startOfWeek, endOfWeek,
//   eachDayOfInterval, format, addMonths, subMonths,
//   addWeeks, subWeeks, isToday, isSameDay,
// } from 'date-fns';
// import { useTodos } from '../../hooks/useTodos';
// import { PRIORITY_CONFIG, CATEGORY_ICONS, formatDueDate, dueDateStatus } from '../../utils/helpers';

// const DUE_COLORS = {
//   overdue: '#ef4444',
//   today: '#f97316',
//   tomorrow: '#f59e0b',
//   soon: '#10b981',
//   upcoming: 'var(--text-tertiary)',
// };

// /* ── Shared MetaRow ────────────────────────────────────────────────── */
// function MetaRow({ label, children }) {
//   return (
//     <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
//       <span style={{
//         fontSize: '.72rem', fontWeight: 600, textTransform: 'uppercase',
//         letterSpacing: '.04em', color: 'var(--text-tertiary)',
//         minWidth: 68, flexShrink: 0,
//       }}>
//         {label}
//       </span>
//       {children}
//     </div>
//   );
// }

// /* ── Close icon ────────────────────────────────────────────────────── */
// const CloseIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
//     <line x1="18" y1="6" x2="6" y2="18" />
//     <line x1="6" y1="6" x2="18" y2="18" />
//   </svg>
// );

// /* ── Task detail modal ─────────────────────────────────────────────── */
// function TaskDetailModal({ todo, onClose }) {
//   if (!todo) return null;

//   const priorityCfg = PRIORITY_CONFIG[todo.priority] || {};
//   const formattedDate = todo.due_date ? format(new Date(todo.due_date), 'MMMM d, yyyy') : null;
//   const dueStatus = dueDateStatus(todo.due_date, todo.completed);

//   return (
//     <div className="overlay" onClick={onClose}>
//       <div className="dialog" style={{ maxWidth: 460 }} onClick={e => e.stopPropagation()}>

//         {/* Header */}
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
//           <h2 style={{ fontSize: '1.05rem', fontWeight: 600, flex: 1, paddingRight: '1rem', wordBreak: 'break-word', lineHeight: 1.4 }}>
//             {todo.title}
//           </h2>
//           <button className="btn-icon" onClick={onClose} title="Close" style={{ flexShrink: 0 }}>
//             <CloseIcon />
//           </button>
//         </div>

//         {/* Description */}
//         <p style={{
//           fontSize: '.85rem',
//           color: 'var(--text-secondary)',
//           marginBottom: '1.25rem',
//           lineHeight: 1.6,
//           padding: '.75rem',
//           background: 'var(--bg-secondary)',
//           borderRadius: 'var(--radius-sm)',
//           minHeight: '2.5rem',
//         }}>
//           {todo.description
//             ? todo.description
//             : <span style={{ color: 'var(--text-tertiary)', fontStyle: 'italic' }}>No description</span>
//           }
//         </p>

//         {/* Meta rows */}
//         <div style={{ display: 'flex', flexDirection: 'column', gap: '.65rem' }}>

//           {/* Status */}
//           <MetaRow label="Status">
//             <span style={{
//               display: 'inline-flex', alignItems: 'center', gap: '.35rem',
//               fontSize: '.8rem', fontWeight: 500,
//               color: todo.completed ? '#10b981' : 'var(--text-secondary)',
//             }}>
//               <span style={{
//                 width: 7, height: 7, borderRadius: '50%',
//                 background: todo.completed ? '#10b981' : 'var(--text-tertiary)',
//                 display: 'inline-block', flexShrink: 0,
//               }} />
//               {todo.completed ? 'Completed' : 'Active'}
//             </span>
//           </MetaRow>

//           {/* Priority */}
//           <MetaRow label="Priority">
//             <span style={{
//               fontSize: '.8rem', fontWeight: 600,
//               color: priorityCfg.color || 'var(--text-secondary)',
//               textTransform: 'capitalize',
//             }}>
//               {todo.priority || '—'}
//             </span>
//           </MetaRow>

//           {/* Due date */}
//           {formattedDate && (
//             <MetaRow label="Due date">
//               <span style={{
//                 fontSize: '.8rem',
//                 color: DUE_COLORS[dueStatus] || 'var(--text-secondary)',
//               }}>
//                 📅 {formattedDate}
//                 {dueStatus === 'overdue' && (
//                   <span style={{ color: '#ef4444', marginLeft: '.3rem', fontWeight: 600 }}>(overdue)</span>
//                 )}
//               </span>
//             </MetaRow>
//           )}

//           {/* Category */}
//           {todo.category && (
//             <MetaRow label="Category">
//               <span className="badge" style={{ textTransform: 'capitalize' }}>
//                 {CATEGORY_ICONS[todo.category] || '📋'} {todo.category}
//               </span>
//             </MetaRow>
//           )}

//           {/* Color */}
//           {todo.color && (
//             <MetaRow label="Color">
//               <span style={{
//                 display: 'inline-block',
//                 width: 16, height: 16,
//                 borderRadius: '50%',
//                 background: todo.color,
//                 border: '1.5px solid var(--border)',
//                 flexShrink: 0,
//               }} />
//             </MetaRow>
//           )}

//           {/* Tags */}
//           {todo.tags?.length > 0 && (
//             <MetaRow label="Tags">
//               <div style={{ display: 'flex', gap: '.35rem', flexWrap: 'wrap' }}>
//                 {todo.tags.map(tag => (
//                   <span key={tag} className="tag-chip">#{tag}</span>
//                 ))}
//               </div>
//             </MetaRow>
//           )}

//         </div>

//         {/* Footer */}
//         <div style={{
//           marginTop: '1.25rem',
//           paddingTop: '1rem',
//           borderTop: '1px solid var(--border)',
//           textAlign: 'right',
//         }}>
//           <button className="btn btn-ghost" onClick={onClose} style={{ fontSize: '.85rem' }}>
//             Close
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

// /* ── Main CalendarView ─────────────────────────────────────────────── */
// export default function CalendarView() {
//   const [current, setCurrent] = useState(new Date());
//   const [mode, setMode] = useState('month');
//   const [selectedTodo, setSelectedTodo] = useState(null);
//   const { data } = useTodos({});
//   const todos = data?.data || [];

//   const withDue = todos.filter(t => t.due_date);

//   function todosForDay(day) {
//     return withDue.filter(t => isSameDay(new Date(t.due_date), day));
//   }

//   function MonthView() {
//     const monthStart = startOfMonth(current);
//     const monthEnd = endOfMonth(current);
//     const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
//     const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
//     const days = eachDayOfInterval({ start: calStart, end: calEnd });

//     return (
//       <>
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 1, marginBottom: 4 }}>
//           {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
//             <div key={d} style={{ textAlign: 'center', fontSize: '.72rem', fontWeight: 600, color: 'var(--text-tertiary)', padding: '.4rem 0' }}>
//               {d}
//             </div>
//           ))}
//         </div>
//         <div className="calendar-grid">
//           {days.map(day => {
//             const dayTodos = todosForDay(day);
//             const inMonth = day.getMonth() === current.getMonth();
//             return (
//               <div
//                 key={day.toISOString()}
//                 className={`calendar-cell${isToday(day) ? ' today' : ''}${!inMonth ? ' other-month' : ''}`}
//               >
//                 <span className={`cal-day-num${isToday(day) ? ' today' : ''}`}>
//                   {format(day, 'd')}
//                 </span>
//                 {dayTodos.slice(0, 3).map(t => (
//                   <div
//                     key={t.id}
//                     className="cal-todo-pill"
//                     style={{
//                       background: t.color ? `${t.color}22` : undefined,
//                       borderLeft: t.color ? `3px solid ${t.color}` : undefined,
//                     }}
//                     title={t.title}
//                     onClick={() => setSelectedTodo(t)}
//                   >
//                     {t.completed ? '✓ ' : ''}{t.title}
//                   </div>
//                 ))}
//                 {dayTodos.length > 3 && (
//                   <div style={{ fontSize: '.65rem', color: 'var(--text-tertiary)', marginTop: '.15rem' }}>
//                     +{dayTodos.length - 3} more
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </>
//     );
//   }

//   function WeekView() {
//     const weekStart = startOfWeek(current, { weekStartsOn: 0 });
//     const weekEnd = endOfWeek(current, { weekStartsOn: 0 });
//     const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

//     return (
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: '.5rem' }}>
//         {days.map(day => {
//           const dayTodos = todosForDay(day);
//           return (
//             <div key={day.toISOString()} className="card" style={{ padding: '.75rem', minHeight: 160 }}>
//               <div style={{
//                 fontSize: '.75rem', fontWeight: 700, marginBottom: '.5rem',
//                 color: isToday(day) ? 'var(--accent)' : 'var(--text-secondary)',
//               }}>
//                 <div>{format(day, 'EEE').toUpperCase()}</div>
//                 <div style={{ fontSize: '1.1rem', color: isToday(day) ? 'var(--accent)' : 'var(--text)' }}>
//                   {format(day, 'd')}
//                 </div>
//               </div>
//               <div style={{ display: 'flex', flexDirection: 'column', gap: '.2rem' }}>
//                 {dayTodos.map(t => (
//                   <div
//                     key={t.id}
//                     className="cal-todo-pill"
//                     style={{ background: t.color ? `${t.color}22` : undefined, cursor: 'pointer' }}
//                     title={t.title}
//                     onClick={() => setSelectedTodo(t)}
//                   >
//                     {t.title}
//                   </div>
//                 ))}
//                 {dayTodos.length === 0 && (
//                   <span style={{ fontSize: '.7rem', color: 'var(--text-tertiary)' }}>—</span>
//                 )}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     );
//   }

//   function DayView() {
//     const dayTodos = todosForDay(current);
//     return (
//       <div className="card" style={{ padding: '1.5rem' }}>
//         <h2 style={{ marginBottom: '1rem' }}>{format(current, 'EEEE, MMMM d')}</h2>
//         {dayTodos.length === 0 ? (
//           <div className="empty" style={{ padding: '2rem' }}>
//             <span>📅</span>
//             <p>No tasks due today</p>
//           </div>
//         ) : (
//           <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
//             {dayTodos.map(t => (
//               <div
//                 key={t.id}
//                 className="todo-item"
//                 style={{ cursor: 'pointer' }}
//                 onClick={() => setSelectedTodo(t)}
//               >
//                 <div className={`checkbox ${t.completed ? 'checked' : ''}`} />
//                 <span
//                   className={t.completed ? 'todo-title' : ''}
//                   style={{ textDecoration: t.completed ? 'line-through' : 'none' }}
//                 >
//                   {t.title}
//                 </span>
//                 <span className="badge" style={{ marginLeft: 'auto', textTransform: 'capitalize' }}>
//                   {t.priority}
//                 </span>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   }

//   function prev() {
//     if (mode === 'month') setCurrent(d => subMonths(d, 1));
//     else if (mode === 'week') setCurrent(d => subWeeks(d, 1));
//     else setCurrent(d => { const n = new Date(d); n.setDate(n.getDate() - 1); return n; });
//   }

//   function next() {
//     if (mode === 'month') setCurrent(d => addMonths(d, 1));
//     else if (mode === 'week') setCurrent(d => addWeeks(d, 1));
//     else setCurrent(d => { const n = new Date(d); n.setDate(n.getDate() + 1); return n; });
//   }

//   function navLabel() {
//     if (mode === 'month') return format(current, 'MMMM yyyy');
//     if (mode === 'week') {
//       const s = startOfWeek(current, { weekStartsOn: 0 });
//       const e = endOfWeek(current, { weekStartsOn: 0 });
//       return `${format(s, 'MMM d')} – ${format(e, 'MMM d, yyyy')}`;
//     }
//     return format(current, 'EEEE, MMM d, yyyy');
//   }

//   return (
//     <div>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
//         <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
//           <button className="btn-icon" onClick={prev}>‹</button>
//           <h2 style={{ fontSize: '1rem', minWidth: '14rem', textAlign: 'center' }}>{navLabel()}</h2>
//           <button className="btn-icon" onClick={next}>›</button>
//           <button className="btn btn-ghost" style={{ fontSize: '.8rem' }} onClick={() => setCurrent(new Date())}>
//             Today
//           </button>
//         </div>
//         <div className="view-tabs">
//           {['month', 'week', 'day'].map(m => (
//             <button
//               key={m}
//               className={`view-tab ${mode === m ? 'active' : ''}`}
//               onClick={() => setMode(m)}
//             >
//               {m.charAt(0).toUpperCase() + m.slice(1)}
//             </button>
//           ))}
//         </div>
//       </div>

//       {mode === 'month' && <MonthView />}
//       {mode === 'week' && <WeekView />}
//       {mode === 'day' && <DayView />}

//       {selectedTodo && (
//         <TaskDetailModal
//           todo={selectedTodo}
//           onClose={() => setSelectedTodo(null)}
//         />
//       )}
//     </div>
//   );
// }



import React, { useState } from 'react';
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek,
  eachDayOfInterval, format, addMonths, subMonths,
  addWeeks, subWeeks, isToday, isSameDay,
} from 'date-fns';
import { useTodos } from '../../hooks/useTodos';
import { PRIORITY_CONFIG, CATEGORY_ICONS, formatDueDate, dueDateStatus } from '../../utils/helpers';

const DUE_COLORS = {
  overdue: '#ef4444',
  today: '#f97316',
  tomorrow: '#f59e0b',
  soon: '#10b981',
  upcoming: 'var(--text-tertiary)',
};

/* ── Shared MetaRow ────────────────────────────────────────────────── */
function MetaRow({ label, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '.75rem' }}>
      <span style={{
        fontSize: '.72rem', fontWeight: 600, textTransform: 'uppercase',
        letterSpacing: '.04em', color: 'var(--text-tertiary)',
        minWidth: 80, flexShrink: 0, paddingTop: '.1rem',
      }}>
        {label}
      </span>
      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
}

/* ── Divider ───────────────────────────────────────────────────────── */
function Divider() {
  return <div style={{ borderTop: '1px solid var(--border)', margin: '.75rem 0' }} />;
}

/* ── Close icon ────────────────────────────────────────────────────── */
const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/* ── Task detail modal ─────────────────────────────────────────────── */
function TaskDetailModal({ todo, onClose }) {
  if (!todo) return null;

  const priorityCfg = PRIORITY_CONFIG[todo.priority] || {};
  const formattedDate = todo.due_date ? format(new Date(todo.due_date), 'EEEE, MMMM d, yyyy') : null;
  const dueStatus = dueDateStatus(todo.due_date, todo.completed);
  const categoryIcon = CATEGORY_ICONS[todo.category] || '📋';

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="dialog"
        style={{ maxWidth: 480, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: 0 }}
        onClick={e => e.stopPropagation()}
      >
        {/* ── Header ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div style={{ flex: 1, paddingRight: '1rem' }}>
            {/* Completed badge */}
            {todo.completed && (
              <span style={{
                display: 'inline-block',
                fontSize: '.68rem', fontWeight: 700, textTransform: 'uppercase',
                letterSpacing: '.06em', color: '#10b981',
                background: '#10b98118', borderRadius: 4,
                padding: '.15rem .5rem', marginBottom: '.45rem',
              }}>
                ✓ Completed
              </span>
            )}
            <h2 style={{
              fontSize: '1.1rem', fontWeight: 700,
              lineHeight: 1.4, wordBreak: 'break-word',
              textDecoration: todo.completed ? 'line-through' : 'none',
              color: todo.completed ? 'var(--text-tertiary)' : 'var(--text)',
            }}>
              {todo.title}
            </h2>
          </div>
          <button className="btn-icon" onClick={onClose} title="Close" style={{ flexShrink: 0 }}>
            <CloseIcon />
          </button>
        </div>

        {/* ── Description ── */}
        <div style={{
          fontSize: '.85rem',
          color: todo.description ? 'var(--text-secondary)' : 'var(--text-tertiary)',
          fontStyle: todo.description ? 'normal' : 'italic',
          lineHeight: 1.65,
          padding: '.8rem 1rem',
          background: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-sm)',
          marginBottom: '1.25rem',
          minHeight: '3rem',
          border: '1px solid var(--border)',
        }}>
          {todo.description || 'No description provided.'}
        </div>

        <Divider />

        {/* ── Meta rows ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '.7rem', padding: '.25rem 0' }}>

          {/* Status */}
          <MetaRow label="Status">
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '.4rem',
              fontSize: '.8rem', fontWeight: 600,
              color: todo.completed ? '#10b981' : '#f97316',
            }}>
              <span style={{
                width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
                background: todo.completed ? '#10b981' : '#f97316',
              }} />
              {todo.completed ? 'Completed' : 'Active'}
            </span>
          </MetaRow>

          {/* Priority */}
          <MetaRow label="Priority">
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '.35rem',
              fontSize: '.8rem', fontWeight: 600,
              color: priorityCfg.color || 'var(--text-secondary)',
              textTransform: 'capitalize',
            }}>
              {priorityCfg.icon && <span>{priorityCfg.icon}</span>}
              {todo.priority || '—'}
            </span>
          </MetaRow>

          {/* Due date */}
          <MetaRow label="Due Date">
            {formattedDate ? (
              <span style={{
                fontSize: '.8rem', fontWeight: 500,
                color: todo.completed ? 'var(--text-tertiary)' : (DUE_COLORS[dueStatus] || 'var(--text-secondary)'),
                display: 'inline-flex', alignItems: 'center', gap: '.4rem',
              }}>
                📅 {formattedDate}
                {!todo.completed && dueStatus === 'overdue' && (
                  <span style={{
                    fontSize: '.7rem', fontWeight: 700, color: '#ef4444',
                    background: '#ef444418', borderRadius: 4, padding: '.1rem .4rem',
                  }}>
                    Overdue
                  </span>
                )}
                {!todo.completed && dueStatus === 'today' && (
                  <span style={{
                    fontSize: '.7rem', fontWeight: 700, color: '#f97316',
                    background: '#f9731618', borderRadius: 4, padding: '.1rem .4rem',
                  }}>
                    Due Today
                  </span>
                )}
              </span>
            ) : (
              <span style={{ fontSize: '.8rem', color: 'var(--text-tertiary)', fontStyle: 'italic' }}>No due date</span>
            )}
          </MetaRow>

          {/* Category */}
          <MetaRow label="Category">
            {todo.category ? (
              <span className="badge" style={{ textTransform: 'capitalize', fontSize: '.78rem' }}>
                {categoryIcon} {todo.category}
              </span>
            ) : (
              <span style={{ fontSize: '.8rem', color: 'var(--text-tertiary)', fontStyle: 'italic' }}>None</span>
            )}
          </MetaRow>

          {/* Color label */}
          <MetaRow label="Color">
            {todo.color ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
                <span style={{
                  display: 'inline-block', width: 16, height: 16,
                  borderRadius: '50%', background: todo.color,
                  border: '1.5px solid var(--border)', flexShrink: 0,
                }} />
                <span style={{ fontSize: '.78rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
                  {todo.color}
                </span>
              </div>
            ) : (
              <span style={{ fontSize: '.8rem', color: 'var(--text-tertiary)', fontStyle: 'italic' }}>None</span>
            )}
          </MetaRow>

          {/* Tags */}
          <MetaRow label="Tags">
            {todo.tags?.length > 0 ? (
              <div style={{ display: 'flex', gap: '.35rem', flexWrap: 'wrap' }}>
                {todo.tags.map(tag => (
                  <span key={tag} className="tag-chip" style={{ fontSize: '.75rem' }}>#{tag}</span>
                ))}
              </div>
            ) : (
              <span style={{ fontSize: '.8rem', color: 'var(--text-tertiary)', fontStyle: 'italic' }}>No tags</span>
            )}
          </MetaRow>

        </div>

        <Divider />

        {/* ── Footer ── */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '.25rem' }}>
          <button className="btn btn-ghost" onClick={onClose} style={{ fontSize: '.85rem' }}>
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

/* ── Main CalendarView ─────────────────────────────────────────────── */
export default function CalendarView() {
  const [current, setCurrent] = useState(new Date());
  const [mode, setMode] = useState('month');
  const [selectedTodo, setSelectedTodo] = useState(null);
  const { data } = useTodos({});
  const todos = data?.data || [];

  const withDue = todos.filter(t => t.due_date);

  function todosForDay(day) {
    return withDue.filter(t => isSameDay(new Date(t.due_date), day));
  }

  function MonthView() {
    const monthStart = startOfMonth(current);
    const monthEnd = endOfMonth(current);
    const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
    const days = eachDayOfInterval({ start: calStart, end: calEnd });

    return (
      <>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 1, marginBottom: 4 }}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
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
                    style={{
                      background: t.color ? `${t.color}22` : undefined,
                      borderLeft: t.color ? `3px solid ${t.color}` : undefined,
                      cursor: 'pointer',
                    }}
                    title={t.title}
                    onClick={() => setSelectedTodo(t)}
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
                    style={{ background: t.color ? `${t.color}22` : undefined, cursor: 'pointer' }}
                    title={t.title}
                    onClick={() => setSelectedTodo(t)}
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
              <div
                key={t.id}
                className="todo-item"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedTodo(t)}
              >
                <div className={`checkbox ${t.completed ? 'checked' : ''}`} />
                <span
                  style={{ textDecoration: t.completed ? 'line-through' : 'none' }}
                >
                  {t.title}
                </span>
                <span className="badge" style={{ marginLeft: 'auto', textTransform: 'capitalize' }}>
                  {t.priority}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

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
            <button
              key={m}
              className={`view-tab ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {mode === 'month' && <MonthView />}
      {mode === 'week' && <WeekView />}
      {mode === 'day' && <DayView />}

      {selectedTodo && (
        <TaskDetailModal
          todo={selectedTodo}
          onClose={() => setSelectedTodo(null)}
        />
      )}
    </div>
  );
}
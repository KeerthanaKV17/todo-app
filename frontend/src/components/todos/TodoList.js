import React, { useState } from 'react';
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor,
  useSensor, useSensors, DragOverlay,
} from '@dnd-kit/core';
import {
  SortableContext, sortableKeyboardCoordinates,
  verticalListSortingStrategy, arrayMove,
} from '@dnd-kit/sortable';
import { useTodos, useReorderTodos } from '../../hooks/useTodos';
import { useFilters } from '../../context/FiltersContext';
import TodoItem from './TodoItem';
import TodoSkeleton from './TodoSkeleton';

export default function TodoList({ onEdit }) {
  const { queryFilters } = useFilters();
  const queryKey = ['todos', queryFilters];
  const { data, isLoading, isError, error } = useTodos(queryFilters);
  const { mutate: reorder } = useReorderTodos();
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const todos = data?.data || [];
  const activeItem = todos.find(t => t.id === activeId);

  function handleDragEnd(event) {
    const { active, over } = event;
    setActiveId(null);
    if (!over || active.id === over.id) return;

    const oldIdx = todos.findIndex(t => t.id === active.id);
    const newIdx = todos.findIndex(t => t.id === over.id);
    const reordered = arrayMove(todos, oldIdx, newIdx);

    reorder({ orderedIds: reordered.map(t => t.id), queryKey });
  }

  if (isLoading) return <TodoSkeleton count={5} />;
  if (isError) return (
    <div style={{ padding: '2rem', textAlign: 'center', color: '#ef4444' }}>
      ⚠ {error.message}
    </div>
  );

  if (todos.length === 0) return (
    <div className="empty">
      <span className="empty-icon">✓</span>
      <p style={{ fontWeight: 500 }}>All clear</p>
      <p style={{ fontSize: '.85rem' }}>Add a task above to get started</p>
    </div>
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={({ active }) => setActiveId(active.id)}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      <SortableContext items={todos.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem' }}>
          {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} onEdit={onEdit} />
          ))}
        </div>
      </SortableContext>

      <DragOverlay>
        {activeItem && (
          <TodoItem todo={activeItem} onEdit={() => { }} />
        )}
      </DragOverlay>
    </DndContext>
  );
}

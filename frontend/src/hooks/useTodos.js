import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { todoApi } from '../api/todoApi';
import { QUERY_KEYS } from '../api/queryClient';
import { useUndoRedo } from '../context/UndoRedoContext';

// ── READ ──────────────────────────────────────────────────────────────────

export function useTodos(filters = {}) {
  return useQuery({
    queryKey: QUERY_KEYS.todos(filters),
    queryFn: () => todoApi.getAll(filters),
    placeholderData: (prev) => prev,
  });
}

export function useTodo(id) {
  return useQuery({
    queryKey: QUERY_KEYS.todo(id),
    queryFn: () => todoApi.getById(id),
    enabled: !!id,
  });
}

export function useTodoStats() {
  return useQuery({
    queryKey: QUERY_KEYS.stats,
    queryFn: todoApi.getStats,
    staleTime: 1000 * 60,
  });
}

// ── MUTATIONS ─────────────────────────────────────────────────────────────

function useInvalidateTodos() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: ['todos'] });
  };
}

export function useCreateTodo() {
  const invalidate = useInvalidateTodos();
  const { pushAction } = useUndoRedo();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: todoApi.create,
    onSuccess: (newTodo) => {
      invalidate();
      toast.success('Task created');
      pushAction({
        type: 'CREATE',
        payload: newTodo,
        undo: async () => {
          await todoApi.delete(newTodo.id);
          invalidate();
        },
      });
    },
    onError: (err) => toast.error(err.message),
  });
}

export function useUpdateTodo() {
  const invalidate = useInvalidateTodos();
  const { pushAction } = useUndoRedo();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: todoApi.update,
    onMutate: async (updated) => {
      // Optimistic update
      await qc.cancelQueries({ queryKey: ['todos'] });
      const prev = qc.getQueriesData({ queryKey: ['todos'] });
      qc.setQueriesData({ queryKey: ['todos'] }, (old) => {
        if (!old?.data) return old;
        return {
          ...old,
          data: old.data.map((t) => t.id === updated.id ? { ...t, ...updated } : t),
        };
      });
      return { prev };
    },
    onError: (err, _, ctx) => {
      ctx?.prev?.forEach(([key, val]) => qc.setQueryData(key, val));
      toast.error(err.message);
    },
    onSuccess: (updatedTodo, variables, ctx) => {
      invalidate();
      pushAction({
        type: 'UPDATE',
        payload: updatedTodo,
        undo: async () => {
          // Find original in prev cache
          const prevTodo = ctx?.prev?.flatMap(([, d]) => d?.data || [])
            .find(t => t?.id === updatedTodo.id);
          if (prevTodo) {
            await todoApi.update({ id: prevTodo.id, ...prevTodo });
            invalidate();
          }
        },
      });
    },
  });
}

export function useToggleTodo() {
  const qc = useQueryClient();
  const invalidate = useInvalidateTodos();

  return useMutation({
    mutationFn: todoApi.toggle,
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ['todos'] });
      const prev = qc.getQueriesData({ queryKey: ['todos'] });
      qc.setQueriesData({ queryKey: ['todos'] }, (old) => {
        if (!old?.data) return old;
        return {
          ...old,
          data: old.data.map((t) => t.id === id ? { ...t, completed: !t.completed } : t),
        };
      });
      return { prev };
    },
    onError: (err, _, ctx) => {
      ctx?.prev?.forEach(([key, val]) => qc.setQueryData(key, val));
      toast.error(err.message);
    },
    onSettled: () => invalidate(),
  });
}

export function useDeleteTodo() {
  const invalidate = useInvalidateTodos();
  const { pushAction } = useUndoRedo();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: todoApi.delete,
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: ['todos'] });
      const prev = qc.getQueriesData({ queryKey: ['todos'] });
      const deleted = prev?.flatMap(([, d]) => d?.data || []).find(t => t?.id === id);
      qc.setQueriesData({ queryKey: ['todos'] }, (old) => {
        if (!old?.data) return old;
        return { ...old, data: old.data.filter((t) => t.id !== id) };
      });
      return { prev, deleted };
    },
    onError: (err, _, ctx) => {
      ctx?.prev?.forEach(([key, val]) => qc.setQueryData(key, val));
      toast.error(err.message);
    },
    onSuccess: (_, id, ctx) => {
      invalidate();
      if (ctx?.deleted) {
        pushAction({
          type: 'DELETE',
          payload: ctx.deleted,
          undo: async () => {
            await todoApi.create(ctx.deleted);
            invalidate();
          },
        });
      }
      toast.success('Task deleted', { icon: '🗑' });
    },
  });
}

export function useReorderTodos() {
  const qc = useQueryClient();
  const invalidate = useInvalidateTodos();

  return useMutation({
    mutationFn: todoApi.reorder,
    onMutate: async ({ orderedIds, queryKey }) => {
      if (!queryKey) return;
      await qc.cancelQueries({ queryKey });
      const prev = qc.getQueryData(queryKey);
      qc.setQueryData(queryKey, (old) => {
        if (!old?.data) return old;
        const map = Object.fromEntries(old.data.map(t => [t.id, t]));
        return { ...old, data: orderedIds.map((id, i) => ({ ...map[id], position: i })) };
      });
      return { prev, queryKey };
    },
    onError: (_, __, ctx) => {
      if (ctx?.prev) qc.setQueryData(ctx.queryKey, ctx.prev);
      toast.error('Reorder failed');
    },
    onSettled: () => invalidate(),
  });
}

export function useBulkDelete() {
  const invalidate = useInvalidateTodos();
  return useMutation({
    mutationFn: todoApi.bulkDelete,
    onSuccess: () => { invalidate(); toast.success('Completed tasks cleared'); },
    onError: (err) => toast.error(err.message),
  });
}

import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 30,       // 30 seconds
      gcTime: 1000 * 60 * 10,     // 10 minutes
      retry: 2,
      refetchOnWindowFocus: true,
    },
    mutations: {
      retry: 1,
    },
  },
});

export const QUERY_KEYS = {
  todos: (filters) => filters ? ['todos', filters] : ['todos'],
  todo: (id) => ['todos', id],
  stats: ['todos', 'stats'],
};

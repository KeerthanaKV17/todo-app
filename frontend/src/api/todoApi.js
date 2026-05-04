import api from './axiosInstance';

export const todoApi = {
  // GET /api/todos — with filters
  getAll: async (filters = {}) => {
    const params = {};
    if (filters.completed !== undefined) params.completed = filters.completed;
    if (filters.priority) params.priority = filters.priority;
    if (filters.category) params.category = filters.category;
    if (filters.search) params.search = filters.search;
    if (filters.sortBy) params.sort_by = filters.sortBy;
    if (filters.sortDir) params.sort_dir = filters.sortDir;
    if (filters.dueFrom) params.due_from = filters.dueFrom;
    if (filters.dueTo) params.due_to = filters.dueTo;
    if (filters.tags) params.tags = filters.tags.join(',');

    const { data } = await api.get('/todos', { params });
    return data;
  },

  // GET /api/todos/:id
  getById: async (id) => {
    const { data } = await api.get(`/todos/${id}`);
    return data.data;
  },

  // POST /api/todos
  create: async (payload) => {
    const { data } = await api.post('/todos', payload);
    return data.data;
  },

  // PUT /api/todos/:id
  update: async ({ id, ...payload }) => {
    const { data } = await api.put(`/todos/${id}`, payload);
    return data.data;
  },

  // PATCH /api/todos/:id/toggle
  toggle: async (id) => {
    const { data } = await api.patch(`/todos/${id}/toggle`);
    return data.data;
  },

  // DELETE /api/todos/:id
  delete: async (id) => {
    const { data } = await api.delete(`/todos/${id}`);
    return data;
  },

  // POST /api/todos/reorder
  reorder: async (orderedIds) => {
    const { data } = await api.post('/todos/reorder', { orderedIds });
    return data;
  },

  // DELETE /api/todos/bulk
  bulkDelete: async (ids) => {
    const { data } = await api.delete('/todos/bulk', { data: { ids } });
    return data;
  },

  // GET /api/todos/stats
  getStats: async () => {
    const { data } = await api.get('/todos/stats');
    return data.data;
  },
};

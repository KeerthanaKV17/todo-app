import React, { createContext, useContext, useReducer, useCallback } from 'react';

const FiltersContext = createContext(null);

const initial = {
  search: '',
  priority: '',
  category: '',
  completed: undefined,
  sortBy: 'position',
  sortDir: 'ASC',
  view: 'list', // list | board | calendar
  calendarMode: 'month', // month | week | day
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET': return { ...state, [action.key]: action.value };
    case 'RESET': return initial;
    default: return state;
  }
}

export function FiltersProvider({ children }) {
  const [filters, dispatch] = useReducer(reducer, initial);

  const set = useCallback((key, value) => dispatch({ type: 'SET', key, value }), []);
  const reset = useCallback(() => dispatch({ type: 'RESET' }), []);

  // Build query-friendly filters (exclude view-only fields)
  const queryFilters = {
    search: filters.search || undefined,
    priority: filters.priority || undefined,
    category: filters.category || undefined,
    completed: filters.completed,
    sortBy: filters.sortBy,
    sortDir: filters.sortDir,
  };

  return (
    <FiltersContext.Provider value={{ filters, queryFilters, set, reset }}>
      {children}
    </FiltersContext.Provider>
  );
}

export const useFilters = () => useContext(FiltersContext);

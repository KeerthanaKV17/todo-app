import React, { createContext, useContext, useCallback, useReducer } from 'react';
import toast from 'react-hot-toast';

const UndoRedoContext = createContext(null);

const MAX_HISTORY = 30;

const initialState = { past: [], future: [] };

function reducer(state, action) {
  switch (action.type) {
    case 'PUSH':
      return {
        past: [...state.past.slice(-MAX_HISTORY + 1), action.payload],
        future: [],
      };
    case 'UNDO': {
      if (!state.past.length) return state;
      const [last, ...rest] = [...state.past].reverse();
      return { past: rest.reverse(), future: [last, ...state.future] };
    }
    case 'REDO': {
      if (!state.future.length) return state;
      const [next, ...rest] = state.future;
      return { past: [...state.past, next], future: rest };
    }
    case 'CLEAR':
      return initialState;
    default:
      return state;
  }
}

export function UndoRedoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const pushAction = useCallback((action) => {
    dispatch({ type: 'PUSH', payload: action });
  }, []);

  const undo = useCallback(async () => {
    if (!state.past.length) return;
    const last = state.past[state.past.length - 1];
    dispatch({ type: 'UNDO' });
    try {
      await last.undo();
      toast(`↩ Undid: ${last.type.toLowerCase()}`, { icon: '↩️' });
    } catch {
      toast.error('Undo failed');
    }
  }, [state.past]);

  const redo = useCallback(async () => {
    if (!state.future.length) return;
    const next = state.future[0];
    dispatch({ type: 'REDO' });
    try {
      if (next.redo) await next.redo();
      toast(`↪ Redid: ${next.type.toLowerCase()}`, { icon: '↪️' });
    } catch {
      toast.error('Redo failed');
    }
  }, [state.future]);

  return (
    <UndoRedoContext.Provider value={{
      pushAction, undo, redo,
      canUndo: state.past.length > 0,
      canRedo: state.future.length > 0,
    }}>
      {children}
    </UndoRedoContext.Provider>
  );
}

export const useUndoRedo = () => {
  const ctx = useContext(UndoRedoContext);
  if (!ctx) throw new Error('useUndoRedo must be used within UndoRedoProvider');
  return ctx;
};

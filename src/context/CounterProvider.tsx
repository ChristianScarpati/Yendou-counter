import { type ReactNode, useReducer, useCallback } from 'react';
import { CounterContext } from './CounterContext';

type Action = { type: 'INCREMENT' };

function counterReducer(state: number, action: Action): number {
  switch (action.type) {
    case 'INCREMENT':
      return state + 1;
    default:
      return state;
  }
}

interface CounterProviderProps {
  children: ReactNode;
}

export function CounterProvider({ children }: CounterProviderProps) {
  const [count, dispatch] = useReducer(counterReducer, 0);

  const increment = useCallback(() => {
    dispatch({ type: 'INCREMENT' });
  }, []);

  return (
    <CounterContext.Provider value={{ count, increment }}>
      {children}
    </CounterContext.Provider>
  );
}

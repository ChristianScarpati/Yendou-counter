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

/**
 * CounterProvider wraps the application and exposes the counter state
 * and increment action via CounterContext.
 *
 * Using useReducer instead of useState makes the action intent explicit
 * and makes future actions (reset, decrement, setTo) trivially addable.
 */
export function CounterProvider({ children }: CounterProviderProps) {
  const [count, dispatch] = useReducer(counterReducer, 0);

  // useCallback ensures increment is referentially stable between renders,
  // preventing unnecessary re-renders in memoised child components.
  const increment = useCallback(() => {
    dispatch({ type: 'INCREMENT' });
  }, []);

  return (
    <CounterContext.Provider value={{ count, increment }}>
      {children}
    </CounterContext.Provider>
  );
}

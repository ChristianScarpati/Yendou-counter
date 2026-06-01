import { createContext } from 'react';

export interface CounterState {
  count: number;
}

export interface CounterContextValue extends CounterState {
  increment: () => void;
}

/**
 * CounterContext is intentionally not exported with a default value.
 * Consumers must be wrapped in <CounterProvider>; the useCounter hook
 * enforces this at runtime with a clear error message.
 */
export const CounterContext = createContext<CounterContextValue | null>(null);

import { createContext } from 'react';

export interface CounterState {
  count: number;
}

export interface CounterContextValue extends CounterState {
  increment: () => void;
}

export const CounterContext = createContext<CounterContextValue | null>(null);

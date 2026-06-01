import { useContext } from 'react';
import { CounterContext, type CounterContextValue } from '../context/CounterContext';

export function useCounter(): CounterContextValue {
  const context = useContext(CounterContext);

  if (context === null) {
    throw new Error(
      '[useCounter] must be used inside a <CounterProvider>. ' +
        'Wrap your component tree with <CounterProvider> at the application root.',
    );
  }

  return context;
}

import { useContext } from 'react';
import { CounterContext, type CounterContextValue } from '../context/CounterContext';

/**
 * useCounter – the single public API for consuming counter state.
 *
 * Throws a clear, actionable error when called outside <CounterProvider>.
 * This makes misconfiguration immediately obvious during development rather
 * than silently returning undefined or 0 and hiding the root cause.
 */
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

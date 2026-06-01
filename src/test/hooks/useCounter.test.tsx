import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { type ReactNode } from 'react';
import { CounterProvider } from '../../context/CounterProvider';
import { useCounter } from '../../hooks/useCounter';

/**
 * Wrapper for renderHook — provides the CounterProvider context.
 */
function wrapper({ children }: { children: ReactNode }) {
  return <CounterProvider>{children}</CounterProvider>;
}

describe('useCounter hook', () => {
  it('returns an initial count of 0', () => {
    const { result } = renderHook(() => useCounter(), { wrapper });
    expect(result.current.count).toBe(0);
  });

  it('exposes an increment function', () => {
    const { result } = renderHook(() => useCounter(), { wrapper });
    expect(typeof result.current.increment).toBe('function');
  });

  it('increments count by 1 when increment() is called', () => {
    const { result } = renderHook(() => useCounter(), { wrapper });

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });

  it('increments correctly across multiple calls', () => {
    const { result } = renderHook(() => useCounter(), { wrapper });

    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
    });

    expect(result.current.count).toBe(3);
  });

  it('throws a clear error when used outside CounterProvider', () => {
    // Suppress React's error boundary output during this intentional error test
    const consoleError = console.error;
    console.error = () => {};

    expect(() => {
      renderHook(() => useCounter());
    }).toThrow(
      '[useCounter] must be used inside a <CounterProvider>.',
    );

    console.error = consoleError;
  });
});

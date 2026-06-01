import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ChakraProvider } from '@chakra-ui/react';
import { CounterProvider } from '../../context/CounterProvider';
import { Counter } from '../../components/Counter';
import { system } from '../../theme';

/**
 * Test wrapper — provides Chakra v3 system and CounterProvider context.
 * Using the real system (not a mock) validates that component styles
 * don't throw at runtime and that Chakra props are valid.
 */
function renderCounter() {
  return render(
    <ChakraProvider value={system}>
      <CounterProvider>
        <Counter />
      </CounterProvider>
    </ChakraProvider>,
  );
}

describe('Counter component', () => {
  it('displays an initial count of 0', () => {
    renderCounter();
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('renders the increment button with correct label', () => {
    renderCounter();
    const button = screen.getByRole('button', { name: /increment counter/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('+1');
  });

  it('increments the count to 1 after a single click', async () => {
    const user = userEvent.setup();
    renderCounter();

    const button = screen.getByRole('button', { name: /increment counter/i });
    await user.click(button);

    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('increments correctly across multiple clicks', async () => {
    const user = userEvent.setup();
    renderCounter();

    const button = screen.getByRole('button', { name: /increment counter/i });
    await user.click(button);
    await user.click(button);
    await user.click(button);

    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('is keyboard accessible — Enter key increments the count', async () => {
    const user = userEvent.setup();
    renderCounter();

    const button = screen.getByRole('button', { name: /increment counter/i });
    button.focus();
    await user.keyboard('{Enter}');

    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('has an aria-live region for screen reader announcements', () => {
    renderCounter();
    // The count container should announce changes to screen readers
    const liveRegion = document.querySelector('[aria-live="polite"]');
    expect(liveRegion).toBeInTheDocument();
  });

  it('shows the "Current count" label', () => {
    renderCounter();
    expect(screen.getByText(/current count/i)).toBeInTheDocument();
  });
});

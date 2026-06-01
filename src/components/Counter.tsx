import { Box, Button, Text, VStack } from '@chakra-ui/react';
import { useCounter } from '../hooks/useCounter';
import { toaster } from '../lib/toaster';
import { ToastContent } from './toast/ToastContent';

const TOAST_ID = 'counter-increment-toast';

/**
 * Counter – the main user-facing component.
 *
 * UX decisions:
 * – Count is displayed large (80–120px) and uses `tabular-nums` to prevent
 *   layout shift as digits widen (e.g. 9 → 10).
 * – aria-live="polite" on the count container announces updates to screen
 *   readers without interrupting ongoing speech.
 * – Toast deduplication: if the TOAST_ID toast is already visible (rapid
 *   clicks), we update it rather than spawning a new one — preventing a
 *   vertical stack of identical toasts.
 * – Stale state avoidance: we compute `newCount = count + 1` locally to
 *   pass the fresh value to the toast. The context value hasn't re-rendered
 *   yet at the point handleIncrement fires.
 *
 * Toast API (Chakra v3 / zag-js):
 * – `title` accepts ReactNode, used to pass our fully custom ToastContent.
 * – `description` is left blank because ToastContent is self-contained.
 */
export function Counter() {
  const { count, increment } = useCounter();

  function handleIncrement() {
    increment();

    // Compute the post-increment value locally.
    // At this point `count` still holds the pre-increment value
    // (React batches the state update). `count + 1` is the only
    // safe way to show the correct fresh value in the toast.
    const newCount = count + 1;

    const toastOptions = {
      duration: 3000,
      // Pass the entire custom UI as `title` — zag-js Options<T=ReactNode>
      title: <ToastContent count={newCount} />,
    };

    if (toaster.isVisible(TOAST_ID)) {
      toaster.update(TOAST_ID, toastOptions);
    } else {
      toaster.create({ id: TOAST_ID, ...toastOptions });
    }
  }

  return (
    <VStack gap={8} align="center">
      {/* Label + count display */}
      <VStack gap={2} align="center">
        <Text
          fontSize="sm"
          fontWeight={500}
          color="rgba(255,255,255,0.4)"
          letterSpacing="0.12em"
          textTransform="uppercase"
          fontFamily="'Inter', sans-serif"
        >
          Current count
        </Text>

        {/* aria-live region — screen readers announce when count changes */}
        <Box
          aria-live="polite"
          aria-atomic="true"
          aria-label={`Current counter value: ${count}`}
        >
          <Text
            fontSize={{ base: '80px', md: '120px' }}
            fontWeight={700}
            lineHeight={1}
            fontFamily="'Inter', sans-serif"
            fontVariantNumeric="tabular-nums"
            color="white"
            transition="opacity 0.15s ease"
            css={{
              background: 'linear-gradient(135deg, #ffffff 30%, rgba(116,200,152,0.7) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              '@media (prefers-reduced-motion: reduce)': {
                transition: 'none',
              },
            }}
          >
            {count}
          </Text>
        </Box>
      </VStack>

      {/* Increment button */}
      <Button
        id="increment-button"
        onClick={handleIncrement}
        aria-label="Increment counter"
        size="lg"
        height="52px"
        paddingX={8}
        fontFamily="'Inter', sans-serif"
        fontWeight={600}
        fontSize="16px"
        letterSpacing="0.02em"
        color="white"
        background="linear-gradient(135deg, #74C898 0%, #3DAA6E 100%)"
        border="1px solid rgba(116, 200, 152, 0.3)"
        borderRadius="12px"
        boxShadow="0 0 24px rgba(116, 200, 152, 0.25), 0 4px 12px rgba(0,0,0,0.3)"
        _hover={{
          background: 'linear-gradient(135deg, #82D4A6 0%, #4ABB7C 100%)',
          boxShadow: '0 0 32px rgba(116, 200, 152, 0.4), 0 4px 16px rgba(0,0,0,0.3)',
          transform: 'translateY(-1px)',
        }}
        _active={{
          background: 'linear-gradient(135deg, #64B888 0%, #2F9A5E 100%)',
          transform: 'translateY(0) scale(0.97)',
          boxShadow: '0 0 16px rgba(116, 200, 152, 0.2), 0 2px 8px rgba(0,0,0,0.3)',
        }}
        _focusVisible={{
          outline: 'none',
          boxShadow:
            '0 0 0 3px rgba(116, 200, 152, 0.5), 0 0 24px rgba(116, 200, 152, 0.25)',
        }}
        transition="all 0.18s cubic-bezier(0.34, 1.56, 0.64, 1)"
        css={{
          '@media (prefers-reduced-motion: reduce)': {
            transition: 'none',
            transform: 'none',
          },
        }}
      >
        +1
      </Button>

      <Text
        fontSize="xs"
        color="rgba(255,255,255,0.2)"
        fontFamily="'Inter', sans-serif"
        letterSpacing="0.04em"
      >
        Press to increment · toast appears bottom-right
      </Text>
    </VStack>
  );
}

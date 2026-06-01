import { Box, Button, Text, VStack, VisuallyHidden } from '@chakra-ui/react';
import { useCounter } from '../hooks/useCounter';
import { toaster } from '../lib/toaster';
import { ToastContent } from './toast/ToastContent';

const TOAST_ID = 'counter-increment-toast';

export function Counter() {
  const { count, increment } = useCounter();

  function handleIncrement() {
    increment();

    const newCount = count + 1;

    const toastOptions = {
      duration: 3000,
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

        <Box aria-live="polite" aria-atomic="true">
          <VisuallyHidden>Current count: {count}</VisuallyHidden>
          <Text
            aria-hidden="true"
            fontSize={{ base: '80px', md: '120px' }}
            fontWeight={700}
            lineHeight={1}
            fontFamily="'Inter', sans-serif"
            fontVariantNumeric="tabular-nums"
            color="white"
            transition="opacity 0.15s ease"
            css={{
              background:
                'linear-gradient(135deg, #ffffff 30%, rgba(116,200,152,0.7) 100%)',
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

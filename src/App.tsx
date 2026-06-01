import { Box, Flex, Text, VStack } from '@chakra-ui/react';
import { Toaster } from '@chakra-ui/react';
import type { ToastOptions } from '@ark-ui/react/toast';
import { Counter } from './components/Counter';
import { toaster } from './lib/toaster';

/**
 * App layout.
 *
 * The radial glow behind the counter echoes the toast's green accent,
 * creating visual cohesion between the page state and the notification.
 *
 * Background: deep near-black (#0E0F14) — premium feel without harsh
 * pure black. Two decorative glows add depth via layering.
 *
 * Toaster pattern (Chakra v3 / zag-js):
 * – <Toaster> renders into a portal and requires a `children` render prop
 *   that receives the ToastOptions and returns the rendered toast node.
 * – Because we pass our custom UI as `title` (a ReactNode), the render
 *   prop simply returns `toast.title` and the full custom UI is displayed.
 */
export function App() {
  return (
    <Box minH="100vh" bg="#0E0F14" position="relative" overflow="hidden">
      {/* Ambient green glow — decorative only */}
      <Box
        position="absolute"
        top="50%"
        left="50%"
        transform="translate(-50%, -60%)"
        width={{ base: '400px', md: '600px' }}
        height={{ base: '400px', md: '600px' }}
        background="radial-gradient(ellipse, rgba(116, 200, 152, 0.08) 0%, transparent 70%)"
        pointerEvents="none"
        aria-hidden="true"
      />
      <Box
        position="absolute"
        bottom="-10%"
        right="-5%"
        width="400px"
        height="400px"
        background="radial-gradient(ellipse, rgba(116, 200, 152, 0.04) 0%, transparent 60%)"
        pointerEvents="none"
        aria-hidden="true"
      />

      {/* Main content */}
      <Flex
        direction="column"
        align="center"
        justify="center"
        minH="100vh"
        paddingX={{ base: 6, md: 8 }}
        paddingY={16}
        gap={6}
      >
        {/* Header */}
        <VStack gap={2} textAlign="center" mb={4}>
          <Text
            fontSize="xs"
            fontWeight={600}
            color="#74C898"
            letterSpacing="0.18em"
            textTransform="uppercase"
            fontFamily="'Inter', sans-serif"
          >
            Yendou Challenge
          </Text>
          <Text
            as="h1"
            fontSize={{ base: '2xl', md: '3xl' }}
            fontWeight={700}
            color="white"
            fontFamily="'Inter', sans-serif"
            letterSpacing="-0.02em"
            lineHeight={1.2}
            margin={0}
          >
            Counter
          </Text>
          <Text
            fontSize="sm"
            color="rgba(255,255,255,0.35)"
            fontFamily="'Inter', sans-serif"
            maxWidth="280px"
            textAlign="center"
            lineHeight={1.6}
          >
            Global state · Custom context · Accessible UI · Figma toast
          </Text>
        </VStack>

        {/* Glassmorphism card */}
        <Box
          background="rgba(255,255,255,0.03)"
          border="1px solid rgba(255,255,255,0.06)"
          borderRadius="24px"
          backdropFilter="blur(12px)"
          padding={{ base: 8, md: 12 }}
          boxShadow="0 8px 32px rgba(0,0,0,0.4)"
          width="100%"
          maxWidth="480px"
          textAlign="center"
        >
          <Counter />
        </Box>

        {/* Footer */}
        <Text
          fontSize="xs"
          color="rgba(255,255,255,0.15)"
          fontFamily="'Inter', sans-serif"
          mt={4}
        >
          Built with React · TypeScript · Chakra UI · Vite
        </Text>
      </Flex>

      {/*
       * Toaster portal — renders all active toasts.
       * The children render prop receives the current toast's Options object.
       * We stored our custom UI in `title` as a ReactNode so we just return it.
       */}
      <Toaster toaster={toaster}>
        {(toast: ToastOptions) => toast.title}
      </Toaster>
    </Box>
  );
}

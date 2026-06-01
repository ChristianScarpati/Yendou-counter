import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';

/**
 * Custom Chakra UI v3 system/theme.
 *
 * In Chakra v3, theming is done via `createSystem` + `defineConfig`.
 * We register the Inter font and brand green token here.
 */
const customConfig = defineConfig({
  globalCss: {
    body: {
      bg: 'transparent',
      color: 'white',
      fontFamily: "'Inter', sans-serif",
    },
    '*': {
      boxSizing: 'border-box',
    },
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: "'Inter', sans-serif" },
        body: { value: "'Inter', sans-serif" },
      },
      colors: {
        brand: {
          300: { value: '#74C898' },
          400: { value: '#4dbb7c' },
          500: { value: '#3DAA6E' },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, customConfig);

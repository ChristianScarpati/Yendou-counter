import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react';
import { CounterProvider } from './context/CounterProvider';
import { App } from './App';
import { system } from './theme';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error(
    'Root element not found. Ensure your index.html contains <div id="root">.',
  );
}

createRoot(rootElement).render(
  <StrictMode>
    {/*
     * ChakraProvider in v3 takes a `value` prop with the system config
     * (created via createSystem) instead of a `theme` prop.
     */}
    <ChakraProvider value={system}>
      <CounterProvider>
        <App />
      </CounterProvider>
    </ChakraProvider>
  </StrictMode>,
);

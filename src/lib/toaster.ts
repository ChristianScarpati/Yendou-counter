import { createToaster } from '@chakra-ui/react';

/**
 * Singleton toaster instance.
 *
 * In Chakra UI v3, toasts are managed via a standalone `createToaster` call.
 * The returned object is used to show/update/close toasts imperatively from
 * anywhere in the component tree without prop drilling.
 *
 * Placement: bottom-end mirrors the Figma spec positioning.
 */
export const toaster = createToaster({
  placement: 'bottom-end',
  pauseOnPageIdle: true,
});

import { Box, HStack, Text, VStack } from '@chakra-ui/react';
import { CheckCircle } from './CheckCircleIcon';

interface ToastContentProps {
  count: number;
}

/**
 * ToastContent – the custom Figma-spec toast UI.
 *
 * Renders in complete isolation from Chakra's default toast styles,
 * giving us full control over the dark background, radial green gradient,
 * inset border and typography that match the provided design spec.
 *
 * Design decisions:
 * – The inset box-shadow achieves the Figma border-image effect because
 *   CSS border-image breaks border-radius in most browsers.
 * – We read `count` as a prop snapshot — not from context — so the value
 *   shown is always the freshly incremented number, not a stale render.
 */
export function ToastContent({ count }: ToastContentProps) {
  return (
    <Box
      display="flex"
      flexDirection="row"
      alignItems="center"
      padding="12px 20px 12px 16px"
      gap="8px"
      background="radial-gradient(53.57% 282.15% at 2.14% 50%, rgba(116, 200, 152, 0.15) 0%, rgba(116, 200, 152, 0.03) 100%), #46474F"
      boxShadow="0px 0px 0px 1px rgba(40, 41, 50, 0.04), 0px 2px 2px -1px rgba(40, 41, 50, 0.04), 0px 4px 4px -2px rgba(40, 41, 50, 0.04), 0px 8px 8px -4px rgba(40, 41, 50, 0.06), 0px 16px 32px rgba(40, 41, 50, 0.06), inset 0 0 0 1px rgba(116, 200, 152, 0.45)"
      borderRadius="8px"
      minWidth="240px"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <HStack gap="8px" align="center" width="100%">
        {/* Green check-circle icon – Figma spec: 24x24, color #74C898 */}
        <Box
          as={CheckCircle}
          width="24px"
          height="24px"
          color="#74C898"
          flexShrink={0}
          aria-hidden="true"
        />

        <VStack gap="2px" align="flex-start" flex={1}>
          <Text
            fontFamily="'Inter', sans-serif"
            fontWeight={500}
            fontSize="14px"
            lineHeight="16px"
            color="#FFFFFF"
            margin={0}
          >
            Incremented
          </Text>
          <Text
            fontFamily="'Inter', sans-serif"
            fontWeight={400}
            fontSize="13px"
            lineHeight="16px"
            color="rgba(255,255,255,0.65)"
            margin={0}
          >
            now counter is {count}
          </Text>
        </VStack>
      </HStack>
    </Box>
  );
}

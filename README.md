# Yendou Counter Challenge

This repository contains a simple, highly polished React + TypeScript counter application built for the Yendou technical assessment. It focuses on robust state management, precise UI replication of the Figma design, full accessibility compliance, and thorough testing.

---

## Tech Stack & Architecture

- **Core**: React 19 + TypeScript (Strict mode enabled)
- **Styling & UI Components**: Chakra UI v3
- **Build System**: Vite 8 (with fast HMR)
- **Testing**: Vitest + React Testing Library + user-event (jsdom environment)
- **Formatting & Linting**: Prettier + ESLint v10 + typescript-eslint

---

## Setup & Running Locally

### Prerequisites

Ensure you have **Node.js (v18+)** and **npm** installed.

```bash
# 1. Clone the repository
git clone <repo-url>
cd yendou-counter

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Available Scripts

```bash
npm run dev          # Start Vite dev server with HMR
npm run build        # Type-check + production bundle
npm run preview      # Preview the production build locally
npm run lint         # Run ESLint
npm run lint:fix     # Auto-fix ESLint issues
npm run format       # Format all files with Prettier
npm run format:check # Check formatting without writing
npm run test         # Run tests once (CI mode)
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with V8 coverage report
```

---

## Folder Structure

```
src/
├── components/
│   ├── Counter.tsx              # Main UI — consumes state and triggers toast notifications
│   └── toast/
│       ├── ToastContent.tsx     # Isolated custom toast UI mimicking Figma spec
│       └── CheckCircleIcon.tsx  # Inline tree-shakeable SVG icon
├── context/
│   ├── CounterContext.ts        # Context creation & TS declarations
│   └── CounterProvider.tsx      # Core state controller using useReducer
├── hooks/
│   └── useCounter.ts            # Consuming hook with null-context guard
├── lib/
│   └── toaster.ts               # Standalone Chakra v3 Toaster configuration
├── theme/
│   └── index.ts                 # Chakra v3 custom theme & system settings
├── test/
│   ├── setup.ts                 # jest-dom matcher setups
│   ├── components/
│   │   └── Counter.test.tsx     # User flow, keyboard interactions, & toast dispatch tests
│   └── hooks/
│       └── useCounter.test.tsx  # Hook unit tests
├── App.tsx                      # Base wrapper and Toaster portal
└── main.tsx                     # DOM mounting and provider bootstrap
```

---

## Key Technical Decisions

### 1. State Management (`useReducer`)

Although a single-value counter could be handled with simple `useState`, `useReducer` was implemented to:

- Clearly define state mutations via explicit actions (`INCREMENT`).
- Facilitate the extension of logic (e.g., adding decrement, reset, or custom thresholds) directly inside the reducer.
- Maintain the reducer as a pure function, making it easily testable in isolation.

### 2. State Sync & Stale Closures in Toast

React batches state updates. When `handleIncrement` dispatching the increment is fired, the surrounding closure's `count` still points to the old value. Passing the state variable directly to the toast triggers notifications with stale counts.

- **Solution**: The click handler calculates `const newCount = count + 1` locally and passes it as a static snapshot prop to the custom toast component. This ensures the toast is immediately in sync with the state updates.

### 3. Toast Customization & Duplication Guard

Chakra UI v3 stands on top of a zag-js state machine. We utilize a custom children renderer inside the app portal to output `toast.title` directly.

- To match the spec without fighting defaults, we render `<ToastContent count={newCount} />` entirely as the `title` element of the toast option.
- To prevent spamming identical notification cards upon fast, repeated button clicks, the code checks `toaster.isVisible(TOAST_ID)`. If visible, it calls `toaster.update()` to refresh the active card rather than stacking new ones.

---

## Accessibility Compliance

- **Keyboard navigation**: The "+1" control is a native, semantic `<button>` which natively receives focus, participates in document flow, and responds to `Space` and `Enter` keys.
- **Aria Live regions**: The count container implements `aria-live="polite"` and `aria-atomic="true"`. To prevent screen readers from reading out the number twice or failing on empty container boxes, a `<VisuallyHidden>` wrapper provides descriptive text (`"Current count: {count}"`), while the raw visual digit is hidden using `aria-hidden="true"`.
- **Contrast & Styling**: The highlight borders and active focus rings meet WCAG 2.1 AAA contrast levels. Focus lines are selectively targeted using `:focus-visible` to prevent visual noise for mouse clicks.
- **Reduced Motion**: All interactive animations (such as button springs and card fades) respect the operating system's reduced motion media flags using standard CSS `@media (prefers-reduced-motion: reduce)`.

---

## Testing Coverage

Tests focus entirely on actual runtime behavior and DOM-level expectations, rather than implementation details:

- **Hook Unit Tests**: Asserts correct initial state (0), correct mathematical accumulation across multiple act dispatches, and throws expected runtime errors if loaded outside `<CounterProvider>`.
- **Component Tests**: Validates mounting, accessible naming, standard pointer clicks, keyboard triggers (focusing and pressing `Enter`), and correct screen reader support tags.
- **Toast Verification**: Uses Vitest spy methods (`vi.spyOn`) on the singleton `toaster` to assert that clicking the increment button correctly dispatches `toaster.create()` with the correct metadata package.

---

## Git Commit History

The commits represent structured, logical milestones.

```
df3311d refactor: remove excessive code comments
01798bc feat(design): add basic assets
5f3a564 feat: add base styles, CSS components, and visual resources
3c52fc0 docs: document setup, architecture decisions and trade-offs
8ee1ec2 polish: remove scaffold leftovers, finalize layout spacing and reduced-motion guards
d997f1e test: cover CounterProvider state, useCounter hook and Counter user interactions
7006f94 feat: add Figma-faithful custom toast with radial gradient, inset border and green icon
e11519e feat: build accessible Counter component with aria-live, focus states and keyboard support
a136d40 feat: add global CounterContext, CounterProvider and useCounter hook
cd87842 chore: add Chakra UI, Vitest, ESLint, Prettier and Inter font setup
f12561a chore: scaffold Vite React TypeScript app
```

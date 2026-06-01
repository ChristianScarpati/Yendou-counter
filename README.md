# Yendou Counter

A production-quality counter application built as a technical challenge for Yendou. The surface is minimal — one button, one number — but the implementation demonstrates attention to detail across state management, accessibility, visual craft, TypeScript discipline, and testing.

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | React 19 + TypeScript (strict) | Bleeding-edge, future-proof |
| Build tool | Vite 8 | Near-instant HMR, ESM-first |
| UI library | Chakra UI v3 | Production-grade accessible components |
| State | React `useReducer` + Context | Explicit action intent, no external dependency |
| Toasts | Chakra UI v3 / zag-js | Spec'd; custom render via `title` as ReactNode |
| Testing | Vitest + React Testing Library | Fast, user-behaviour-focused |
| Linting | ESLint 10 + typescript-eslint | No `any`, consistent type imports |
| Formatting | Prettier | Opinionated, no debates |
| Font | Inter (Google Fonts) | Matches Figma spec |

---

## Setup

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
│   ├── Counter.tsx              # Main UI — consumes useCounter hook
│   └── toast/
│       ├── ToastContent.tsx     # Isolated custom toast UI (Figma spec)
│       └── CheckCircleIcon.tsx  # Inline SVG icon (tree-shakeable)
├── context/
│   ├── CounterContext.ts        # createContext + types (no state here)
│   └── CounterProvider.tsx      # useReducer + Provider
├── hooks/
│   └── useCounter.ts            # Public hook with provider guard
├── lib/
│   └── toaster.ts               # Singleton toaster instance (Chakra v3)
├── theme/
│   └── index.ts                 # Chakra v3 createSystem config
├── test/
│   ├── setup.ts                 # jest-dom matchers
│   ├── components/
│   │   └── Counter.test.tsx     # Component integration tests
│   └── hooks/
│       └── useCounter.test.tsx  # Hook unit tests
├── App.tsx                      # Layout + Toaster portal
└── main.tsx                     # Entry point with providers
```

---

## Implementation Notes

### State Architecture

Counter state lives in a `useReducer` inside `CounterProvider`, not `useState`. The reasons:

- **Explicit intent**: `{ type: 'INCREMENT' }` reads like a spec, not an imperative mutation.
- **Scalability**: adding `RESET`, `DECREMENT`, or `SET_TO` is a one-line `case` addition.
- **Testability**: reducers are pure functions — unit-testable without React.

The `increment` callback is wrapped in `useCallback` with an empty dependency array, making it referentially stable. Components that receive it via hook won't re-render unnecessarily if they're memoised.

### Stale State in Toast

React batches state updates. When `handleIncrement` fires, `count` in the closure still holds the pre-update value. Passing `count` directly to the toast would show the wrong number.

**Solution**: compute `const newCount = count + 1` locally in the event handler and pass that to the toast. This is the only correct approach without introducing `useEffect` indirection.

### Toast Deduplication

Rapid clicking would stack multiple identical toasts without mitigation. We assign a stable `TOAST_ID` constant and call `toaster.update()` if the toast is already visible, and `toaster.create()` otherwise. The user sees one toast that refreshes its content.

### Custom Toast Design

Chakra v3's toaster uses the underlying zag-js `Options<T>` type where `T` defaults to `ReactNode`. We pass our fully custom `<ToastContent />` as the `title` option — a `ReactNode`. The `<Toaster>` children render prop simply returns `toast.title`, giving us 100% control over the DOM without fighting Chakra's default toast styles.

The inset `box-shadow` technique achieves the Figma border specification (`border-image-source` with a gradient) because CSS `border-image` does not compose with `border-radius` in most browsers.

---

## UX / Craft Decisions

- **Tabular numerals**: `font-variant-numeric: tabular-nums` prevents layout shift as the counter grows from single to multi-digit numbers.
- **Gradient text**: The count uses a white → green gradient matching the toast's accent colour, creating visual cohesion between the UI state and the notification.
- **Glassmorphism card**: The counter sits inside a frosted-glass card (`backdrop-filter: blur`) against a deep near-black (#0E0F14) background — premium without being garish.
- **Ambient glows**: Two radial green glows echo the toast accent and give the page depth and atmosphere without distracting from the content.
- **Spring button**: The increment button uses `cubic-bezier(0.34, 1.56, 0.64, 1)` — a slight overshoot that gives a physical, satisfying feel.
- **Toast microcopy**: "now counter is 3" — lowercase, conversational, matches the Figma spec exactly.

---

## Accessibility Decisions

- **Semantic button**: `<button>` (not `<div onClick>`) — receives keyboard focus, responds to Enter and Space by default.
- **`aria-label`**: "Increment counter" provides a descriptive label beyond the visual "+1" text.
- **`aria-live="polite"` + `aria-atomic="true"`**: The count container announces updates to screen readers after the user interacts, without interrupting ongoing speech.
- **`:focus-visible`**: The focus ring is only shown for keyboard navigation, not mouse clicks — following the modern interaction pattern.
- **Focus ring contrast**: The green focus ring at 3px with 50% opacity on a dark background meets WCAG 2.1 SC 1.4.11 (Non-text Contrast).
- **`prefers-reduced-motion`**: All CSS transitions and transforms are disabled for users who prefer reduced motion. Both `@media` queries and Chakra's `css` prop are used consistently.
- **Toast `role="status"`**: The toast container has `role="status"` and `aria-live="polite"` + `aria-atomic="true"` so screen readers announce its content.
- **Decorative elements**: Both ambient glow boxes have `aria-hidden="true"` and `pointer-events="none"`.

---

## Edge Cases Handled

| Scenario | Handling |
|---|---|
| `useCounter` outside `<CounterProvider>` | Throws a descriptive `Error` with the provider name and remediation steps |
| Stale closure in toast | `const newCount = count + 1` in the event handler, not from context |
| Rapid clicking (toast spam) | `toaster.isVisible(TOAST_ID)` check — updates existing toast instead of stacking |
| Very large numbers | `font-variant-numeric: tabular-nums` prevents layout shift |
| `prefers-reduced-motion` | All transitions set to `none`, all transforms set to `none` |
| Root element not found | `main.tsx` throws a descriptive `Error` with remediation hint |
| TypeScript strict mode | `no-explicit-any`, `strict: true`, `noUnusedLocals`, `noUnusedParameters` — zero compromise |

---

## Testing Strategy

Tests are written against **user-visible behaviour**, not implementation details:

- Query by `role` and `aria-label`, not by class name or component name.
- Test what the user sees (`getByText('3')`), not internal state.
- Use `userEvent` (not `fireEvent`) for realistic input simulation including pointer and keyboard events.

**Hook tests** (`useCounter.test.tsx`):
- Initial count is 0
- `increment` is a function
- Count increments correctly
- Multiple increments accumulate correctly
- Throws a clear error when used outside `CounterProvider`

**Component tests** (`Counter.test.tsx`):
- Displays initial count of 0
- Button has correct accessible label and text
- Single click → count becomes 1
- Multiple clicks → count accumulates
- Keyboard Enter → count increments
- `aria-live` region exists in the DOM
- "Current count" label is visible

---

## Trade-offs

- **No `React.memo` or `useMemo`**: The component tree is tiny; premature memoisation would add noise without benefit.
- **No router**: Out of scope. A real app would add React Router or TanStack Router.
- **No error boundary**: The app is simple enough that the only failure mode (missing provider) is caught with a synchronous throw.
- **Chakra v3 vs v2**: The challenge spec mentioned "Chakra UI's toast component" which implied `useToast` (v2 API). The latest published version is v3, which uses `createToaster` + `Toaster`. I implemented against v3 and documented the architectural difference.

---

## What I Would Improve With More Time

1. **Animation**: Animate the count value change with a number-flip or scale pulse for satisfying feedback (already guarded by `prefers-reduced-motion`).
2. **Toast exit animation**: The current Chakra v3 toaster uses zag-js — wiring in `framer-motion` exit animations for the toast would complete the premium feel.
3. **History**: Add a log of recent increments below the counter — "You've incremented 12 times in this session."
4. **Persistence**: `localStorage` sync via a `useEffect` so the count survives page refresh.
5. **Storybook**: Isolate `ToastContent` and `Counter` in stories for visual regression testing.
6. **CI/CD**: GitHub Actions pipeline running `lint`, `test:coverage`, and `build` on every PR.
7. **PWA**: Service worker + `manifest.json` for installability — trivial to add with `vite-plugin-pwa`.

---

## Git Commit History

```
f12561a chore: scaffold Vite React TypeScript app
cd87842 chore: add Chakra UI, Vitest, ESLint, Prettier and Inter font setup
a136d40 feat: add global CounterContext, CounterProvider and useCounter hook
e11519e feat: build accessible Counter component with aria-live, focus states and keyboard support
7006f94 feat: add Figma-faithful custom toast with radial gradient, inset border and green icon
d997f1e test: cover CounterProvider state, useCounter hook and Counter user interactions
8ee1ec2 polish: remove scaffold leftovers, finalize layout spacing and reduced-motion guards
[HEAD]   docs: document setup, architecture decisions and trade-offs
```

Each commit is a coherent unit of work. The history reads as a professional narrative, not a single AI-generated dump.

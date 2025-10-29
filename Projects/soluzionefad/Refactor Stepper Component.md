# Stepper Refactor Plan

Location: `apps/landing/src/components/ui/Stepper/index.tsx`

This document outlines a plan to simplify the Stepper logic (especially the step buttons/progress ring) and decouple it from the Carousel/Stepper container. The aim is to make the component easier to read, test, and extend.

## Goals

- Reduce conditional logic and inline styles in `index.tsx`.
- Decouple visual rendering from state/geometry math.
- Improve accessibility and keyboard navigation.
- Prevent unnecessary rerenders.
- Provide a small, clear public API and optional headless mode.

## Recommendations

- **Headless API (render props/slots)**
  - Move rendering responsibility out of the container via `renderStep({ index, isCurrent, progress, step })`.
  - Keep Carousel/Stepper focused on layout and navigation; visuals live outside.

- **Centralize derived state (reducer/selectors)**
  - Compute `isCurrentStep`, `stepColor`, `trackColor`, `svgSize`, circle geometry (radius, circumference) in a small model function or reducer.
  - Keep render functions free of scattered ternaries; logic becomes testable.

- **Extract geometry utilities**
  - New module: `stepperMath.ts` with `getRadius(size)`, `getCircumference(radius)`, `getDashoffset(progress, circumference)`.
  - Pure, unit-testable functions reused by all variants.

- **Use a variants utility for classes**
  - Adopt `cva` or `tailwind-variants` to define variants (`standard` | `coloured`) and states (`current`, `disabled`).
  - Replace inline `cn(...)` + ternaries with a single `classes.button({ variant, current })` call.

- **Prefer CSS custom properties over inline style objects**
  - Set `--step-color`, `--track-color`, `--svg-size` on the step root.
  - Reference them via Tailwind arbitrary values or a tiny CSS module to avoid per-render object allocations.

- **Normalize data upfront**
  - `const normalizedSteps = useMemo(() => steps.map((s, i) => ({ ...s, color: s.color ?? DEFAULT_COLOR, isCurrent: current === i + 1 })), [steps, current])`.
  - Rendering becomes a trivial map with minimal branching.

- **Split responsibilities into focused subcomponents**
  - `StepButton` – renders the circle/number/label; `React.memo` with a stable props comparator.
  - `ProgressRing` – only SVG progress math and rendering.
  - `StepperList` – maps steps to buttons and handles keyboard roving.

- **Keyboard and a11y (Tab/Tablist pattern)**
  - Use `role="tablist"` on the wrapper and `role="tab"` on each step.
  - Manage `aria-selected`, `aria-controls`, roving `tabIndex` with arrow keys (Left/Right or Up/Down).
  - Extract a small `useRovingFocus` hook so keyboard logic is not embedded in JSX.

- **Animation consistency**
  - Centralize animation tokens (duration, easing) in CSS or a motion utility.
  - Avoid inline transition objects; rely on classnames.

- **Controlled-first API with optional uncontrolled fallback**
  - Props: `count`, `current`, `progress`, `steps?: { label?: string; color?: string }[]`, `variant?: "standard" | "coloured"`, `onStepClick?`, `renderStep?`.
  - Keep internal state only for uncontrolled usage and clearly separate from controlled mode.

- **Limit rerenders**
  - Memoize handlers: `const handleClick = useCallback((i) => onStepClick?.(i), [onStepClick])`.
  - `React.memo` for `StepButton` and `ProgressRing`.
  - Ensure `steps` is stable (normalize with `useMemo`).

- **Theming tokens**
  - Define semantic CSS vars: `--step-fg`, `--step-bg`, `--step-track`.
  - Map variant differences at a parent boundary; avoid JSX ternaries.

- **Testing and Storybook**
  - Unit test `stepperMath.ts` and selectors.
  - Storybook stories per variant and edge cases (1 step, many steps, 0/50/100% progress, custom colors).

- **Use data attributes instead of branching**
  - Add `data-variant` and `data-current` and style with attribute selectors instead of JSX logic.

- **Decouple from Carousel**
  - Treat Stepper as standalone, consumed by Carousel via composition or render prop.

## Suggested File Structure

```
apps/landing/src/components/ui/Stepper/
  index.tsx               # public API / container
  StepButton.tsx          # memoized visual button
  ProgressRing.tsx        # pure SVG circle rendering
  useStepperModel.ts      # memoized selectors, derived state, handlers
  stepperMath.ts          # pure geometry helpers
  stepper.variants.ts     # cva/tailwind-variants definitions
  stepper.css             # CSS variables and attribute selectors (optional)
  REFACTORING.md          # this document
```

## Phased Implementation Plan

- [ ] **Step 1: Extract pure math utilities**
  - Create `stepperMath.ts` with radius, circumference, and dashoffset helpers.
  - Add simple unit tests.

- [ ] **Step 2: Introduce `useStepperModel`**
  - Normalize steps, compute geometry, colors, and flags in one place using `useMemo`.
  - Expose `onStepClick` as a stable callback.

- [ ] **Step 3: Split subcomponents**
  - Implement `ProgressRing` (no business logic; props-driven).
  - Implement `StepButton` (consumes tokens/props; `React.memo`).

- [ ] **Step 4: Styling via variants and CSS vars**
  - Add `stepper.variants.ts` and optional `stepper.css`.
  - Replace inline styles with CSS variables on the root container.

- [ ] **Step 5: Headless render prop**
  - Add `renderStep` to `index.tsx` to fully decouple visuals.
  - Provide default renderer using `StepButton` + `ProgressRing`.

- [ ] **Step 6: A11y and keyboard roving**
  - Add `role="tablist"`/`role="tab"`, `aria-selected`, `tabIndex` management.
  - Extract `useRovingFocus`.

- [ ] **Step 7: Storybook + tests**
  - Stories for both variants and edge cases.
  - Tests for math helpers and model selectors.

## Notes for This Codebase

- Tailwind breakpoints are max-width (desktop-first). Keep base styles unprefixed; prefix for smaller screens when needed. See `apps/landing/src/theme/screens.ts`.
- Prefer `FullBleed`/`ContentWidth` wrappers for layout consistency if Stepper ever becomes full-width.
- If images from CMS are used in steps, ensure `IMAGE_COMMON_FIELDS` population and `NEXT_PUBLIC_CMS_HOST` are correct.

## Minimal API After Refactor

```ts
export type Step = { label?: string; color?: string };

export type StepperProps = {
  count: number;
  current: number; // 1-based
  progress?: number; // 0-100 for current step
  steps?: Step[];
  variant?: "standard" | "coloured";
  onStepClick?: (index: number) => void; // 0-based
  renderStep?: (ctx: {
    index: number;
    isCurrent: boolean;
    progress: number;
    step: Step;
    variant: "standard" | "coloured";
  }) => React.ReactNode;
};
```

## Acceptance Criteria

- Stepper `index.tsx` render body contains no SVG geometry or color arithmetic.
- No inline style objects for per-step colors/sizes; use CSS vars or classes.
- Subcomponents are memoized and rerender only when their inputs change.
- Keyboard navigation and a11y roles are implemented and tested.
- Stories demonstrate variants and edge cases without logic duplication.

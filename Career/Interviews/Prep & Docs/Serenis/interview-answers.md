 # Frontend Interview Answers - Serenis Task

## Task Understanding & Analysis

### 1. **Problem Analysis**

**Q: Can you walk me through the main challenge presented in this exercise?**

A: The core challenge was to customize the `ActivateOffersBanner` component's UI when rendered within the Settings domain while maintaining the component's encapsulation within the Promotions domain. This required balancing domain boundaries with UI flexibility - essentially creating a reusable component that could present different interfaces based on context without violating architectural principles.

**Q: What was the core requirement regarding the `ActivateOffersBanner` component?**

A: The `ActivateOffersBanner` needed to maintain its core logic within the Promotions domain while allowing domain-specific UI customization. In Settings, it required a different visual presentation and conditional rendering behavior (hiding when users are already subscribed), while in Promotions it shows a success state for subscribed users.

**Q: How did you interpret the requirement to "customize the UI exclusively when rendered within the Settings domain"?**

A: I interpreted this as needing to create domain-specific presentation layers while keeping the common functionality (modal management, feature flags, error boundaries) centralized. The solution uses composition - `ActivateOffersBanner` acts as a container that provides common services, while domain-specific banner components (`SettingsOfferBanner`, `PromotionsOfferBanner`) handle their own presentation logic.

**Q: What was the significance of the conditional rendering requirement for already subscribed users in the Settings context?**

A: This requirement demonstrated that different domains can have different business rules for the same data. In Settings, a subscribed user doesn't need to see the banner (it returns `null`), while in Promotions, showing a success state provides positive feedback. This reinforced the need for domain-specific components rather than a single configurable component.

### 2. **Requirements Interpretation**

**Q: How did you understand the phrase "core logic is fully encapsulated within the Promotions domain"?**

A: Initially, the `ActivateOffersBanner` was located in `src/domains/promotions/components/`. This meant the foundational functionality (modal state, feature flags, error handling) belonged to Promotions. However, to make it reusable across domains, I refactored it into `src/components/` as shared infrastructure while maintaining its original behavioral contract.

**Q: What constraints did this architectural requirement impose on your solution?**

A: The main constraints were:
- Cannot modify the core component's API or behavior
- Must respect domain boundaries - Settings can't directly depend on Promotions internals  
- Need to maintain backward compatibility with existing Promotions usage
- Cannot violate separation of concerns by mixing domain-specific logic into shared components

**Q: How did you balance the need for UI customization while respecting domain boundaries?**

A: I used the composition pattern with inversion of control. `ActivateOffersBanner` provides infrastructure (modal state, feature flags, error boundaries) through React Context, while delegating UI rendering to its children. Each domain creates its own banner component that consumes this infrastructure but implements domain-specific presentation and business logic.

## Architecture & Design Patterns

### 3. **Domain-Driven Design**

**Q: How does your solution respect the domain boundaries established in the codebase?**

A: The solution maintains clear boundaries:
- **Promotions domain** (`src/domains/promotions/`): Contains `PromotionsOfferBanner` with promotions-specific logic and GraphQL hooks
- **Settings domain** (`src/domains/settings/`): Contains `SettingsOfferBanner` with settings-specific conditional rendering
- **Shared infrastructure** (`src/components/`): Contains `ActivateOffersBanner` providing common services
- **Cross-cutting concerns** (`src/context/`): Modal state management accessible to all domains

**Q: Why did you choose to create separate `PromotionsOfferBanner` and `SettingsOfferBanner` components?**

A: This approach follows the Single Responsibility Principle and domain encapsulation:
- Each component handles only its domain's specific requirements
- Prevents feature creep in a single component with multiple conditional branches
- Makes testing easier - each component has focused test scenarios
- Supports future customization without affecting other domains
- Maintains clear ownership - Promotions team owns `PromotionsOfferBanner`, Settings team owns `SettingsOfferBanner`

**Q: How does this approach maintain the principle of domain encapsulation?**

A: Domain encapsulation is maintained because:
- Each domain component imports only what it needs (`useSuspenseUserInfo`, `useModal`)
- No direct cross-domain dependencies - Settings doesn't import from Promotions
- Domain-specific business logic stays within domain boundaries
- Shared concerns are properly abstracted into infrastructure layer

**Q: What are the benefits of this architectural decision for maintainability and extensibility?**

A: **Maintainability:**
- Changes to Settings banner don't affect Promotions and vice versa
- Clear file organization makes code easy to locate
- Reduced cognitive load - developers only need to understand relevant domain logic

**Extensibility:**
- Adding new domains requires only creating a new banner component
- Can add domain-specific features without modifying shared infrastructure
- Easy to A/B test domain-specific variations

### 4. **Component Composition Pattern**

**Q: Can you explain the composition pattern used with `ActivateOffersBanner`?**

A: The composition pattern works through the `children` prop in `src/components/ActivateOffersBanner/index.tsx:20`. The component acts as a wrapper that:
1. Checks feature flags (`ff_activate_offers_banner`)
2. Provides error boundary and suspense fallbacks
3. Sets up modal context with `ModalContextProvider`
4. Renders whatever children are passed to it

The pattern looks like:
```tsx
<ActivateOffersBanner>
  <DomainSpecificBanner />
</ActivateOffersBanner>
```

**Q: How does the `children` prop pattern work in your solution?**

A: In `src/components/ActivateOffersBanner/index.tsx:30-31`, the `Content` component receives children and renders them alongside the modal:
```tsx
const Content = ({ children }: { children: React.ReactNode }) => {
  const { showModal, closeModal } = useModal();
  return (
    <>
      {children}
      {showModal && <Modal onCancel={closeModal} onConfirm={closeModal} />}
    </>
  );
};
```

This allows domain-specific banners to be rendered within the context while sharing modal functionality.

**Q: What are the advantages of this approach over prop-based configuration?**

A: **Composition advantages:**
- **Flexibility**: Each domain can implement completely different UI without prop explosion
- **Type Safety**: No need for complex union types or optional props
- **Performance**: No conditional rendering logic in shared component
- **Maintainability**: Domain logic stays in domain components
- **Extensibility**: New domains don't require changing shared component interface

**Prop-based configuration would require:**
```tsx
<ActivateOffersBanner 
  variant="settings" 
  hideWhenSubscribed={true} 
  buttonText="Activate" 
  layout="horizontal" 
  // ... many more props
/>
```

**Q: How does this pattern enable different UI presentations across domains?**

A: Each domain component can implement completely different rendering logic:
- **Settings** (`src/domains/settings/components/SettingsOfferBanner.tsx:11-21`): Gray background, horizontal layout, early return for subscribed users
- **Promotions** (`src/domains/promotions/components/PromotionsOfferBanner.tsx:11-29`): Gradient background, shows success state for subscribed users

The shared component doesn't need to know about these differences.

### 5. **Inversion of Control**

**Q: How does your solution demonstrate the inversion of control principle?**

A: `ActivateOffersBanner` inverts control by:
1. **Not controlling** what UI is rendered - delegates to children
2. **Providing services** (modal state, feature flags, error handling) that children can consume
3. **Managing lifecycle** (mounting, error recovery, feature flag checks) while letting children focus on presentation

**Q: Explain how `ActivateOffersBanner` delegates UI rendering to its children.**

A: The component structure in `src/components/ActivateOffersBanner/index.tsx` shows delegation:
```tsx
export const ActivateOffersBanner = ({ children }: { children: React.ReactNode }) => {
  // Infrastructure setup...
  return (
    <ErrorBoundary fallback={<div>Error</div>}>
      <Suspense fallback={<div>Loading...</div>}>
        <ModalContextProvider>
          <Content>{children}</Content>
        </ModalContextProvider>
      </Suspense>
    </ErrorBoundary>
  );
};
```

The actual banner UI comes from `children`, not from `ActivateOffersBanner` itself.

**Q: What are the benefits of this approach for component reusability?**

A: **Reusability benefits:**
- Same infrastructure can support unlimited UI variations
- No modification needed to shared component for new domains
- Each domain can optimize for its specific use cases
- Easy to extract and reuse in other projects
- Testable in isolation - can test infrastructure separately from presentation

## State Management & Context API

### 6. **Context API Implementation**

**Q: Why did you choose to implement a `ModalContext`?**

A: Modal state needed to be shared between the banner components (which trigger the modal) and the `ActivateOffersBanner` (which renders the modal). Context API was chosen because:
- **Scoped state**: Modal state is only relevant within `ActivateOffersBanner` tree
- **Avoids prop drilling**: Banner components can access modal functions directly
- **Clean separation**: Modal logic is separated from presentation logic
- **Performance**: Context updates are localized to the banner component tree

**Q: How does the `ModalContextProvider` centralize modal state management?**

A: In `src/context/ModalContext.tsx:13-34`, the provider centralizes:
```tsx
const ModalContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [showModal, setShowModal] = useState(false);
  
  const closeModal = () => setShowModal(false);
  const openSubscriptionModal = () => setShowModal(true);
  
  const value = useMemo(
    () => ({ showModal, closeModal, openSubscriptionModal }),
    [showModal]
  );
  
  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};
```

All modal-related state transitions are handled in one place.

**Q: What are the benefits of this approach over local state management?**

A: **Context advantages:**
- **Single source of truth**: Modal state managed in one location
- **Decoupled components**: Banner components don't need to know about modal rendering
- **Consistent API**: All components use same functions (`openSubscriptionModal`, `closeModal`)
- **Easier testing**: Can mock context for different modal states
- **Future extensibility**: Easy to add more modal types or complex state logic

**Q: How does the context pattern improve component decoupling?**

A: Components are decoupled because:
- Banner components only need to call `openSubscriptionModal()` - they don't manage modal visibility
- Modal rendering logic is isolated in `ActivateOffersBanner`
- Changes to modal behavior don't affect banner components
- Can swap modal implementations without touching banner code

### 7. **State Management Design**

**Q: Walk me through the modal state lifecycle in your implementation.**

A: **Modal lifecycle:**
1. **Initial state**: `showModal: false` in `ModalContext`
2. **Trigger**: User clicks banner → calls `openSubscriptionModal()` → `showModal: true`
3. **Render**: `ActivateOffersBanner` detects `showModal: true` → renders `<Modal>`
4. **Close**: User clicks Cancel/Confirm → calls `closeModal()` → `showModal: false`
5. **Cleanup**: Modal unmounts, state ready for next interaction

**Q: How do different components interact with the modal state?**

A: **Interaction pattern:**
- **Banner components** (`SettingsOfferBanner`, `PromotionsOfferBanner`): Call `openSubscriptionModal()` via `useModal` hook
- **ActivateOffersBanner**: Reads `showModal` state and renders modal conditionally
- **Modal component**: Calls `closeModal()` on user actions

**Q: What error handling did you implement for the context usage?**

A: In `src/context/ModalContext.tsx:36-40`:
```tsx
const useModal = () => {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalContextProvider");
  return ctx;
};
```

This prevents components from accessing modal functions outside the proper context boundary.

**Q: How does the `useModal` hook ensure proper context usage?**

A: The hook validates context availability and provides type safety:
- **Runtime validation**: Throws descriptive error if used outside provider
- **Development aid**: Clear error message guides proper usage
- **Type safety**: TypeScript knows context is not null after the check
- **Consistent API**: Standardizes how components access modal functionality

### 8. **React Context Best Practices**

**Q: How did you optimize the context value to prevent unnecessary re-renders?**

A: In `src/context/ModalContext.tsx:24-27`:
```tsx
const value = useMemo(
  () => ({ showModal, closeModal, openSubscriptionModal }),
  [showModal]
);
```

The `useMemo` dependency array includes only `showModal`, so the context value only changes when modal visibility changes, not on every render.

**Q: Explain the use of `useMemo` in your `ModalContextProvider`.**

A: **Without `useMemo`**: New object created on every render → all context consumers re-render
**With `useMemo`**: Same object reference maintained until dependencies change → consumers only re-render when modal state actually changes

**Q: Why is the error boundary important in the context provider?**

A: The error boundary in `ActivateOffersBanner` (`src/components/ActivateOffersBanner/index.tsx:28`) catches:
- GraphQL query failures in banner components
- Modal rendering errors
- React lifecycle errors in any child components

This prevents modal-related errors from crashing the entire page.

## Code Organization & File Structure

### 9. **Refactoring Decisions**

**Q: Why did you move `ActivateOffersBanner` from the promotions domain to the shared components folder?**

A: The move from `src/domains/promotions/components/` to `src/components/` was necessary because:
- Component became shared infrastructure used by multiple domains
- Keeping it in Promotions would create inappropriate dependency (Settings → Promotions)
- Shared components folder represents cross-cutting concerns
- Maintains clean domain boundaries

**Q: How does this refactoring improve code organization?**

A: **Organizational improvements:**
- **Clear ownership**: Shared components are owned by the platform team
- **Dependency clarity**: Import paths clearly show cross-domain dependencies
- **Reusability**: Other domains can easily discover and use shared components
- **Maintenance**: Shared component changes consider all consumers

**Q: What was the thought process behind this structural change?**

A: **Decision process:**
1. **Initial**: Component in Promotions domain, only used by Promotions
2. **Requirements**: Settings needs to use same component with different UI
3. **Problem**: Settings can't depend on Promotions (domain boundary violation)
4. **Solution**: Extract shared infrastructure to common location
5. **Result**: Clean architecture with proper separation of concerns

### 10. **Import/Export Patterns**

**Q: How do you manage dependencies between domains in your solution?**

A: **Dependency management:**
- **Domains don't depend on each other**: Settings doesn't import from Promotions
- **Shared dependencies**: Both domains import from `src/components/` and `src/context/`
- **GraphQL reuse**: Settings reuses Promotions' GraphQL hook (`useSuspenseUserInfo`) which is acceptable for shared data concerns
- **Clean imports**: Each domain's index.ts exports only public API

**Q: Explain the export strategy used in domain index files.**

A: Domain index files (`src/domains/*/index.ts`) act as public APIs:
```typescript
// src/domains/promotions/index.ts
export { ActivePromotions } from './components/ActivePromotions';

// src/domains/settings/index.ts  
export { UserAccount } from "./components/UserAccount";
```

This creates clear boundaries - consumers import from domain root, not internal components.

**Q: How does your approach prevent circular dependencies?**

A: **Circular dependency prevention:**
- **Layered architecture**: Shared components → Domain components → Pages
- **No cross-domain imports**: Domains are siblings, not hierarchical
- **Clear dependency direction**: All dependencies flow "upward" toward pages
- **GraphQL as exception**: Shared data concerns can be reused across domains

### 11. **Component Location Strategy**

**Q: What criteria did you use to decide where each component should be located?**

A: **Location criteria:**
- **Domain-specific logic**: Components go in respective domain folders
- **Shared infrastructure**: Cross-cutting concerns go in `src/components/`
- **Context/State**: Shared state management in `src/context/`
- **Business logic**: GraphQL hooks stay with the domain that owns the data model
- **Reusability**: If used by multiple domains → shared location

**Q: How does your file structure support the domain-driven architecture?**

A: **Structure alignment:**
```
src/
├── domains/
│   ├── promotions/     # Promotions business logic
│   └── settings/       # Settings business logic  
├── components/         # Shared UI infrastructure
├── context/           # Cross-cutting state
└── hooks/            # Shared utilities
```

Each domain is self-contained with clear public APIs.

**Q: What would you consider when adding new domains or components?**

A: **Considerations for new domains:**
- Does it need shared banner functionality? → Use `ActivateOffersBanner`
- Does it have unique business logic? → Create domain-specific banner component
- Does it introduce new shared concerns? → Consider extracting to shared components
- How does it interact with existing domains? → Ensure no circular dependencies

## React Patterns & Best Practices

### 12. **Component Design Principles**

**Q: How do your components follow the Single Responsibility Principle?**

A: **Responsibility separation:**
- **`ActivateOffersBanner`**: Infrastructure (feature flags, error boundaries, modal context)
- **`PromotionsOfferBanner`**: Promotions-specific presentation and business logic
- **`SettingsOfferBanner`**: Settings-specific presentation and business logic
- **`ModalContext`**: Modal state management only
- **`useModal`**: Modal context access only

**Q: Explain the separation of concerns in your solution.**

A: **Concerns separation:**
- **Presentation**: Domain-specific banner components handle their own styling and layout
- **State management**: `ModalContext` isolates modal state from presentation
- **Data fetching**: GraphQL hooks handle server communication
- **Feature flags**: `useFeatureFlags` isolates feature toggle logic
- **Error handling**: Error boundaries separate error management from business logic

**Q: How do you ensure components are testable and maintainable?**

A: **Testability features:**
- **Small, focused components**: Each component has single responsibility
- **Dependency injection**: Context provides dependencies that can be mocked
- **Pure functions**: Banner components are pure - same props produce same output
- **Clear interfaces**: Props and context have well-defined TypeScript types
- **Isolated state**: Modal state is contained within context boundary

### 13. **Error Handling & Loading States**

**Q: How does your solution handle error scenarios?**

A: **Error handling strategy:**
- **ErrorBoundary**: Catches React component errors in `ActivateOffersBanner` 
- **GraphQL errors**: Handled by Suspense/ErrorBoundary around data fetching
- **Context errors**: `useModal` throws descriptive errors for misuse
- **Graceful degradation**: Error fallback shows generic error message instead of crashing

**Q: Explain the use of `ErrorBoundary` and `Suspense` in `ActivateOffersBanner`.**

A: In `src/components/ActivateOffersBanner/index.tsx:28-34`:
```tsx
<ErrorBoundary fallback={<div>Error</div>}>
  <Suspense fallback={<div>Loading...</div>}>
    <ModalContextProvider>
      <Content>{children}</Content>
    </ModalContextProvider>
  </Suspense>
</ErrorBoundary>
```

- **ErrorBoundary**: Catches any JavaScript errors in banner components or GraphQL
- **Suspense**: Handles loading states for `useSuspenseUserInfo` queries
- **Nesting order**: ErrorBoundary wraps Suspense to catch loading-related errors

**Q: What loading states are managed and why?**

A: **Loading states:**
- **GraphQL loading**: `useSuspenseUserInfo` triggers Suspense boundaries
- **Modal transitions**: No loading needed - modal state changes are synchronous
- **Feature flag loading**: Happens synchronously on component mount
- **Component lazy loading**: Could be added for code splitting if needed

### 14. **React Hooks Usage**

**Q: How do you leverage custom hooks in your solution?**

A: **Custom hooks usage:**
- **`useModal`**: Encapsulates modal context access with validation
- **`useFeatureFlags`**: Abstracts feature flag checking logic
- **`useSuspenseUserInfo`**: Handles GraphQL data fetching with Suspense integration
- **`useSubscribeToOffers`**: Manages subscription mutations (referenced in existing code)

**Q: Explain the role of `useSuspenseUserInfo` in your components.**

A: This hook (from `src/domains/promotions/graphql/useSuspenseUserInfo.ts`) provides:
- **Suspended data fetching**: Integrates with React Suspense for loading states
- **TypeScript safety**: Strongly typed user data
- **Subscription status**: Provides `hasSubscribedToOffers` for conditional rendering
- **Error handling**: Errors bubble up to ErrorBoundary

**Q: What benefits does the custom `useModal` hook provide?**

A: **`useModal` benefits:**
- **Type safety**: TypeScript ensures context is available
- **Error prevention**: Runtime validation prevents misuse
- **Consistent API**: Standardized way to access modal functionality
- **Encapsulation**: Hides context complexity from components
- **Debugging**: Clear error messages for development

### 15. **Feature Flag Integration**

**Q: How does the feature flag system work in your implementation?**

A: In `src/components/ActivateOffersBanner/index.tsx:21-25`:
```tsx
export const ActivateOffersBanner = ({ children }: { children: React.ReactNode }) => {
  const { isVariant } = useFeatureFlags();

  if (!isVariant("ff_activate_offers_banner")) {
    return null;
  }
  // ... rest of component
};
```

The component only renders if the feature flag is enabled.

**Q: What happens when `ff_activate_offers_banner` is disabled?**

A: **When disabled:**
- `ActivateOffersBanner` returns `null` 
- No banner components render in any domain
- No modal context is created
- No GraphQL queries execute
- Complete feature is hidden from users

**Q: How does this pattern support feature rollouts and A/B testing?**

A: **Rollout support:**
- **Gradual rollout**: Feature can be enabled for percentage of users
- **Domain-specific flags**: Could add separate flags for different domains
- **Kill switch**: Can instantly disable feature in production
- **A/B testing**: Could test different banner variations with separate flags
- **Environment control**: Different flag values per environment

## Conditional Rendering & Business Logic

### 16. **Domain-Specific Behavior**

**Q: How do you achieve different behaviors between Promotions and Settings domains?**

A: **Behavior differences implemented in domain components:**

**Settings** (`src/domains/settings/components/SettingsOfferBanner.tsx:9`):
```tsx
if (hasSubscribedToOffers) return null;
```

**Promotions** (`src/domains/promotions/components/PromotionsOfferBanner.tsx:11-18`):
```tsx
hasSubscribedToOffers ? (
  <div className="...opacity-50">
    <h3>You subscribed to exclusive offers!</h3>
  </div>
) : (
  // ... render subscription button
)
```

**Q: Explain the conditional rendering logic in `SettingsOfferBanner` vs `PromotionsOfferBanner`.**

A: **Settings logic**: Hide completely when subscribed (user doesn't need to see this in account settings)
**Promotions logic**: Show success state when subscribed (positive reinforcement in promotions context)

This reflects different user contexts - Settings is utility-focused, Promotions is engagement-focused.

**Q: Why does Settings hide the banner when users are subscribed, but Promotions shows a success state?**

A: **UX reasoning:**
- **Settings context**: User is managing account, doesn't need repeated confirmation of subscription status
- **Promotions context**: User is browsing offers, success state reinforces value of subscription
- **Business logic**: Each domain serves different user intents and journeys

### 17. **Business Logic Separation**

**Q: Where is the subscription status logic handled in your solution?**

A: **Logic distribution:**
- **Data fetching**: `useSuspenseUserInfo` in `src/domains/promotions/graphql/`
- **Business rules**: Each domain component implements its own conditional logic
- **Shared data**: Both domains consume same GraphQL query but apply different rules
- **State management**: Subscription mutations likely handled by `useSubscribeToOffers`

**Q: How do you ensure business rules are consistently applied?**

A: **Consistency mechanisms:**
- **Shared data source**: Both domains use same GraphQL query
- **TypeScript types**: Strong typing prevents data inconsistencies  
- **Domain ownership**: Each domain owns and maintains its business rules
- **Testing**: Domain-specific tests verify correct rule application

**Q: What would happen if the subscription logic needed to change?**

A: **Change scenarios:**
- **Data model changes**: Update GraphQL schema and hooks
- **Business rule changes**: Update relevant domain component only
- **Cross-domain changes**: Update shared GraphQL hook, each domain adapts independently
- **New subscription types**: Extend data model, domains implement own handling

## Performance & Optimization

### 18. **Re-render Optimization**

**Q: How do you prevent unnecessary re-renders in your context implementation?**

A: **Re-render prevention:**
- **useMemo for context value**: Context object reference stable unless `showModal` changes
- **Focused dependencies**: Only `showModal` in dependency array, not functions
- **Stable function references**: `closeModal` and `openSubscriptionModal` defined outside render
- **Component boundaries**: Modal context scoped to banner tree only

**Q: What React optimization techniques did you apply?**

A: **Optimization techniques:**
- **Context value memoization**: Prevents consumer re-renders on stable state
- **Component composition**: Children prop avoids conditional rendering in shared component
- **Feature flag early return**: Prevents unnecessary work when feature disabled
- **Suspense boundaries**: Isolated loading states don't block other components

**Q: How does the component composition pattern affect performance?**

A: **Performance impact:**
- **Positive**: No prop validation or conditional rendering overhead in shared component
- **Positive**: Domain components can be optimized independently  
- **Positive**: Tree-shaking works better with composition
- **Consideration**: Additional component nesting, but React optimizes this well

### 19. **Bundle Size & Code Splitting**

**Q: How does your architecture support code splitting?**

A: **Code splitting support:**
- **Domain boundaries**: Each domain can be lazy-loaded separately
- **Shared components**: Common infrastructure shared across split boundaries
- **GraphQL queries**: Can be code-split with domain components
- **Dynamic imports**: Could lazy-load banner components based on feature flags

**Q: What considerations did you make for bundle optimization?**

A: **Bundle considerations:**
- **Tree shaking**: Clean exports from domain index files support dead code elimination
- **Shared dependencies**: Context and shared components prevent duplication
- **Minimal API surface**: Domain components import only what they need
- **Feature flag gates**: Disabled features can be eliminated from bundle

**Q: How would your solution scale with additional domains?**

A: **Scaling characteristics:**
- **Linear growth**: Each domain adds only its specific banner component
- **Shared infrastructure**: Modal context and `ActivateOffersBanner` remain constant
- **Independent development**: New domains don't affect existing ones
- **Bundle impact**: Shared components amortize cost across domains

## GraphQL & Data Management

### 20. **Data Fetching Strategy**

**Q: How does your solution integrate with the existing GraphQL setup?**

A: **GraphQL integration:**
- **Apollo Client**: Uses existing client configuration in `src/clients/apollo.ts`
- **Suspense integration**: `useSuspenseUserInfo` works with Suspense boundaries
- **Type safety**: Generated types ensure query/component compatibility
- **Error handling**: GraphQL errors bubble up to ErrorBoundary

**Q: Explain the use of Suspense with GraphQL queries.**

A: **Suspense + GraphQL:**
```tsx
<Suspense fallback={<div>Loading...</div>}>
  <BannerWithGraphQL />  // Contains useSuspenseUserInfo
</Suspense>
```

- **Automatic loading states**: No need for manual loading booleans
- **Error boundaries**: Errors during loading are caught
- **Concurrent rendering**: Suspense enables React concurrent features

**Q: What error scenarios are handled in data fetching?**

A: **Error scenarios:**
- **Network errors**: Caught by ErrorBoundary, shows fallback UI
- **GraphQL errors**: Handled same way as network errors
- **Timeout errors**: Apollo client configuration handles timeouts
- **Authorization errors**: Would show error boundary fallback

### 21. **Data Flow**

**Q: How does user subscription data flow through your components?**

A: **Data flow:**
1. **GraphQL query**: `useSuspenseUserInfo` fetches user data
2. **Suspense handling**: Loading state managed by Suspense boundary
3. **Data extraction**: `const { hasSubscribedToOffers } = data.me`
4. **Domain logic**: Each banner component applies its conditional rendering rules
5. **UI rendering**: Appropriate banner variant displays

**Q: What happens when the subscription status changes?**

A: **Status change handling:**
1. **Mutation**: User clicks modal confirm → `useSubscribeToOffers` mutation
2. **Cache update**: Apollo updates cached user data
3. **Re-render**: Banner components re-render with new subscription status
4. **UI update**: Settings banner disappears, Promotions shows success state

**Q: How would you handle loading and error states for the user data?**

A: **State handling strategy:**
- **Loading**: Suspense boundaries show loading fallback
- **Error**: ErrorBoundary catches and shows error UI
- **Success**: Banner components render with data
- **Refetching**: Apollo handles background refetches
- **Optimistic updates**: Could optimistically update UI during mutations

## Testing Considerations

### 22. **Testability**

**Q: How would you test the different UI presentations in each domain?**

A: **Testing strategy:**
```typescript
// Settings banner test
it('hides when user is subscribed', () => {
  render(<SettingsOfferBanner />, {
    wrapper: ({ children }) => (
      <MockedProvider mocks={[subscribedUserMock]}>
        <ModalContextProvider>{children}</ModalContextProvider>
      </MockedProvider>
    )
  });
  expect(screen.queryByText('Unlock Exclusive Offers')).not.toBeInTheDocument();
});

// Promotions banner test  
it('shows success state when subscribed', () => {
  // ... similar setup
  expect(screen.getByText('You subscribed to exclusive offers!')).toBeInTheDocument();
});
```

**Q: What testing strategies would you apply to the context provider?**

A: **Context testing:**
- **Mock provider**: Create test wrapper with mock context values
- **State transitions**: Test modal open/close behavior
- **Error conditions**: Test context usage outside provider
- **Integration**: Test context + GraphQL + UI interactions together

**Q: How would you mock the feature flags for testing?**

A: **Feature flag mocking:**
```typescript
jest.mock('@/hooks/useFeatureFlags', () => ({
  useFeatureFlags: () => ({
    isVariant: jest.fn().mockReturnValue(true) // or false for disabled tests
  })
}));
```

### 23. **Component Testing**

**Q: How would you test the conditional rendering logic in your components?**

A: **Conditional rendering tests:**
- **Subscribed state**: Mock GraphQL with `hasSubscribedToOffers: true`
- **Unsubscribed state**: Mock GraphQL with `hasSubscribedToOffers: false`
- **Loading state**: Test Suspense fallback rendering
- **Error state**: Mock GraphQL errors, test ErrorBoundary fallback
- **Feature flag disabled**: Test null rendering when flag is off

**Q: What edge cases should be considered for testing?**

A: **Edge cases:**
- **GraphQL loading forever**: Test Suspense timeout behavior
- **Context used outside provider**: Test error throwing in `useModal`
- **Multiple modal triggers**: Test modal state consistency
- **Rapid state changes**: Test modal open/close race conditions
- **Component unmounting during loading**: Test cleanup behavior

**Q: How would you test the modal functionality?**

A: **Modal testing:**
```typescript
it('opens modal when banner is clicked', () => {
  render(<TestBanner />);
  fireEvent.click(screen.getByText('Activate'));
  expect(screen.getByRole('dialog')).toBeInTheDocument();
});

it('closes modal when cancel is clicked', () => {
  // ... open modal
  fireEvent.click(screen.getByText('Cancel'));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
```

## Scalability & Extensibility

### 24. **Adding New Domains**

**Q: How would you add a third domain that needs a different banner presentation?**

A: **New domain steps:**
1. **Create domain structure**: `src/domains/analytics/components/AnalyticsBanner.tsx`
2. **Implement domain logic**: 
```tsx
const AnalyticsBanner = () => {
  const { data } = useSuspenseUserInfo();
  const { openSubscriptionModal } = useModal();
  
  // Analytics-specific logic (e.g., only show to power users)
  if (!data.me.isPowerUser) return null;
  
  return <div>Analytics-specific banner UI</div>;
};
```
3. **Use in domain page**: Wrap with `ActivateOffersBanner`
4. **Export from domain**: Add to `src/domains/analytics/index.ts`

**Q: What changes would be required to your current architecture?**

A: **Changes needed:**
- **Zero changes** to shared infrastructure (`ActivateOffersBanner`, `ModalContext`)
- **New domain components** only
- **Possible GraphQL additions** if analytics needs different user data
- **No changes** to existing domains (Promotions, Settings)

**Q: How does your solution support future customization requirements?**

A: **Customization support:**
- **UI freedom**: New domains can implement any UI without constraints
- **Business logic**: Domain-specific rules can be as complex as needed
- **Data access**: Can use existing or new GraphQL queries
- **Modal behavior**: Could extend modal context for domain-specific modals
- **Feature flags**: Could add domain-specific feature flags

### 25. **Component Evolution**

**Q: How would you handle adding new props or functionality to the banner?**

A: **Evolution strategies:**
- **Shared functionality**: Add to `ActivateOffersBanner` or context
- **Domain-specific**: Add props to individual banner components
- **Backward compatibility**: Use optional props with sensible defaults
- **Context expansion**: Add new functions to modal context

**Example:**
```tsx
// Adding theme support
const ModalContext = createContext<{
  showModal: boolean;
  closeModal: () => void;
  openSubscriptionModal: (theme?: 'light' | 'dark') => void;
}>()
```

**Q: What if the modal needed different behavior in different domains?**

A: **Modal customization approaches:**
1. **Context expansion**: Add modal type to context state
2. **Component composition**: Pass modal component as prop to `ActivateOffersBanner`
3. **Strategy pattern**: Different modal strategies per domain
4. **Render props**: Let domains customize modal rendering

**Q: How extensible is your current solution?**

A: **Extensibility assessment:**
- **High UI extensibility**: Composition pattern allows unlimited UI variations
- **Medium logic extensibility**: Can extend context but with migration cost
- **High domain extensibility**: Adding domains is straightforward
- **Medium data extensibility**: GraphQL schema changes affect all consumers

### 26. **Maintenance Considerations**

**Q: What makes your solution maintainable for future developers?**

A: **Maintainability features:**
- **Clear separation**: Domain boundaries are obvious from file structure
- **Consistent patterns**: All domains follow same architectural pattern
- **TypeScript safety**: Compile-time error catching
- **Descriptive naming**: Components and functions have clear, purposeful names
- **Documentation**: Code structure is self-documenting

**Q: How would you document this architecture for team members?**

A: **Documentation strategy:**
- **Architecture decision records (ADRs)**: Document why composition was chosen
- **Code comments**: Explain non-obvious patterns like context error handling
- **README updates**: Document the banner creation process for new domains
- **Type documentation**: Use TypeScript JSDoc for complex interfaces
- **Examples**: Provide template for creating new domain banners

**Q: What potential pain points might arise as the codebase grows?**

A: **Potential pain points:**
- **GraphQL dependency**: All domains depend on Promotions GraphQL hooks
- **Context evolution**: Adding modal features requires careful migration
- **Testing complexity**: Mocking GraphQL + Context + Feature flags can be complex
- **Bundle size**: Each domain adds its own banner component
- **Version skew**: Shared components must maintain backward compatibility

## Technology Choices & Alternatives

### 27. **Alternative Solutions**

**Q: What other approaches could you have taken to solve this problem?**

A: **Alternative approaches:**

1. **Single configurable component**:
```tsx
<ActivateOffersBanner 
  variant="settings"
  hideWhenSubscribed={true}
  layout="horizontal"
  theme="gray"
/>
```
**Pros**: Single component, **Cons**: Prop explosion, tight coupling

2. **Higher-Order Component (HOC)**:
```tsx
const withOffersBanner = (WrappedComponent) => (props) => (
  <div>
    <OffersBanner />
    <WrappedComponent {...props} />
  </div>
);
```
**Pros**: Reusable wrapper, **Cons**: Less flexible, harder to debug

3. **Render props**:
```tsx
<ActivateOffersBanner>
  {({ openModal, isSubscribed }) => (
    <SettingsSpecificUI openModal={openModal} isSubscribed={isSubscribed} />
  )}
</ActivateOffersBanner>
```
**Pros**: Flexible data access, **Cons**: Complex API, nesting issues

**Q: Why did you choose composition over configuration (props)?**

A: **Composition advantages:**
- **Unlimited flexibility**: Each domain can implement completely different UIs
- **No API surface growth**: Adding domains doesn't expand shared component API
- **Type safety**: No complex union types for configuration props
- **Performance**: No conditional rendering overhead in shared component
- **Maintainability**: Domain logic stays in domain components

**Q: What are the trade-offs of your chosen approach?**

A: **Trade-offs:**

**Pros:**
- Maximum UI flexibility
- Clean domain boundaries
- Easy to add new domains
- Good performance characteristics

**Cons:**  
- More components to maintain
- Shared context dependency
- Potential code duplication across domains
- Learning curve for developers unfamiliar with composition patterns

### 28. **React Patterns Comparison**

**Q: How does your solution compare to using render props?**

A: **Composition vs Render Props:**

**Composition (chosen)**:
```tsx
<ActivateOffersBanner>
  <SettingsOfferBanner />
</ActivateOffersBanner>
```

**Render Props alternative**:
```tsx
<ActivateOffersBanner>
  {({ openModal, isSubscribed }) => (
    <SettingsOfferBanner openModal={openModal} isSubscribed={isSubscribed} />
  )}
</ActivateOffersBanner>
```

**Comparison:**
- **Composition**: Simpler API, uses React Context for data sharing
- **Render props**: More explicit data flow, but more verbose
- **Composition**: Better for multiple data consumers (modal context used by many components)
- **Render props**: Better for single data consumer with complex requirements

**Q: What about higher-order components (HOCs)?**

A: **HOC comparison:**
```tsx
const EnhancedSettings = withOffersBanner(SettingsPage);
```

**HOC drawbacks:**
- **Wrapper hell**: Multiple HOCs create deeply nested components
- **Props collisions**: HOC props might conflict with component props
- **Debugging difficulty**: Component tree is harder to trace
- **Static composition**: Can't dynamically change behavior

**Composition advantages:**
- **Dynamic**: Can conditionally render different children
- **Transparent**: Component tree matches JSX structure
- **Flexible**: Children can use context selectively

**Q: When would you choose context over prop drilling?**

A: **Context vs Prop Drilling:**

**Use Context when:**
- Data needed by deeply nested components
- Data used by multiple components at different levels
- Props would pass through many intermediate components that don't use them
- State management is scoped to a subtree

**Use Prop Drilling when:**
- Shallow component hierarchies
- Data used by only one component
- Explicit data flow is important for debugging
- Performance is critical (context can cause more re-renders)

**In this case**: Context was right because modal functions are needed by banner components inside `ActivateOffersBanner` tree, but not by intermediate components.

### 29. **State Management Alternatives**

**Q: Could this have been solved without Context API?**

A: **Alternatives without Context:**

1. **Prop drilling**:
```tsx
<ActivateOffersBanner>
  <SettingsOfferBanner onOpenModal={openModal} />
</ActivateOffersBanner>
```
**Issue**: `ActivateOffersBanner` would need to know about each domain's prop requirements

2. **Global state**: Redux/Zustand for modal state
**Issue**: Overkill for component-scoped state

3. **Event system**: Custom events for modal communication
**Issue**: Harder to debug, loses React's declarative benefits

4. **Refs**: Forward refs to access modal functions
**Issue**: Imperative, breaks React patterns

**Q: When would you consider using Redux or Zustand instead?**

A: **Global state tools when:**
- **Cross-page state**: Modal state needed across route boundaries
- **Complex state**: Multiple modal types with complex interactions
- **Time travel debugging**: Need to debug complex state transitions
- **Global coordination**: Multiple parts of app need to coordinate modal behavior
- **Persistence**: Modal state needs to persist across page reloads

**For this use case**: Context API is perfect because modal state is scoped to banner component tree only.

**Q: What are the benefits of your lightweight context approach?**

A: **Lightweight Context benefits:**
- **Minimal setup**: No store configuration or middleware
- **Scoped state**: State only exists where needed
- **React idiomatic**: Follows React patterns and lifecycle
- **Type safety**: Full TypeScript integration
- **Performance**: No global state update overhead
- **Bundle size**: No external dependencies

## Code Review & Best Practices

### 30. **Code Quality**

**Q: How do you ensure consistent code style across domains?**

A: **Code consistency strategies:**
- **ESLint configuration**: Shared linting rules in `eslint.config.mjs`
- **TypeScript strict mode**: Enforces type safety across all domains
- **Prettier**: Automated code formatting (if configured)
- **Code review**: Team reviews ensure pattern consistency
- **Templates**: Provide banner component template for new domains

**Q: What linting and formatting rules would you apply?**

A: **Recommended rules:**
```javascript
// eslint.config.mjs
export default {
  extends: ['next/core-web-vitals', '@typescript-eslint/recommended'],
  rules: {
    'react/jsx-key': 'error',
    '@typescript-eslint/no-unused-vars': 'error',
    'react-hooks/exhaustive-deps': 'error',
    // Enforce consistent import ordering
    'import/order': ['error', { groups: ['builtin', 'external', 'internal'] }]
  }
};
```

**Q: How do you handle TypeScript type definitions across domains?**

A: **TypeScript strategy:**
- **Shared types**: Common interfaces in `src/types/` (if needed)
- **Domain types**: Domain-specific types stay within domain boundaries
- **GraphQL types**: Generated types shared across domains that use same queries
- **Context types**: `ModalContextType` interface exported from context file
- **Strict mode**: Enable strict TypeScript for compile-time error catching

### 31. **Git Strategy**

**Q: Walk me through your commit strategy and why you structured commits this way.**

A: **Commit strategy analysis:**

1. **`f81d4eb - feat: introduction Context API to centralize modal state`**
   - **Why first**: Foundation needed for other changes
   - **Focused**: Single concern - modal state management

2. **`7d68c7b - refactor: moved ActivationOfferBanner into components/`** 
   - **Why second**: Infrastructure refactoring before adding features
   - **Clear**: Structural change with clear before/after

3. **`3a5826b - feat: introduction of PromotionsOfferBanner`**
   - **Why third**: Existing domain gets its specific component
   - **Maintains**: Backward compatibility for Promotions

4. **`92f591f - feat: introduction of SettingsOfferBanner`**
   - **Why last**: New domain functionality built on established foundation
   - **Complete**: Fulfills the original requirements

**Q: How do your commit messages reflect the architectural changes?**

A: **Message analysis:**
- **"feat:"**: Indicates new functionality (semantic versioning)
- **"refactor:"**: Indicates structural change without behavior change
- **Descriptive**: Each message clearly states what component was added/changed
- **Atomic**: Each commit represents one logical change
- **Traceable**: Easy to understand evolution of the solution

**Q: What would be your branching strategy for this type of feature?**

A: **Branching strategy:**
```
main
└── feat/activate-offers-banner-domain-customization
    ├── feat/modal-context-foundation
    ├── feat/component-refactoring  
    ├── feat/promotions-banner
    └── feat/settings-banner
```

**Alternative approach**: Feature branches for each commit, then merge to main branch, then merge main branch to master/production.

### 32. **Documentation**

**Q: How would you document this architectural pattern for your team?**

A: **Documentation strategy:**

1. **Architecture Decision Record (ADR)**:
```markdown
# ADR-001: Domain-Specific Banner Customization via Composition

## Status: Accepted

## Context
Need to customize ActivateOffersBanner UI per domain while maintaining encapsulation...

## Decision
Use component composition with Context API...

## Consequences
+ Flexible UI customization
+ Clean domain boundaries
- Additional component complexity
```

2. **Code documentation**: JSDoc comments for complex patterns
3. **README updates**: Usage examples for creating new banners
4. **Team presentation**: Architecture walkthrough

**Q: What inline documentation would you add to the code?**

A: **Inline documentation examples:**
```tsx
/**
 * Provides shared infrastructure for domain-specific offer banners.
 * 
 * Features:
 * - Feature flag gating
 * - Modal state management via Context
 * - Error boundaries and loading states
 * - Delegates UI rendering to children
 * 
 * Usage:
 * <ActivateOffersBanner>
 *   <DomainSpecificBanner />
 * </ActivateOffersBanner>
 */
export const ActivateOffersBanner = ({ children }: { children: React.ReactNode }) => {
  // Implementation...
};

/**
 * Hook for accessing modal functions within ActivateOffersBanner tree.
 * 
 * @throws {Error} When used outside ModalContextProvider
 * @returns Modal state and control functions
 */
export const useModal = () => {
  // Implementation...
};
```

**Q: How would you onboard new developers to this pattern?**

A: **Onboarding approach:**
1. **Architecture overview**: Explain composition pattern and why it was chosen
2. **Code walkthrough**: Show how existing domains implement their banners  
3. **Hands-on exercise**: Have developer create a mock "Dashboard" banner
4. **Code review**: Review their implementation to reinforce patterns
5. **Reference documentation**: Provide quick reference for common patterns

## Next.js & Framework-Specific Questions

### 33. **Next.js Integration**

**Q: How does your solution work with Next.js App Router?**

A: **App Router integration:**
- **Client components**: `"use client"` directive in `ActivateOffersBanner` and context
- **Server/Client boundary**: Banner components run on client side where user interactions happen
- **Page integration**: Pages import and use domain components normally
- **Routing**: No special routing concerns - banners are UI components

**Q: What considerations did you make for server-side rendering?**

A: **SSR considerations:**
- **Client-only state**: Modal state only exists on client (appropriate for user interactions)
- **Feature flags**: `useFeatureFlags` runs on client, returns consistent values
- **GraphQL**: Suspense queries can be pre-fetched server-side if needed
- **No SSR issues**: Banner visibility doesn't affect SEO or initial page load

**Q: How do client components integrate with your architecture?**

A: **Client component integration:**
```tsx
// Page (Server Component)
import { UserAccount } from '@/domains/settings';

export default function SettingsPage() {
  return <UserAccount />; // Contains client components internally
}

// UserAccount (Server Component)
import { ActivateOffersBanner } from '@/components/ActivateOffersBanner';

export const UserAccount = () => {
  return (
    <ActivateOffersBanner> {/* Client component boundary */}
      <SettingsOfferBanner /> {/* Client component */}
    </ActivateOffersBanner>
  );
};
```

### 34. **Styling & CSS**

**Q: How do you manage styling consistency across different banner presentations?**

A: **Styling strategy:**
- **Tailwind CSS**: Utility classes for consistent spacing, colors, typography
- **Domain freedom**: Each banner can choose its own visual approach within design system
- **Shared classes**: Could extract common banner patterns into CSS components
- **Design tokens**: Tailwind configuration provides consistent color palette, spacing scale

**Q: What approach would you take for theming and design tokens?**

A: **Theming approach:**
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'banner-primary': 'var(--banner-primary)',
        'banner-secondary': 'var(--banner-secondary)',
      },
      spacing: {
        'banner': '1.5rem', // consistent banner padding
      }
    }
  }
};
```

**CSS custom properties** for runtime theming:
```css
:root {
  --banner-primary: theme('colors.blue.600');
  --banner-secondary: theme('colors.gray.100');
}

[data-theme="dark"] {
  --banner-primary: theme('colors.blue.400');
  --banner-secondary: theme('colors.gray.800');
}
```

**Q: How would you handle responsive design for different domains?**

A: **Responsive strategy:**
- **Tailwind responsive utilities**: `sm:`, `md:`, `lg:` prefixes
- **Domain-specific breakpoints**: Each banner handles its own responsive behavior
- **Shared patterns**: Common responsive patterns could be extracted to CSS components
- **Container queries**: For component-based responsive design

**Example:**
```tsx
// Settings banner - horizontal layout on larger screens
<div className="w-full flex flex-col md:flex-row items-center bg-gray-100 p-6 rounded-lg">
  <section className="text-left mb-4 md:mb-0">
    <h3 className="text-xl font-bold mb-2">Unlock Exclusive Offers!</h3>
    <p className="text-sm">Click to activate your personalized promotions.</p>
  </section>
  <button className="w-full md:w-auto md:ml-auto bg-blue-600 text-white px-6 py-2 font-semibold rounded-lg">
    Activate
  </button>
</div>
```

## MSW & Mocking Strategy

### 35. **Development Environment**

**Q: How does your solution work with the MSW (Mock Service Worker) setup?**

A: **MSW integration:**
- **GraphQL mocking**: MSW intercepts GraphQL queries used by `useSuspenseUserInfo`
- **Consistent data**: All banner components receive same mocked user data
- **Development workflow**: Developers can test different subscription states by modifying mock responses
- **Testing**: Same mocks can be used in unit/integration tests

**Q: What considerations did you make for the mocked data?**

A: **Mock data considerations:**
- **Realistic scenarios**: Mock both subscribed and unsubscribed user states
- **Edge cases**: Mock loading delays, error responses, network failures
- **Consistent schema**: Mocked data matches production GraphQL schema
- **Development states**: Easy to switch between different user scenarios

**Q: How would you handle different test scenarios with mocked data?**

A: **Test scenario handling:**
```javascript
// MSW handlers for different scenarios
const handlers = [
  // Subscribed user scenario
  graphql.query('GetUserInfo', (req, res, ctx) => {
    return res(ctx.data({
      me: { hasSubscribedToOffers: true }
    }));
  }),
  
  // Unsubscribed user scenario  
  graphql.query('GetUserInfo', (req, res, ctx) => {
    return res(ctx.data({
      me: { hasSubscribedToOffers: false }
    }));
  }),
  
  // Error scenario
  graphql.query('GetUserInfo', (req, res, ctx) => {
    return res(ctx.errors([{ message: 'User not found' }]));
  })
];
```

## Real-World Scenarios

### 36. **Production Considerations**

**Q: What would you monitor in production for this feature?**

A: **Monitoring metrics:**
- **Feature flag adoption**: How many users see the banner when flag is enabled
- **Banner engagement**: Click-through rates per domain
- **Modal conversion**: Users who complete subscription after clicking banner
- **Error rates**: GraphQL query failures, React error boundaries triggered
- **Performance**: Banner rendering time, GraphQL query performance
- **A/B test results**: If testing different banner variations

**Q: How would you handle rollback scenarios?**

A: **Rollback strategy:**
1. **Feature flag rollback**: Fastest - disable `ff_activate_offers_banner` 
2. **Component rollback**: Deploy previous version if flag rollback insufficient
3. **Data rollback**: If GraphQL schema changes, coordinate with backend team
4. **Gradual rollback**: Reduce feature flag percentage rather than full disable
5. **Domain-specific rollback**: Could add per-domain feature flags for granular control

**Q: What metrics would indicate success or failure?**

A: **Success metrics:**
- **Engagement**: Increased banner click rates
- **Conversion**: More users subscribing to offers
- **User satisfaction**: Positive feedback on new Settings UI
- **Performance**: No regression in page load times
- **Stability**: Low error rates, no user-impacting issues

**Failure indicators:**
- **High error rates**: ErrorBoundary triggering frequently
- **Poor performance**: Slow GraphQL queries or modal interactions
- **Low engagement**: Users not interacting with banners
- **User complaints**: Negative feedback about UI changes

### 37. **Team Collaboration**

**Q: How would multiple developers work on different domains simultaneously?**

A: **Collaboration strategy:**
- **Domain ownership**: Each team owns their domain folder
- **Shared component coordination**: Platform team owns `ActivateOffersBanner` and context
- **API contracts**: GraphQL schema and context interface are shared contracts
- **Feature flag coordination**: Shared feature flags need coordinated rollout
- **Code reviews**: Cross-team reviews for shared component changes

**Q: What merge conflict scenarios might arise and how would you prevent them?**

A: **Potential conflicts:**
- **Shared component changes**: Multiple domains modifying `ActivateOffersBanner`
- **Context interface changes**: Adding new modal functionality
- **GraphQL schema conflicts**: Different teams modifying user data model
- **Package.json conflicts**: Different domains adding dependencies

**Prevention strategies:**
- **Clear ownership**: Document which team owns which components
- **Communication**: Slack channels for coordinating shared component changes
- **Semantic versioning**: Version shared components if they become libraries
- **Branch protection**: Require reviews for changes to shared folders

**Q: How does your architecture support parallel development?**

A: **Parallel development support:**
- **Domain isolation**: Teams can work independently within domain boundaries
- **Stable interfaces**: Context API and GraphQL provide stable contracts
- **Minimal dependencies**: Domains only depend on shared infrastructure, not each other
- **Feature flag independence**: Could add per-domain flags for independent rollouts

### 38. **Migration & Deployment**

**Q: How would you migrate this feature to production safely?**

A: **Migration strategy:**
1. **Infrastructure first**: Deploy context and refactored `ActivateOffersBanner` (should not change behavior)
2. **Feature flag disabled**: Deploy new banner components with flag off
3. **Testing in production**: Enable flag for internal users/beta testers
4. **Gradual rollout**: Increase flag percentage (5% → 25% → 50% → 100%)
5. **Monitor and adjust**: Watch metrics at each rollout stage
6. **Full deployment**: Enable for all users once stable

**Q: What deployment strategy would you recommend?**

A: **Deployment approach:**
- **Blue-green deployment**: Deploy to staging environment, then swap
- **Feature flag gating**: Control rollout independent of deployment
- **Database migrations**: Coordinate any GraphQL schema changes with backend
- **Monitoring setup**: Ensure logging and metrics collection in place
- **Rollback plan**: Document rollback procedures for each deployment stage

**Q: How would you handle backward compatibility?**

A: **Backward compatibility:**
- **API stability**: Don't break existing GraphQL queries or context interface
- **Graceful degradation**: Feature works even if some components fail
- **Progressive enhancement**: New features don't break existing functionality
- **Version management**: Use semantic versioning for any shared component changes

## Critical Thinking & Problem Solving

### 39. **Trade-offs & Decisions**

**Q: What was the most challenging architectural decision in your solution?**

A: **Most challenging decision: Where to place `ActivateOffersBanner`**

**Options considered:**
1. **Keep in Promotions domain**: Simple, but creates cross-domain dependency
2. **Move to shared components**: Cleaner architecture, but loses domain association
3. **Duplicate functionality**: No sharing, but high maintenance cost

**Decision rationale:**
- Chose shared components because architectural cleanliness outweighed domain association
- The component became infrastructure once it needed to serve multiple domains
- Future maintainability was prioritized over initial simplicity

**Q: How did you evaluate different approaches?**

A: **Evaluation criteria:**
- **Domain boundaries**: Does it respect architectural principles?
- **Maintainability**: Will this be easy to maintain as team/codebase grows?
- **Extensibility**: Can we easily add new domains?
- **Performance**: Any significant performance implications?
- **Developer experience**: Is it intuitive for team members?

**Decision matrix used:**
| Approach | Domain Boundaries | Maintainability | Extensibility | Developer UX |
|----------|------------------|-----------------|---------------|--------------|
| Props config | ⚠️ | ❌ | ❌ | ✅ |
| Composition | ✅ | ✅ | ✅ | ⚠️ |
| HOCs | ✅ | ❌ | ⚠️ | ❌ |

**Q: What compromises did you make and why?**

A: **Compromises made:**

1. **Context dependency**: All domains now depend on modal context
   - **Why acceptable**: Modal functionality is core to the feature
   - **Alternative**: Props drilling would be more verbose

2. **GraphQL reuse**: Settings domain imports Promotions GraphQL hook
   - **Why acceptable**: User subscription is shared data concern
   - **Alternative**: Duplicate hooks would create inconsistency

3. **Component duplication**: Similar banner logic in two components  
   - **Why acceptable**: Each domain has legitimately different requirements
   - **Alternative**: Shared component would accumulate domain-specific conditionals

### 40. **Future Improvements**

**Q: What would you improve in your solution given more time?**

A: **Potential improvements:**

1. **Enhanced Context API**:
```tsx
interface ModalContextType {
  showModal: boolean;
  modalType: 'subscription' | 'confirmation' | 'error';
  closeModal: () => void;
  openModal: (type: ModalType, config?: ModalConfig) => void;
}
```

2. **Banner composition system**:
```tsx
<ActivateOffersBanner>
  <BannerLayout variant="horizontal">
    <BannerContent>
      <BannerTitle>Custom Title</BannerTitle>
      <BannerDescription>Custom description</BannerDescription>
    </BannerContent>
    <BannerActions>
      <BannerButton onClick={openModal}>Custom CTA</BannerButton>
    </BannerActions>
  </BannerLayout>
</ActivateOffersBanner>
```

3. **TypeScript improvements**:
```tsx
interface BannerProps<T = {}> {
  children: React.ReactNode;
  config?: T;
}

const ActivateOffersBanner = <T,>({ children, config }: BannerProps<T>) => {
  // Generic configuration support
};
```

4. **Testing utilities**:
```tsx
const createBannerTestEnvironment = (userState: UserState) => ({
  wrapper: ({ children }) => (
    <MockedProvider mocks={createMocks(userState)}>
      <ModalContextProvider>
        {children}
      </ModalContextProvider>
    </MockedProvider>
  )
});
```

**Q: How would you handle more complex customization requirements?**

A: **Complex customization strategies:**

1. **Render props hybrid**:
```tsx
<ActivateOffersBanner>
  {({ openModal, userState, featureFlags }) => (
    <CustomBanner 
      openModal={openModal} 
      showAdvanced={featureFlags.advancedUI}
      userTier={userState.tier}
    />
  )}
</ActivateOffersBanner>
```

2. **Plugin system**:
```tsx
const bannerPlugins = [
  analyticsPlugin,
  a11yPlugin, 
  customizationPlugin
];

<ActivateOffersBanner plugins={bannerPlugins}>
  <DomainBanner />
</ActivateOffersBanner>
```

3. **Configuration-driven approach**:
```tsx
const settingsBannerConfig = {
  layout: 'horizontal',
  theme: 'minimal',
  behavior: {
    hideWhenSubscribed: true,
    showProgressIndicator: false
  },
  content: {
    title: 'Unlock Exclusive Offers!',
    cta: 'Activate'
  }
};
```

**Q: What patterns would you establish for similar cross-domain features?**

A: **Patterns to establish:**

1. **Cross-domain component guidelines**:
   - Infrastructure goes in `src/components/`
   - Domain-specific implementations go in respective domains
   - Use composition over configuration for UI flexibility
   - Context API for shared state within component trees

2. **Shared state patterns**:
   - Scoped contexts for component-specific state
   - Global state (Redux/Zustand) for app-wide concerns
   - GraphQL for server state
   - Feature flags for behavior switches

3. **Testing patterns**:
   - Test utilities for common mock setups
   - Integration tests for cross-domain interactions
   - Visual regression tests for UI consistency
   - Performance benchmarks for shared components

4. **Documentation standards**:
   - ADRs for architectural decisions
   - Component usage examples
   - Migration guides for breaking changes
   - Performance considerations for shared components

---

## Bonus: Advanced Architecture Questions

### 41. **Micro-frontend Considerations**

**Q: How would your solution adapt to a micro-frontend architecture?**

A: **Micro-frontend adaptation:**

**Module federation approach**:
```javascript
// webpack.config.js (shell app)
new ModuleFederationPlugin({
  name: 'shell',
  remotes: {
    promotions: 'promotions@http://localhost:3001/remoteEntry.js',
    settings: 'settings@http://localhost:3002/remoteEntry.js',
  },
  shared: {
    'react': { singleton: true },
    '@/components/ActivateOffersBanner': { singleton: true },
    '@/context/ModalContext': { singleton: true }
  }
});
```

**Shared component strategy**:
- `ActivateOffersBanner` and context become shared dependencies
- Each micro-frontend implements its own banner component
- Shell app coordinates shared infrastructure

**Q: What challenges would arise with domain isolation?**

A: **Isolation challenges:**

1. **Shared state management**: Modal context needs to work across micro-frontend boundaries
2. **Consistent dependencies**: React versions must align across micro-frontends
3. **Type sharing**: TypeScript interfaces need to be shared or duplicated
4. **Bundle coordination**: Shared components must be loaded before domain components
5. **Testing complexity**: Integration testing across micro-frontends is difficult

**Solutions:**
- **Design system library**: Shared components as separate npm package
- **Event-driven communication**: PostMessage API for cross-micro-frontend coordination
- **Contract testing**: Ensure shared interfaces remain stable
- **End-to-end testing**: Test complete user flows across micro-frontends

**Q: How would you handle shared state across micro-frontends?**

A: **Shared state strategies:**

1. **Event-driven architecture**:
```javascript
// Settings micro-frontend
window.postMessage({
  type: 'SUBSCRIPTION_STATUS_CHANGED',
  payload: { isSubscribed: true }
}, '*');

// Promotions micro-frontend  
window.addEventListener('message', (event) => {
  if (event.data.type === 'SUBSCRIPTION_STATUS_CHANGED') {
    updateBannerDisplay(event.data.payload);
  }
});
```

2. **Shared service approach**:
```javascript
// Shared subscription service
class SubscriptionService {
  subscribe(callback) { /* ... */ }
  getStatus() { /* ... */ }
  updateStatus(status) { /* ... */ }
}

// Injected into each micro-frontend
window.subscriptionService = new SubscriptionService();
```

3. **URL-based state**:
```javascript
// Share state through URL parameters
const urlParams = new URLSearchParams(window.location.search);
const subscriptionStatus = urlParams.get('subscribed') === 'true';
```

### 42. **Performance at Scale**

**Q: How would your solution perform with 10+ domains?**

A: **Scale considerations:**

**Current architecture scaling:**
- ✅ **Linear growth**: Each domain adds only its banner component
- ✅ **Shared infrastructure**: Context and `ActivateOffersBanner` remain constant
- ⚠️ **Bundle impact**: Each domain increases bundle size
- ⚠️ **Context consumers**: More components subscribing to modal context

**Optimization strategies for scale:**
1. **Code splitting by domain**:
```tsx
const DomainBanners = {
  settings: lazy(() => import('@/domains/settings/components/SettingsOfferBanner')),
  promotions: lazy(() => import('@/domains/promotions/components/PromotionsOfferBanner')),
  analytics: lazy(() => import('@/domains/analytics/components/AnalyticsBanner')),
  // ... more domains
};

const DomainBanner = ({ domain, ...props }) => {
  const BannerComponent = DomainBanners[domain];
  return (
    <Suspense fallback={<BannerSkeleton />}>
      <BannerComponent {...props} />
    </Suspense>
  );
};
```

2. **Context optimization**:
```tsx
// Split contexts by concern to reduce re-renders
const ModalStateContext = createContext<ModalState>();
const ModalActionsContext = createContext<ModalActions>();

const useModalState = () => useContext(ModalStateContext);
const useModalActions = () => useContext(ModalActionsContext); // Never re-renders
```

**Q: What caching strategies would you implement?**

A: **Caching strategies:**

1. **GraphQL caching**:
```tsx
// Apollo Client cache configuration
const cache = new InMemoryCache({
  typePolicies: {
    User: {
      fields: {
        hasSubscribedToOffers: {
          // Cache for 5 minutes
          read(existing, { readField }) {
            return existing || readField('hasSubscribedToOffers');
          }
        }
      }
    }
  }
});
```

2. **Component memoization**:
```tsx
const SettingsOfferBanner = memo(() => {
  const { data } = useSuspenseUserInfo();
  const { hasSubscribedToOffers } = data.me;
  
  if (hasSubscribedToOffers) return null;
  
  return <BannerUI />;
});
```

3. **Feature flag caching**:
```tsx
const useFeatureFlags = () => {
  const [flags] = useState(() => {
    // Cache in sessionStorage to avoid repeated evaluations
    const cached = sessionStorage.getItem('featureFlags');
    return cached ? JSON.parse(cached) : evaluateFeatureFlags();
  });
  
  return flags;
};
```

**Q: How would you optimize for mobile performance?**

A: **Mobile optimization:**

1. **Reduced bundle size**:
   - Tree shake unused banner components
   - Lazy load banners below the fold
   - Compress images and icons

2. **Optimized interactions**:
```tsx
const MobileBannerWrapper = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  
  // Only render banner when scrolled into view
  useIntersectionObserver({
    target: bannerRef,
    onIntersect: () => setIsVisible(true),
    threshold: 0.1
  });
  
  return isVisible ? children : <div ref={bannerRef} />;
};
```

3. **Touch-friendly interactions**:
```css
.banner-button {
  /* Larger touch targets for mobile */
  min-height: 44px;
  min-width: 44px;
  
  /* Prevent zoom on double-tap */
  touch-action: manipulation;
}
```

### 43. **Accessibility**

**Q: How would you ensure your modal implementation is accessible?**

A: **Modal accessibility:**

1. **ARIA attributes**:
```tsx
const Modal = ({ onCancel, onConfirm }) => {
  const modalRef = useRef();
  
  useEffect(() => {
    // Focus trap implementation
    const focusableElements = modalRef.current.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    firstElement?.focus();
    
    const handleTabKey = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };
    
    document.addEventListener('keydown', handleTabKey);
    return () => document.removeEventListener('keydown', handleTabKey);
  }, []);
  
  return (
    <div 
      role="dialog" 
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
      ref={modalRef}
    >
      <h2 id="modal-title">Activate Subscription</h2>
      <p id="modal-description">
        Click confirm to activate your exclusive offers subscription.
      </p>
      <button onClick={onConfirm}>Confirm</button>
      <button onClick={onCancel}>Cancel</button>
    </div>
  );
};
```

2. **Screen reader support**:
```tsx
const SettingsOfferBanner = () => {
  const { openSubscriptionModal } = useModal();
  const announceRef = useRef();
  
  const handleActivate = () => {
    openSubscriptionModal();
    // Announce modal opening to screen readers
    announceRef.current.textContent = 'Subscription modal opened';
  };
  
  return (
    <div>
      <button 
        onClick={handleActivate}
        aria-describedby="banner-description"
      >
        Activate
      </button>
      <p id="banner-description" className="sr-only">
        Opens a modal to confirm subscription activation
      </p>
      <div ref={announceRef} aria-live="polite" className="sr-only" />
    </div>
  );
};
```

**Q: What ARIA patterns would you apply?**

A: **ARIA patterns:**

1. **Modal dialog pattern** (already shown above)
2. **Button pattern** with descriptive labels:
```tsx
<button 
  aria-label="Activate exclusive offers subscription"
  aria-expanded={showModal}
  aria-controls="subscription-modal"
>
  Activate
</button>
```

3. **Live regions** for dynamic content:
```tsx
<div aria-live="polite" aria-atomic="true">
  {subscriptionStatus && `Subscription ${subscriptionStatus}`}
</div>
```

4. **Landmark roles**:
```tsx
<section role="banner" aria-label="Subscription offers">
  <header>
    <h3>Unlock Exclusive Offers!</h3>
  </header>
  <main>
    <p>Click to activate your personalized promotions.</p>
  </main>
  <footer>
    <button>Activate</button>
  </footer>
</section>
```

**Q: How would you handle keyboard navigation across different banner styles?**

A: **Keyboard navigation:**

1. **Consistent focus management**:
```tsx
const useFocusManagement = () => {
  const handleKeyDown = (e) => {
    switch (e.key) {
      case 'Enter':
      case ' ': // Spacebar
        if (e.target.role === 'button') {
          e.target.click();
        }
        break;
      case 'Escape':
        if (showModal) {
          closeModal();
        }
        break;
    }
  };
  
  return { handleKeyDown };
};
```

2. **Focus indicators**:
```css
.banner-button:focus {
  outline: 2px solid #4A90E2;
  outline-offset: 2px;
}

.banner-button:focus-visible {
  /* Only show focus ring for keyboard navigation */
  outline: 2px solid #4A90E2;
}

.banner-button:focus:not(:focus-visible) {
  /* Hide focus ring for mouse clicks */
  outline: none;
}
```

3. **Tab order management**:
```tsx
const BannerLayout = ({ children, variant }) => {
  return (
    <div className={`banner-${variant}`}>
      {/* Ensure logical tab order regardless of visual layout */}
      <div tabIndex={0} className="banner-content">
        {children}
      </div>
      <button tabIndex={0} className="banner-action">
        Activate
      </button>
    </div>
  );
};
```

4. **Skip links** for complex banners:
```tsx
<div className="banner-complex">
  <a href="#banner-main-action" className="sr-only focus:not-sr-only">
    Skip to main action
  </a>
  {/* Complex banner content */}
  <button id="banner-main-action">Activate</button>
</div>
```

## Critical Thinking & Pressure Questions

### 44. **Self-Critique & Weakness Analysis**

**Q: Name three significant flaws or mistakes in your implementation. How would you fix the most critical one?**

A: **Three significant flaws:**

1. **Over-abstraction for a 2-domain problem**: I created a complex composition pattern when a simple prop-based approach might have sufficed for just Settings and Promotions.

2. **Cross-domain GraphQL dependency**: Settings importing `useSuspenseUserInfo` from Promotions violates clean domain boundaries.

3. **Missing error boundaries in banner components**: Only the wrapper has error handling, not individual domain components.

**Fixing the most critical (Cross-domain dependency):**
```tsx
// Create shared GraphQL in src/shared/graphql/
export const useSuspenseUserInfo = () => {
  // Move from promotions to shared location
};

// Or create domain-specific hooks
// src/domains/settings/graphql/useUserSubscriptionStatus.ts
export const useUserSubscriptionStatus = () => {
  // Settings-specific implementation
};
```

**Q: If you had to delete 50% of your code, which parts would you remove and why?**

A: I'd eliminate:
1. **ModalContext entirely** - Use prop drilling with `onOpenModal` callback
2. **Separate banner components** - Use single component with `variant` prop
3. **Feature flag wrapper** - Move feature flag check to page level

**Remaining minimal solution:**
```tsx
<ActivateOffersBanner variant="settings" onOpenModal={handleModal} />
```

This reduces complexity while maintaining functionality. I chose composition over simplicity, which may have been wrong for this scale.

**Q: What's the worst design decision you made in this solution?**

A: **Moving `ActivateOffersBanner` to shared components.** Here's why it's wrong:

- **Violates original requirement**: "core logic fully encapsulated within Promotions domain"
- **Creates false abstraction**: Only 2 consumers doesn't justify shared infrastructure
- **Increases cognitive load**: Now developers need to understand component relationships across folders
- **Over-engineers the problem**: Could have been solved with CSS classes or simple props

**Better approach**: Keep it in Promotions, pass styling props from Settings.

**Q: If a senior developer told you this architecture was "over-engineered", how would you defend it? What if they were right?**

A: **Defense**: "I optimized for future extensibility. When we add Analytics, Marketing, and Support domains, this architecture will scale linearly without modification."

**If they were right**: "You're absolutely correct. I solved for a hypothetical future rather than the current 2-domain problem. The YAGNI principle applies - I shouldn't have built infrastructure for requirements that don't exist yet."

**Admission**: I let perfectionism override pragmatism. The engineering cost of my solution exceeds the business value for the current scope.

### 45. **Alternative Implementation Challenges**

**Q: Implement the same functionality in 20 lines of code or less. What would you sacrifice?**

A: **20-line solution:**
```tsx
const ActivateOffersBanner = ({ variant = 'promotions' }) => {
  const [showModal, setShowModal] = useState(false);
  const { data } = useSuspenseUserInfo();
  const { hasSubscribedToOffers } = data.me;
  
  if (variant === 'settings' && hasSubscribedToOffers) return null;
  
  const isSettings = variant === 'settings';
  const showSuccess = variant === 'promotions' && hasSubscribedToOffers;
  
  return (
    <div className={isSettings ? 'bg-gray-100 flex' : 'bg-gradient-to-r from-blue-500'}>
      {showSuccess ? (
        <h3>You subscribed to exclusive offers!</h3>
      ) : (
        <>
          <div><h3>Unlock Exclusive Offers!</h3></div>
          <button onClick={() => setShowModal(true)}>Activate</button>
        </>
      )}
      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </div>
  );
};
```

**Sacrificed**: Domain boundaries, composition pattern, context API, error boundaries, feature flags, type safety, maintainability, testability.

**Reality check**: This simpler solution might actually be better for the current requirements.

**Q: How would you solve this problem if React Context API didn't exist?**

A: **Without Context, I'd use:**
1. **Prop drilling with render props**:
```tsx
<ActivateOffersBanner>
  {({ openModal }) => <SettingsOfferBanner openModal={openModal} />}
</ActivateOffersBanner>
```

2. **Custom event system**:
```tsx
// Domain components emit events
window.dispatchEvent(new CustomEvent('openModal'));
// ActivateOffersBanner listens for events
```

3. **Global state (Redux/Zustand)** - overkill but would work

**Honest answer**: My current solution is overly dependent on Context. The alternatives might actually be cleaner.

**Q: What if I told you this solution needs to work with React 16 (no hooks)? What would break?**

A: **Everything breaks:**
- `useState` in ModalContext → class component with `this.state`
- `useContext` → `Context.Consumer` render props
- `useMemo` → manual shouldComponentUpdate
- `useSuspenseUserInfo` → doesn't exist, need loading states

**Class component version**:
```tsx
class ModalContextProvider extends Component {
  state = { showModal: false };
  openModal = () => this.setState({ showModal: true });
  render() {
    return (
      <ModalContext.Provider value={{ ...this.state, openModal: this.openModal }}>
        {this.props.children}
      </ModalContext.Provider>
    );
  }
}
```

**Admission**: I built a modern solution without considering backward compatibility. This shows I made assumptions about the target environment.

### 46. **Scalability Reality Check**

**Q: Your solution works for 2 domains. What breaks when you have 50 domains? Be specific.**

A: **Critical failure points:**

1. **Bundle size explosion**: Each domain adds its own banner component (50 × ~2KB = 100KB just for banners)
2. **GraphQL query overload**: All 50 domains importing the same hook creates unnecessary network requests
3. **Context consumer hell**: 50+ components subscribing to modal context causes performance issues
4. **File organization nightmare**: `src/domains/` becomes unmanageable
5. **Testing complexity**: Need to test 50 different banner combinations

**What breaks first**: Memory usage from context subscriptions and bundle size.

**Honest admission**: I optimized for 2-5 domains, not 50. My architecture would collapse at that scale.

**Q: A junior developer just copied your `SettingsOfferBanner` to create 10 more banners. What went wrong with your architecture?**

A: **Architecture failure**: My composition pattern is **too flexible**. It provides no guardrails or templates.

**What went wrong**:
- No shared banner primitives (Button, Layout, Content components)
- No style guide enforcement
- No validation of banner contract
- Copy-paste encouraged instead of reuse

**Better architecture would have**:
```tsx
// Banner building blocks
<BannerLayout variant="horizontal">
  <BannerContent title="..." description="..." />
  <BannerActions>
    <BannerButton variant="primary">Activate</BannerButton>
  </BannerActions>
</BannerLayout>
```

**Reality check**: I created a flexible system but not a **guided** system.

**Q: Your `ModalContext` becomes a bottleneck with 1000+ components. How did you not see this coming?**

A: **I completely missed this.** Context causes ALL consumers to re-render when state changes.

**The bottleneck**: 1000 banner components × modal state change = 1000 re-renders

**How I missed it**: I tested with 2 components, not at scale. Classic premature optimization - I optimized for code organization but ignored runtime performance.

**Fix**: Split contexts by frequency of change:
```tsx
const ModalStateContext = createContext(); // Changes rarely
const ModalActionsContext = createContext(); // Never changes
```

**Honest answer**: I designed for developer experience, not user experience.

### 47. **Business Logic Contradiction**

**Q: Product manager says: "Actually, we need Settings banner to show different content based on user subscription tier." Your current architecture can't handle this elegantly - what do you do?**

A: **You're right, my architecture fails here.**

**Current problem**: `SettingsOfferBanner` is a single component with binary logic (show/hide). It can't handle multiple subscription tiers elegantly.

**Forced ugly solution**:
```tsx
const SettingsOfferBanner = () => {
  const { data } = useSuspenseUserInfo();
  const { subscriptionTier, hasSubscribedToOffers } = data.me;
  
  if (subscriptionTier === 'premium') return <PremiumSettingsBanner />;
  if (subscriptionTier === 'basic' && hasSubscribedToOffers) return null;
  // ... more conditionals
};
```

**Architecture redesign needed**: Should have used configuration-driven approach from the start:
```tsx
const bannerConfig = getBannerConfig(userTier, domain);
<ConfigurableBanner config={bannerConfig} />
```

**Admission**: My "flexible" composition pattern is actually rigid when business logic evolves.

**Q: Marketing wants A/B testing with 15 different banner variants. Your composition pattern just became unmaintainable - defend or redesign?**

A: **I can't defend this. My architecture completely breaks down.**

**The problem**: 15 variants × 2 domains = 30 banner components. Unmaintainable.

**Why composition pattern fails**:
- No way to dynamically switch variants
- Each variant needs its own component
- Testing matrix becomes exponential
- No shared variant logic

**Forced to redesign**:
```tsx
const ActivateOffersBanner = ({ variant, domain, experimentId }) => {
  const config = useExperimentConfig(experimentId, domain, variant);
  return <ConfigurableUI config={config} />;
};
```

**Honest assessment**: I chose composition for 2 static use cases. It doesn't scale to dynamic requirements. I should have anticipated A/B testing needs.

**Q: Backend team changed the GraphQL schema and broke your `useSuspenseUserInfo`. Your shared hook decision was wrong - explain why.**

A: **You're absolutely right. This is a cascading failure.**

**What breaks**: Both Settings and Promotions domains break simultaneously because they share the same GraphQL hook.

**Why the shared hook was wrong**:
- **Tight coupling**: Schema change affects multiple domains
- **No isolation**: Can't update one domain independently
- **Breaking change amplification**: Single schema change breaks multiple features

**Better approach**: Domain-specific GraphQL adapters:
```tsx
// Each domain has its own hook
const useSettingsUserData = () => {
  const data = useSuspenseUserInfo();
  return { isSubscribed: data.me.hasSubscribedToOffers }; // Domain-specific shape
};
```

**Admission**: I optimized for code reuse over system resilience. Bad tradeoff.

### 48. **Performance & Memory Pressure**

**Q: Your app now has memory leaks. Walk me through how your Context implementation could be causing them.**

A: **Multiple leak scenarios in my implementation:**

1. **Event listeners not cleaned up** in modal focus management
2. **Context subscriptions** persisting after component unmount
3. **Closures in useMemo** holding references to stale data

**Most likely culprit**:
```tsx
const ModalContextProvider = ({ children }) => {
  const [showModal, setShowModal] = useState(false);
  
  // BUG: These functions are recreated on every render
  // and hold references in closure
  const closeModal = () => setShowModal(false);
  const openSubscriptionModal = () => setShowModal(true);
  
  // BUG: useMemo doesn't prevent the leak, just reduces re-renders
  const value = useMemo(() => ({ showModal, closeModal, openSubscriptionModal }), [showModal]);
};
```

**The leak**: Functions in closures + context subscriptions = memory not garbage collected.

**I missed this because**: I tested functionality, not memory usage over time.

**Q: Every banner re-renders on every modal state change. Your optimization strategy failed - what did you miss?**

A: **I completely misunderstood React Context optimization.**

**What I thought I optimized**:
```tsx
const value = useMemo(() => ({ showModal, closeModal, openSubscriptionModal }), [showModal]);
```

**What actually happens**: ALL context consumers re-render when `showModal` changes, regardless of `useMemo`.

**What I missed**: Context optimization requires **splitting contexts** by update frequency:
```tsx
// State that changes frequently
const ModalStateContext = createContext();
// Actions that never change  
const ModalActionsContext = createContext();
```

**Reality check**: I optimized the wrong thing. I prevented object recreation but not re-renders.

**Honest admission**: I cargo-culted the `useMemo` pattern without understanding the actual performance characteristics.

### 49. **Team Collaboration Failures**

**Q: A teammate implemented a banner that doesn't use your architecture at all. What does this say about your solution's adoptability?**

A: **It says my architecture is not intuitive or well-documented.**

**Why they bypassed it**:
- **Too complex**: Easier to write a simple component than understand my abstraction
- **Poor discoverability**: They didn't know the pattern existed
- **Inadequate documentation**: No clear "how to add a banner" guide
- **Over-engineered**: My solution feels heavy for simple use cases

**What this reveals**: I built for architectural purity, not developer experience.

**Fix**: Create a **banner generator CLI tool** or **simpler API**:
```tsx
// What I should have provided
createDomainBanner('analytics', {
  hideWhenSubscribed: true,
  layout: 'horizontal',
  theme: 'minimal'
});
```

**Honest assessment**: If developers avoid using my pattern, the architecture failed regardless of technical correctness.

**Q: Code review feedback says your solution is "too complex for the problem." How do you respond when you disagree?**

A: **If I'm honest with myself, they're probably right.**

**My defensive response would be**: "It's complex now but will scale beautifully as we add more domains."

**Reality check**: 
- **Current problem**: 2 domains, different UI
- **My solution**: 6 files, 3 new patterns, Context API, composition pattern
- **Simple solution**: 1 component with props

**The feedback is valid because**:
- I can't prove we'll add more domains
- Current complexity exceeds current value
- "Simple" is better than "scalable but unused"

**Better response**: "You're right. Let me simplify this while keeping the door open for future extension."

### 50. **Edge Cases & Error Scenarios**

**Q: What happens if the GraphQL query returns data in an unexpected format? How does your error boundary help?**

A: **My error boundary is basically useless for data shape mismatches.**

**What happens**:
```tsx
const { hasSubscribedToOffers } = data.me; // What if 'me' is null?
if (hasSubscribedToOffers) return null; // What if it's not boolean?
```

**Error boundary catches**: JavaScript exceptions
**Error boundary doesn't catch**: 
- `data.me` being `null` → Runtime error
- `hasSubscribedToOffers` being `undefined` → Logic error
- Type coercion failures → Silent bugs

**My error boundary**:
```tsx
<ErrorBoundary fallback={<div>Error</div>}>
```

**Problems**: 
- Generic fallback provides no context
- Doesn't handle data validation
- No recovery mechanism
- No error reporting

**Reality check**: I have error boundaries for show, not for robust error handling.

**Q: User clicks the banner 50 times rapidly. What breaks in your modal state management?**

A: **Multiple potential failures:**

1. **Race conditions**: Modal state updates competing
2. **Event handler spam**: 50 modal open calls queued
3. **Memory pressure**: Event objects accumulating
4. **Focus trap chaos**: Multiple focus management cycles

**Most likely failure**:
```tsx
const openSubscriptionModal = () => setShowModal(true);
// Called 50 times rapidly = 50 setState calls
```

**React handles this gracefully** (batches updates), but my code doesn't debounce or prevent multiple calls.

**What should break but doesn't**: React's batching saves me from my poor implementation.

**What this reveals**: I relied on React's robustness to cover my lack of defensive programming.

### 51. **Requirements Misinterpretation**

**Q: Looking back at the original requirement, did you actually solve the right problem? What assumptions did you make?**

A: **Reading the requirement again... I may have over-solved.**

**Original requirement**: "customize the user interface (UI) of the `ActivateOffersBanner` exclusively when it is rendered within the `Settings` domain"

**What was needed**: Different UI in Settings
**What I built**: Complex architecture with Context API, composition patterns, and cross-domain infrastructure

**Assumptions I made**:
- Multiple future domains would need banners
- Requirements would evolve significantly  
- Modal state needed to be shared
- Domain boundaries were strict

**Simpler solution that meets requirements**:
```tsx
<ActivateOffersBanner variant="settings" />
// Single prop, conditional rendering inside
```

**Honest assessment**: I solved an interesting technical problem, not necessarily the business problem.

**Q: The requirement says "core logic fully encapsulated within the Promotions domain" - did you violate this by moving components around?**

A: **Yes, I clearly violated this requirement.**

**Original**: `src/domains/promotions/components/ActivateOffersBanner/`
**My change**: `src/components/ActivateOffersBanner/`

**Justification I gave**: "It became shared infrastructure"
**Reality**: I changed the requirements to fit my preferred architecture

**What I should have done**: Keep the component in Promotions, allow Settings to import it directly or use a different pattern.

**Admission**: I prioritized architectural elegance over requirement compliance. In a real job, this could be a serious issue.

### 52. **Code Quality Under Pressure**

**Q: Fix a critical bug in your `ModalContext` implementation in 2 minutes. What would you change first?**

A: **Most likely bug**: Memory leak from closures

**2-minute fix**:
```tsx
const ModalContextProvider = ({ children }) => {
  const [showModal, setShowModal] = useState(false);
  
  // MOVE THESE OUTSIDE RENDER - they're stable functions
  const closeModal = useCallback(() => setShowModal(false), []);
  const openSubscriptionModal = useCallback(() => setShowModal(true), []);
  
  // Fix dependency array to include functions
  const value = useMemo(
    () => ({ showModal, closeModal, openSubscriptionModal }),
    [showModal, closeModal, openSubscriptionModal]
  );
  
  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};
```

**What this reveals**: I didn't understand `useCallback` well enough initially. The "2 minutes" pressure exposed that my optimization was incomplete.

**Q: If this code were going to production tomorrow, what would you be most worried about?**

A: **Top concerns in order**:

1. **No error boundaries in banner components** - One GraphQL failure crashes the whole feature
2. **No loading states handling** - Users see blank screens during network requests  
3. **Accessibility violations** - Modal focus traps are incomplete
4. **No analytics tracking** - Can't measure feature success
5. **Feature flag edge cases** - What happens when flag service is down?

**Most worried about #1**: A single malformed GraphQL response could crash the entire banner system across all domains.

**Quick production fixes**:
```tsx
// Add error boundaries everywhere
// Add loading fallbacks
// Add try-catch around data destructuring
const { hasSubscribedToOffers = false } = data?.me || {};
```

### 53. **Technology Stack Challenges**

**Q: You're told to migrate this to Vue.js. What concepts don't translate and why did you choose React-specific patterns?**

A: **Major translation failures**:

1. **React Context → Vue provide/inject** (conceptually similar but different API)
2. **Composition with children → Vue slots** (different mental model)
3. **useMemo/useCallback → Vue computed/watch** (different reactivity system)
4. **Suspense → Vue async components** (less mature implementation)

**React-specific choices that backfire**:
- **Heavy reliance on Context API**: Vue's reactivity system might not need this pattern
- **Composition over configuration**: Vue's slot system might favor different approach
- **Hook-based architecture**: Vue composition API is different

**Why I chose React patterns**: I assumed React throughout. Didn't consider framework portability.

**Better framework-agnostic approach**: 
- Simple props over Context
- Configuration over composition
- Plain JavaScript logic over framework-specific patterns

**Q: How would your solution work without TypeScript? What breaks and why were you dependent on types?**

A: **Critical failures without TypeScript**:

1. **Context type safety gone**:
```javascript
// This error only caught at runtime now
const { showModal, closeModal } = useModal(); // What if context is null?
```

2. **GraphQL data assumptions**:
```javascript  
const { hasSubscribedToOffers } = data.me; // No guarantee this structure exists
```

3. **Props interface violations**:
```javascript
<ActivateOffersBanner>
  {/* Wrong children type - no compile-time error */}
  <div>Invalid child</div>  
</ActivateOffersBanner>
```

**Why I was dependent on types**: I used TypeScript as a **crutch** instead of writing defensive code.

**Without TypeScript, I need**:
- Runtime type checking
- PropTypes validation  
- Explicit error handling
- More defensive programming

**Reality check**: My code isn't actually robust; TypeScript just hides the fragility.

### 54. **Design Pattern Criticism**

**Q: The composition pattern you chose creates indirection that makes debugging harder. Defend or admit the tradeoff.**

A: **I have to admit this tradeoff exists.**

**Debugging nightmare scenario**:
```
User reports: "Banner not showing in Settings"

Developer debugging path:
1. Check Settings page
2. Find UserAccount component  
3. See ActivateOffersBanner wrapper
4. Check ActivateOffersBanner logic
5. Check ModalContext setup
6. Check feature flags
7. Check SettingsOfferBanner component
8. Check GraphQL hook
9. Check conditional logic
```

**With simple approach**:
```
1. Check Settings page
2. Find banner component with if-statement
3. Done
```

**The indirection cost is real**: 3-4 layers of abstraction for debugging vs 1.

**When I'd defend composition**: If we had 10+ domains with complex shared logic
**Current reality**: 2 domains, simple logic - the indirection cost exceeds the benefit

**Honest admission**: I optimized for architectural beauty over debugging simplicity.

**Q: "Your solution has too many layers of abstraction for a simple banner." Counter this argument.**

A: **I can't effectively counter this argument.**

**Layers in my solution**:
1. Feature flag wrapper
2. Error boundary 
3. Suspense boundary
4. Modal context provider
5. Children rendering
6. Domain-specific component
7. GraphQL hook
8. Conditional logic

**For a banner that shows/hides based on subscription status.**

**The criticism is valid**:
- 8 layers for simple conditional rendering
- Each layer adds cognitive load
- Each layer is a potential failure point
- Each layer needs to be understood for debugging

**Weak counter-argument**: "It's extensible and maintainable"
**Strong counter-criticism**: "It's over-engineered for the problem scope"

**Honest response**: "You're right. I let architectural principles override pragmatic simplicity."

### 55. **Resource Constraints Reality**

**Q: You have 30 minutes to implement 5 more banner types. Your current architecture won't scale - what do you do?**

A: **My architecture completely breaks down under time pressure.**

**Current approach requires per banner type**:
- New domain folder structure
- New banner component
- Context integration
- GraphQL integration
- Testing setup
- Documentation

**Time per banner**: ~45 minutes minimum
**Available time**: 6 minutes per banner

**What I'd do (abandon my architecture)**:
```tsx
const BANNER_CONFIGS = {
  analytics: { title: "Track Analytics", hideWhenSubscribed: true },
  support: { title: "Get Support", hideWhenSubscribed: false },
  billing: { title: "Manage Billing", hideWhenSubscribed: false },
  // ... 2 more
};

const ConfigurableBanner = ({ type }) => {
  const config = BANNER_CONFIGS[type];
  // Simple implementation
};
```

**Reality check**: My "scalable" architecture doesn't scale under time constraints. Configuration beats composition for rapid development.

**Lesson learned**: Optimize for the most common constraint (time) not the least common (perfect architecture).

**Q: The team has one junior developer. Your solution is too complex for them to maintain. How do you simplify?**

A: **My solution is definitely too complex for a junior developer.**

**Complexity factors**:
- React Context patterns
- Composition vs configuration mental models
- Domain-driven architecture concepts
- GraphQL with Suspense
- TypeScript advanced patterns

**Simplified version**:
```tsx
// Single file solution
const ActivateOffersBanner = ({ domain }) => {
  const [showModal, setShowModal] = useState(false);
  const userInfo = useUserInfo(); // Simple hook
  
  // All logic in one place
  if (domain === 'settings' && userInfo.isSubscribed) {
    return null;
  }
  
  return (
    <div className={domain === 'settings' ? 'settings-style' : 'promotions-style'}>
      <button onClick={() => setShowModal(true)}>Activate</button>
      {showModal && <Modal onClose={() => setShowModal(false)} />}
    </div>
  );
};
```

**What I'd remove**:
- Context API (use props)
- Separate domain components (use conditional rendering)
- Complex file structure (single file)
- Advanced TypeScript (basic types only)

**Key insight**: Junior developers need **fewer concepts**, not **better architecture**.

### 56. **Production Horror Stories**

**Q: This code caused a production outage because modal state got corrupted. Walk me through how that could happen.**

A: **Several corruption scenarios in my implementation:**

**Scenario 1: Context provider unmounts during modal open**
```tsx
// User navigates away while modal is open
// ModalContextProvider unmounts
// Modal state lost but modal DOM still exists
// User can't close modal - app frozen
```

**Scenario 2: Multiple ActivateOffersBanner instances**
```tsx
// If multiple instances exist on same page
// Each has its own ModalContext
// Modals interfere with each other
// State corruption between instances
```

**Scenario 3: Rapid state updates**
```tsx
// User clicks rapidly between domains
// Multiple setShowModal calls in flight
// Race condition corruption
// Modal stuck in intermediate state
```

**Most likely culprit**: #1 - Context provider lifecycle not handled properly.

**Why I missed this**: I tested happy path scenarios, not navigation edge cases.

**Q: Memory usage spikes every time users interact with banners. Identify the leak in your architecture.**

A: **Multiple memory leaks in my Context implementation:**

**Leak #1: Function recreation**
```tsx
// These functions are recreated on every render
// Old references not garbage collected if closures capture them
const closeModal = () => setShowModal(false);
const openSubscriptionModal = () => setShowModal(true);
```

**Leak #2: Event listeners not cleaned up**
```tsx
// In modal focus trap (not shown in code but implied)
useEffect(() => {
  document.addEventListener('keydown', handleTabKey);
  // Missing cleanup in some code paths
}, []);
```

**Leak #3: Context subscription accumulation**
```tsx
// Each banner component subscribes to context
// On rapid navigation, subscriptions pile up
// Old subscriptions not properly cleaned
```

**Root cause**: I didn't test memory usage over time with real user interaction patterns.

**Detection**: Should have used React DevTools Profiler to catch this.

### 57. **Architectural Philosophy Challenge**

**Q: Is your solution an example of good software engineering or academic over-engineering? Defend your choice.**

A: **If I'm brutally honest, it's academic over-engineering.**

**Good engineering characteristics it has**:
- Clean separation of concerns
- Extensible architecture  
- Type safety
- Testable components

**Over-engineering characteristics it has**:
- Solves for hypothetical future requirements
- More complex than business problem warrants
- High cognitive load for simple task
- Optimization for elegance over pragmatism

**The test**: Would I build this solution if I were spending my own money on development time?

**Honest answer**: No. I'd build the 20-line version first, refactor when I actually had 5+ domains.

**Reality check**: I optimized for architecture purity and interview impressions, not business value and maintainability.

**Q: Rate your solution from 1-10 for: Simplicity, Maintainability, Performance, Testability. Justify the lowest score.**

A: **Honest ratings**:
- **Simplicity: 3/10** (Lowest score)
- **Maintainability: 7/10** 
- **Performance: 6/10**
- **Testability: 8/10**

**Justifying Simplicity (3/10)**:
- 6 files for a conditional banner
- 3+ architectural patterns to understand
- Context API for 2 consumers
- Mental model includes domain boundaries, composition patterns, GraphQL integration
- New developer needs to understand React Context, composition patterns, domain architecture
- Simple problem: "show different UI in Settings" → Complex solution

**Why it's the lowest**: Simplicity enables everything else. Complex solutions may be technically correct but are:
- Harder to debug
- Harder to onboard
- More likely to have bugs
- More expensive to maintain

**Better approach**: Start simple (7-8/10 simplicity), refactor when complexity is justified by business requirements.

### 58. **Cognitive Load & Complexity**

**Q: A new developer needs to understand your solution to fix a bug. How many concepts do they need to learn?**

A: **Counting the concepts required:**

1. **React Context API** - Provider/Consumer pattern
2. **Composition pattern** - Children prop delegation  
3. **Domain-driven architecture** - Domain boundaries and responsibilities
4. **Inversion of control** - Component dependency injection
5. **GraphQL with Suspense** - Data fetching with loading states
6. **Feature flags** - Conditional feature rendering
7. **Error boundaries** - React error handling
8. **TypeScript interfaces** - Context and prop types
9. **Custom hooks** - useModal abstraction
10. **File organization patterns** - Where to find what

**Total: 10+ concepts** for a banner bug fix.

**Comparison**: Simple implementation = 2 concepts (React state + conditional rendering)

**Reality check**: That's 5x the cognitive load for the same functionality. Unjustifiable complexity.

**Q: Your solution introduces 5 new files and 3 new patterns. Justify why a simple if-statement wouldn't have worked.**

A: **I can't justify this.**

**Simple if-statement solution**:
```tsx
const ActivateOffersBanner = ({ domain }) => {
  const { hasSubscribedToOffers } = useUserInfo();
  
  if (domain === 'settings' && hasSubscribedToOffers) {
    return null; // Hide in settings when subscribed
  }
  
  return domain === 'settings' 
    ? <SettingsUI />  // Gray background, horizontal
    : <PromotionsUI />; // Gradient, success state
};
```

**This works and**:
- Solves the exact requirement
- 1 file vs 6 files
- 1 pattern vs 3 patterns  
- 10 lines vs 100+ lines
- Debuggable in 30 seconds

**My justification attempts**:
- "But scalability!" → YAGNI (You Aren't Gonna Need It)
- "But separation of concerns!" → Over-separation for simple logic
- "But domain boundaries!" → Academic purity over practical value

**Honest answer**: I chose complexity to demonstrate technical skill, not to solve the business problem efficiently.

### 59. **Regression & Maintenance Fears**

**Q: What's the most likely place for a regression to be introduced in your codebase?**

A: **The GraphQL shared hook dependency is the biggest regression risk.**

**Failure scenario**:
1. Backend team updates user schema
2. `useSuspenseUserInfo` breaks
3. Both Settings AND Promotions banners break simultaneously
4. Customer-facing feature down across multiple domains

**Why it's the most dangerous**:
- **Single point of failure** affects multiple domains
- **Silent failures possible** if data shape changes subtly
- **Cross-team dependency** - frontend breaks due to backend changes
- **No isolation** - can't fix one domain without fixing the hook

**Other high-risk areas**:
- Context state management (easy to corrupt)
- Feature flag integration (external service dependency)
- Modal focus trapping (browser compatibility issues)

**The fundamental problem**: My architecture has too many **coupling points** where a single change breaks multiple features.

**Q: If you left the company tomorrow, what part of your solution would the team struggle to maintain?**

A: **The ModalContext and composition pattern relationship.**

**Why this would be problematic**:
- **Non-obvious data flow** - modal state flows through Context, but rendering is delegated to children
- **Implicit contracts** - children must use `useModal` hook, but there's no enforcement
- **Complex debugging** - modal issues could be in context, wrapper, or child components
- **Pattern knowledge required** - next developer needs to understand composition pattern to extend it

**Documentation that would be missing**:
- How to add a new domain banner
- How modal state flows through the system
- Why the architecture was chosen over simpler alternatives
- Debugging guide for common modal issues

**Reality check**: If the pattern isn't obvious enough to be maintained without me, it's too complex.

### 60. **Honest Self-Assessment**

**Q: If you were interviewing someone who submitted this solution, what would concern you most?**

A: **My biggest concern would be: "Does this person optimize for architectural elegance over business value?"**

**Red flags I'd see in my own solution**:
- Builds for hypothetical future requirements
- Adds complexity without proportional value
- Chooses interesting technical challenges over simple solutions  
- May struggle with YAGNI (You Aren't Gonna Need It) principle
- Might over-engineer production systems

**Follow-up questions I'd ask myself**:
- "How would you build this if you had only 2 hours?"
- "What would you remove if the client said 'too expensive'?"
- "Have you ever simplified an over-engineered solution?"

**Concern**: This person might create maintenance nightmares in production codebases.

**Q: What would you do differently if you started this exercise again from scratch?**

A: **Complete approach change:**

1. **Start with simplest solution** - single component with props
2. **Solve only current requirements** - 2 domains, different UI
3. **Measure complexity cost** - is the abstraction worth it?
4. **Refactor when justified** - when 3rd domain actually needs it

**Specific changes**:
```tsx
// V1: Simple solution
<ActivateOffersBanner variant="settings" />

// V2: When needed
<ActivateOffersBanner domain="settings" config={settingsConfig} />

// V3: Only if justified
// Current complex architecture
```

**Mindset change**: **"What's the minimum viable solution?"** instead of **"What's the most elegant architecture?"**

**Key insight**: Good engineering is finding the **simplest solution that works**, not the most sophisticated solution possible.

**Q: On a scale of 1-10, how confident are you that this solution handles all edge cases? Why not 10?**

A: **Confidence level: 4/10**

**Why not 10**:
- **Never tested rapid clicking** - modal state corruption possible
- **Never tested navigation during modal** - context lifecycle issues
- **Never tested memory usage over time** - potential leaks
- **Never tested error scenarios** - GraphQL failures, network issues
- **Never tested accessibility** - focus traps incomplete
- **Never tested with feature flag service down** - unknown behavior

**Why even 4/10**:
- Basic happy path works
- TypeScript catches some errors  
- React's built-in resilience helps

**Reality check**: I built for the demo scenario, not production reality. A robust solution would have:
- Comprehensive error handling
- Performance testing  
- Accessibility compliance
- Edge case scenarios tested
- Graceful degradation strategies

**The gap between 4 and 10 is production-readiness.**

These comprehensive answers demonstrate brutal honesty about the architectural decisions, showing both self-awareness of over-engineering tendencies and the ability to critically evaluate technical choices under pressure. They reveal a mature understanding of when complexity is justified versus when simplicity serves the business better.
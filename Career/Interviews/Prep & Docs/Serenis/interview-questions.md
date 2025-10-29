# Frontend Interview Questions - Serenis Task

## Task Understanding & Analysis

### 1. **Problem Analysis**
- Can you walk me through the main challenge presented in this exercise?
- What was the core requirement regarding the `ActivateOffersBanner` component?
- How did you interpret the requirement to "customize the UI exclusively when rendered within the Settings domain"?
- What was the significance of the conditional rendering requirement for already subscribed users in the Settings context?

### 2. **Requirements Interpretation**
- How did you understand the phrase "core logic is fully encapsulated within the Promotions domain"?
- What constraints did this architectural requirement impose on your solution?
- How did you balance the need for UI customization while respecting domain boundaries?

## Architecture & Design Patterns

### 3. **Domain-Driven Design**
- How does your solution respect the domain boundaries established in the codebase?
- Why did you choose to create separate `PromotionsOfferBanner` and `SettingsOfferBanner` components?
- How does this approach maintain the principle of domain encapsulation?
- What are the benefits of this architectural decision for maintainability and extensibility?

### 4. **Component Composition Pattern**
- Can you explain the composition pattern used with `ActivateOffersBanner`?
- How does the `children` prop pattern work in your solution?
- What are the advantages of this approach over prop-based configuration?
- How does this pattern enable different UI presentations across domains?

### 5. **Inversion of Control**
- How does your solution demonstrate the inversion of control principle?
- Explain how `ActivateOffersBanner` delegates UI rendering to its children.
- What are the benefits of this approach for component reusability?

## State Management & Context API

### 6. **Context API Implementation**
- Why did you choose to implement a `ModalContext`?
- How does the `ModalContextProvider` centralize modal state management?
- What are the benefits of this approach over local state management?
- How does the context pattern improve component decoupling?

### 7. **State Management Design**
- Walk me through the modal state lifecycle in your implementation.
- How do different components interact with the modal state?
- What error handling did you implement for the context usage?
- How does the `useModal` hook ensure proper context usage?

### 8. **React Context Best Practices**
- How did you optimize the context value to prevent unnecessary re-renders?
- Explain the use of `useMemo` in your `ModalContextProvider`.
- Why is the error boundary important in the context provider?

## Code Organization & File Structure

### 9. **Refactoring Decisions**
- Why did you move `ActivateOffersBanner` from the promotions domain to the shared components folder?
- How does this refactoring improve code organization?
- What was the thought process behind this structural change?

### 10. **Import/Export Patterns**
- How do you manage dependencies between domains in your solution?
- Explain the export strategy used in domain index files.
- How does your approach prevent circular dependencies?

### 11. **Component Location Strategy**
- What criteria did you use to decide where each component should be located?
- How does your file structure support the domain-driven architecture?
- What would you consider when adding new domains or components?

## React Patterns & Best Practices

### 12. **Component Design Principles**
- How do your components follow the Single Responsibility Principle?
- Explain the separation of concerns in your solution.
- How do you ensure components are testable and maintainable?

### 13. **Error Handling & Loading States**
- How does your solution handle error scenarios?
- Explain the use of `ErrorBoundary` and `Suspense` in `ActivateOffersBanner`.
- What loading states are managed and why?

### 14. **React Hooks Usage**
- How do you leverage custom hooks in your solution?
- Explain the role of `useSuspenseUserInfo` in your components.
- What benefits does the custom `useModal` hook provide?

### 15. **Feature Flag Integration**
- How does the feature flag system work in your implementation?
- What happens when `ff_activate_offers_banner` is disabled?
- How does this pattern support feature rollouts and A/B testing?

## Conditional Rendering & Business Logic

### 16. **Domain-Specific Behavior**
- How do you achieve different behaviors between Promotions and Settings domains?
- Explain the conditional rendering logic in `SettingsOfferBanner` vs `PromotionsOfferBanner`.
- Why does Settings hide the banner when users are subscribed, but Promotions shows a success state?

### 17. **Business Logic Separation**
- Where is the subscription status logic handled in your solution?
- How do you ensure business rules are consistently applied?
- What would happen if the subscription logic needed to change?

## Performance & Optimization

### 18. **Re-render Optimization**
- How do you prevent unnecessary re-renders in your context implementation?
- What React optimization techniques did you apply?
- How does the component composition pattern affect performance?

### 19. **Bundle Size & Code Splitting**
- How does your architecture support code splitting?
- What considerations did you make for bundle optimization?
- How would your solution scale with additional domains?

## GraphQL & Data Management

### 20. **Data Fetching Strategy**
- How does your solution integrate with the existing GraphQL setup?
- Explain the use of Suspense with GraphQL queries.
- What error scenarios are handled in data fetching?

### 21. **Data Flow**
- How does user subscription data flow through your components?
- What happens when the subscription status changes?
- How would you handle loading and error states for the user data?

## Testing Considerations

### 22. **Testability**
- How would you test the different UI presentations in each domain?
- What testing strategies would you apply to the context provider?
- How would you mock the feature flags for testing?

### 23. **Component Testing**
- How would you test the conditional rendering logic in your components?
- What edge cases should be considered for testing?
- How would you test the modal functionality?

## Scalability & Extensibility

### 24. **Adding New Domains**
- How would you add a third domain that needs a different banner presentation?
- What changes would be required to your current architecture?
- How does your solution support future customization requirements?

### 25. **Component Evolution**
- How would you handle adding new props or functionality to the banner?
- What if the modal needed different behavior in different domains?
- How extensible is your current solution?

### 26. **Maintenance Considerations**
- What makes your solution maintainable for future developers?
- How would you document this architecture for team members?
- What potential pain points might arise as the codebase grows?

## Technology Choices & Alternatives

### 27. **Alternative Solutions**
- What other approaches could you have taken to solve this problem?
- Why did you choose composition over configuration (props)?
- What are the trade-offs of your chosen approach?

### 28. **React Patterns Comparison**
- How does your solution compare to using render props?
- What about higher-order components (HOCs)?
- When would you choose context over prop drilling?

### 29. **State Management Alternatives**
- Could this have been solved without Context API?
- When would you consider using Redux or Zustand instead?
- What are the benefits of your lightweight context approach?

## Code Review & Best Practices

### 30. **Code Quality**
- How do you ensure consistent code style across domains?
- What linting and formatting rules would you apply?
- How do you handle TypeScript type definitions across domains?

### 31. **Git Strategy**
- Walk me through your commit strategy and why you structured commits this way.
- How do your commit messages reflect the architectural changes?
- What would be your branching strategy for this type of feature?

### 32. **Documentation**
- How would you document this architectural pattern for your team?
- What inline documentation would you add to the code?
- How would you onboard new developers to this pattern?

## Next.js & Framework-Specific Questions

### 33. **Next.js Integration**
- How does your solution work with Next.js App Router?
- What considerations did you make for server-side rendering?
- How do client components integrate with your architecture?

### 34. **Styling & CSS**
- How do you manage styling consistency across different banner presentations?
- What approach would you take for theming and design tokens?
- How would you handle responsive design for different domains?

## MSW & Mocking Strategy

### 35. **Development Environment**
- How does your solution work with the MSW (Mock Service Worker) setup?
- What considerations did you make for the mocked data?
- How would you handle different test scenarios with mocked data?

## Real-World Scenarios

### 36. **Production Considerations**
- What would you monitor in production for this feature?
- How would you handle rollback scenarios?
- What metrics would indicate success or failure?

### 37. **Team Collaboration**
- How would multiple developers work on different domains simultaneously?
- What merge conflict scenarios might arise and how would you prevent them?
- How does your architecture support parallel development?

### 38. **Migration & Deployment**
- How would you migrate this feature to production safely?
- What deployment strategy would you recommend?
- How would you handle backward compatibility?

## Critical Thinking & Problem Solving

### 39. **Trade-offs & Decisions**
- What was the most challenging architectural decision in your solution?
- How did you evaluate different approaches?
- What compromises did you make and why?

### 40. **Future Improvements**
- What would you improve in your solution given more time?
- How would you handle more complex customization requirements?
- What patterns would you establish for similar cross-domain features?

---

## Bonus: Advanced Architecture Questions

### 41. **Micro-frontend Considerations**
- How would your solution adapt to a micro-frontend architecture?
- What challenges would arise with domain isolation?
- How would you handle shared state across micro-frontends?

### 42. **Performance at Scale**
- How would your solution perform with 10+ domains?
- What caching strategies would you implement?
- How would you optimize for mobile performance?

### 43. **Accessibility**
- How would you ensure your modal implementation is accessible?
- What ARIA patterns would you apply?
- How would you handle keyboard navigation across different banner styles?

## Critical Thinking & Pressure Questions

### 44. **Self-Critique & Weakness Analysis**
- Name three significant flaws or mistakes in your implementation. How would you fix the most critical one?
- If you had to delete 50% of your code, which parts would you remove and why?
- What's the worst design decision you made in this solution? Walk me through your reasoning for why it's wrong.
- If a senior developer told you this architecture was "over-engineered", how would you defend it? What if they were right?

### 45. **Alternative Implementation Challenges**
- Implement the same functionality in 20 lines of code or less. What would you sacrifice?
- How would you solve this problem if React Context API didn't exist?
- What if I told you this solution needs to work with React 16 (no hooks)? What would break?
- Rebuild this feature using only prop drilling - no Context. Why is your current solution actually worse?

### 46. **Scalability Reality Check**
- Your solution works for 2 domains. What breaks when you have 50 domains? Be specific.
- A junior developer just copied your `SettingsOfferBanner` to create 10 more banners. What went wrong with your architecture?
- Your `ModalContext` becomes a bottleneck with 1000+ components. How did you not see this coming?
- The bundle size grew by 200KB after implementing your solution. Justify why that's acceptable or admit it's not.

### 47. **Business Logic Contradiction**
- Product manager says: "Actually, we need Settings banner to show different content based on user subscription tier." Your current architecture can't handle this elegantly - what do you do?
- Marketing wants A/B testing with 15 different banner variants. Your composition pattern just became unmaintainable - defend or redesign?
- Backend team changed the GraphQL schema and broke your `useSuspenseUserInfo`. Your shared hook decision was wrong - explain why.
- Security audit flags your solution for potential XSS vulnerabilities. Where are the risks in your implementation?

### 48. **Performance & Memory Pressure**
- Your app now has memory leaks. Walk me through how your Context implementation could be causing them.
- Every banner re-renders on every modal state change. Your optimization strategy failed - what did you miss?
- The app crashes on mobile devices with limited memory. How is your solution contributing to this?
- Page load time increased by 300ms after your changes. Profile and explain where the performance cost is coming from.

### 49. **Team Collaboration Failures**
- A teammate implemented a banner that doesn't use your architecture at all. What does this say about your solution's adoptability?
- Code review feedback says your solution is "too complex for the problem." How do you respond when you disagree?
- New developers consistently implement banners wrong using your pattern. Is this a documentation problem or an architecture problem?
- Your solution caused 3 merge conflicts this week. What's wrong with your component boundaries?

### 50. **Edge Cases & Error Scenarios**
- What happens if the GraphQL query returns data in an unexpected format? How does your error boundary help?
- User clicks the banner 50 times rapidly. What breaks in your modal state management?
- The feature flag service is down. Does your app break gracefully or crash?
- Network connection drops while modal is open. Walk me through the user experience failure cascade.

### 51. **Requirements Misinterpretation**
- Looking back at the original requirement, did you actually solve the right problem? What assumptions did you make?
- The requirement says "core logic fully encapsulated within Promotions domain" - did you violate this by moving components around?
- You created a complex architecture for what could be solved with CSS classes. Justify the engineering overhead.
- The assignment was about UI customization, but you built a state management system. Did you over-solve?

### 52. **Code Quality Under Pressure**
- Fix a critical bug in your `ModalContext` implementation in 2 minutes. What would you change first?
- If this code were going to production tomorrow, what would you be most worried about?
- Walk me through the most brittle part of your implementation. How would you make it more robust?
- Your solution has zero tests. Write a test that would expose the biggest weakness in your architecture.

### 53. **Technology Stack Challenges**
- You're told to migrate this to Vue.js. What concepts don't translate and why did you choose React-specific patterns?
- How would your solution work without TypeScript? What breaks and why were you dependent on types?
- The team decides to use Zustand instead of Context API. How much of your architecture becomes obsolete?
- You need to support Internet Explorer 11. What modern JavaScript features did you use that won't work?

### 54. **Design Pattern Criticism**
- The composition pattern you chose creates indirection that makes debugging harder. Defend or admit the tradeoff.
- Your inversion of control makes the data flow less transparent. How do you respond to this criticism?
- "Your solution has too many layers of abstraction for a simple banner." Counter this argument.
- Someone says your domain boundaries are arbitrary and don't reflect real business logic. Prove them wrong.

### 55. **Resource Constraints Reality**
- You have 30 minutes to implement 5 more banner types. Your current architecture won't scale - what do you do?
- The team has one junior developer. Your solution is too complex for them to maintain. How do you simplify?
- Budget constraints mean no TypeScript, no advanced React features. Rebuild your solution with these constraints.
- You can only use 2 files total for your implementation. What would you keep from your current approach?

### 56. **Production Horror Stories**
- This code caused a production outage because modal state got corrupted. Walk me through how that could happen.
- A customer is stuck with a modal that won't close. Debug the most likely cause in your implementation.
- The feature flag rolled back but some users still see new banners. What went wrong with your feature flag integration?
- Memory usage spikes every time users interact with banners. Identify the leak in your architecture.

### 57. **Architectural Philosophy Challenge**
- Is your solution an example of good software engineering or academic over-engineering? Defend your choice.
- You optimized for extensibility at the cost of simplicity. Was this the right tradeoff for a 2-domain problem?
- Your architecture assumes requirements will change in specific ways. What if they change in ways you didn't anticipate?
- Rate your solution from 1-10 for: Simplicity, Maintainability, Performance, Testability. Justify the lowest score.

### 58. **Cognitive Load & Complexity**
- A new developer needs to understand your solution to fix a bug. How many concepts do they need to learn?
- Your solution introduces 5 new files and 3 new patterns. Justify why a simple if-statement wouldn't have worked.
- Mental model mapping: How does a developer go from "I need to change banner text" to knowing which file to edit?
- You've created abstractions on top of React abstractions. When does abstraction become a liability?

### 59. **Regression & Maintenance Fears**
- What's the most likely place for a regression to be introduced in your codebase?
- If you left the company tomorrow, what part of your solution would the team struggle to maintain?
- Which component would be hardest to refactor if requirements changed significantly?
- Your solution will be maintained for 5 years by different developers. What will break first?

### 60. **Honest Self-Assessment**
- If you were interviewing someone who submitted this solution, what would concern you most?
- What would you do differently if you started this exercise again from scratch?
- On a scale of 1-10, how confident are you that this solution handles all edge cases? Why not 10?
- What's one thing you hoped the interviewer wouldn't ask about your implementation?

These questions cover the key architectural decisions, React patterns, and engineering principles demonstrated in your solution, providing interviewers with comprehensive insights into your problem-solving approach and technical expertise.
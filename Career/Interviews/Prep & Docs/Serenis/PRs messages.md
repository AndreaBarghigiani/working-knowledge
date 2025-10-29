# Quick and dirty
## Branch
`feat/local-banner-changes`

## Title
Add `clickTarget` prop for domain-specific banner UI variants

## Message
This implementation introduces a `clickTarget` prop to enable UI customization of the
  `ActivateOffersBanner` based on its intended usage context.

  The `clickTarget` union type (`'banner' | 'button'`) drives UI behavior:
  - `'banner'` (default): Full-width clickable banner
  - `'button'`: Separate button element within banner layout

 I chose a union type over a boolean (`withSeparateButton`) to allow for future UI variants.

### 👍 Pros
- this implementation has been really quick to implement
- we return early if `clickTarget === 'button' && hasSubscribedToOffers`, reducing renders
- keeps the business logic and the domain in place
- does not refactor much the structure making it easier to reduce merge conflicts 

### 👎 Cons
- while `clickTarget` could expand to more use cases, it is really limited
- we kept everything inside the same component, making it hard to read especially if we will need to expand with multiple use cases
- it is really hard to test specific part of the application because everything is in the same function

Overall I think that this implementation is a good tradeoff if we need to act quickly. But I'd suggest to open a ticket for a future refactor to increase maintainability and extensibility.

# Thoughful approach
## Branch
`feat/activate-offers-banner-domain-customization`

## Title
Refactor ActivateOffersBanner for domain-specific UI customization

## Message
This refactor enables domain-specific UI customization of the ActivateOffersBanner while maintaining proper domain encapsulation, as required for Settings domain integration.

### 🦶Steps
1. introduced `ModalContext.tsx` to provide a central place able to handle the modal state, so the developer can easily subscribe to it and handle state
2. moved `ActivateOffersBanner` into the general `components/` folder to make clear that it can been imported anywhere in the project
3. introduced domain specific banner components, `PromotionsOfferBanner` and `SettingsOfferBanner`, to isolate logic
4. kept `graphql/` folder in promotions domain to maintain domain encapsulation and communicate ownership

### 👍 Pros
- introduces a clear separation of concerns, making it easier to test each function in isolation
- keeps **domain encapsulation** in place 
- the UI customizations are totally separated and do not interfere with each other
- Context API offers a central place to edit and read modal state
- makes easy to add new domain-specific banner variants
- handled performance issues as modal context only renders when needed

### 👎 Cons
- heavily refactor of codebase, increasing the possibility of merge conflicts
- it could be an overkill, depending of future implementations

Overall I think that this approach present a good compromise and increases the quality of life for the maintainability and extensibility of the feature. While the local state of the modal was a good approach, the introduction of the Context API provides a clean abstraction that separates modal concerns from UI presentation and allowed me to abstract  `children` prop from the original component leveraging the composability nature of React.
So finally the designer has developed a proper reasoning to style all the spacing in the pages of this app.

The first edit that I am planning to make is to have a single `Container` that wraps all the pages content, but this is just it because we will handle the spacing between components with each component `margin`, so they can collapse in case two components will be one under the other. As it should be.

The following is the collection between the wrapping `div` of each component and I'll provide you the Tailwind CSS classes since I want to use them inside my FE.
- **Hero**: as you can see we have several Hero components `CenteredHero`, `ScrollingHero` and `SimpleHero` that I've recently refactored. The spacing for the component is `mt-16 mb-24`
- **Dynamic Zone Wrapper**: the Piattaforma pages have a dynamic zone that can use different component inside it, but it has a general wrapper that we can leverage to handle spacing and set it as `my-24`
- **Carousel**: the carousel has a standard spacing of `my-24`
- **Media & Text**: we also have in many pages a Media & Text component where it's wrapper has to be set with a `my-24` spacing in all of its variants
- **Review & QuestionCard**: in some pages we have a wrapper that holds a ReviewCard next to a Question card, the spacing for its wrapper is `mt-24 mb-28`
- **CaseStudies & OtherButtons**: we need to set a wrapper for this section that is used in many pages and the spacing is `my-28`
- **PreFooter**: while this component has different shapes it's spacing is `mt-24 mb-12`
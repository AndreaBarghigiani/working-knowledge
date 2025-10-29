Notes based on [this article](https://blog.logrocket.com/build-strongly-typed-polymorphic-components-react-typescript/).

The base definition is that a polymorphic component can be rendered as a unique element by passing a single prop. For this not, the prop that we are aiming for will be `as`.

## Simpliest polymorphic component
Making a component polymorphic is as simple as:
```jsx
const MyComponent = ({ as, children }) => {
  const Component = as || "span";

  return <Component>{children}</Component>;
};
```
 As you can see the prop `as` is not used *as a prop* in building the component but is used to create a React component, if `as` is passed that HTML it'll be used otherwise we default to `span`.

### Downside of this approach
- `as` could be a non-valid HTML element, we need to protect ourselves
- the user can pass the wrong attributes to an element (think of pass the `href` attribute to a `span` element, no bueno).
- with the example above we **cannot pass** attributes altogether
 
 
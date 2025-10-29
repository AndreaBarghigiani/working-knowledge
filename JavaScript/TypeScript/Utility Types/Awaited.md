When we work with functions that return a [[Promise]], the returning type will look something like `Promise<something>`.

But most of the time, while working with types, we do not find that `Promise<>` particularly useful. Well to be honest I still have to find a use case for it while working with the returned values 😅

In TypeScript 4.1 the `Awaited` utility type has been introduced and when we mix it with [[ReturnType]] it makes incredibly easier to infer the type of value returned by an async function.

```ts
const getUser = () => {
  return Promise.resolve({
    id: "123",
    name: "John",
    email: "john@example.com",
  });
};

type ReturnValue = Awaited<ReturnType<typeof getUser>>;
```
As you can see, the `getUser` function returns a Promise and we still use the `typeof` operator combined with `ReturnType` to infer the types.

But since we're dealing with a Promise here, we also leverage `Awaited` that accepts a generics to infer a type that's only considering the awaited value and "ignores" the Promise.
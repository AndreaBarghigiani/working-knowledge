The `keyof` is a different kind utility type. Many of the ones we're use to leverage inside our codebases has a accepts a generic type that will allow them to access the type we're currently passing.

Well `keyof` is different because it just wants a space and the type object we want to extract keys from:
```ts
type Person = {
	name: string,
	age: number
}

type PersonKeys = keyof Person; // 
```
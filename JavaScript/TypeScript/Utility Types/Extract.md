`Extract` is a cool utility type that, as the name suggest, is able to extract a part of a type from another type.

This is particularly useful when you need to use with a type unions, especially the ones that define objects.

```ts
type Person = {
	firstName: "John",
	gender: "male",
	age: 41
} | {
	name: "Samantha",
	gender: "female",
	age: 42
} | {
	name: "Ash",
	gender: "female",
	age: 7
} | {
	name: "Peter",
	gender: "male",
	age: 4
}
```

In this example, the `Person` type can be only an object that has these specific shapes. I agree, this is somewhat too
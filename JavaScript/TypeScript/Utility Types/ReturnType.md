The `ReturnType` utility type extracts the return type of a function and allow to infer the type that a function will return without executing it.

### Example
```ts
function myName(name: string){
	return name;
}

type myNameType = ReturnType<typeof myName>
```
In the example above I could just have used `string` to define the type of `myNameType` but doing so I locked myself into such type and if the function declaration will change in future I'll need to update `myNameType` manually.
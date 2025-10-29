We now know [[ReturnType]] utility type able to give us back the returned type for the value that a specific function returns. But what about the parameters?

If we're on a project where we want to promote consistency, it could be great if we could create a type that is adapting to the function params.

Luckly for us we have `Parameters`, that works in a similar way as the previous mentioned `ReturnType` 🎉

```ts
const complexParams = (
	name: string,
	options?: {
		type: "small" | "large",
		isFeatured: boolean,
		advanced?: {
			onlyAdmin: boolean,
			minRole: string
		}
	}
) => {}

type complexParamsParameters = Parameters<typeof complexParams>
```
We still need to use `typeof` here because it translates the declaration of our function into a type, but with `Parameters` we extract a tuple that we can use to force any other function to respect the same structure for our params.

This is the resulting type:
```ts
type complexParamsParameters = 
[
	name: string, 
	options?: {
	    type: "small" | "large";
	    isFeatured: boolean;
	    advanced?: {
	        onlyAdmin: boolean;
	        minRole: string;
	    };
	} 
	| undefined 
] 
```
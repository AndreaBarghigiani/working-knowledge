# Remember to pass IN the `register`
While working with this library I faced the following error:
```
React does not recognize the `valueAsNumber` prop on a DOM element
```
The issue was not from the library itself but **how I used it**, my declaration was wrong so make sure that if you need to tell RHF how to handle a value to do it **inside** the `register` fn.

Example:
```jsx
// Throw error
<input
	type="number"
	id="currentHolding"
	step=".01"
	{...register("currentHolding"), { valueAsNumber: true }}
/>
// Correct way
<input
	type="number"
	id="currentHolding"
	step=".01"
	{...register("currentHolding", { valueAsNumber: true })}
/>
```
Notice that in the first case, `, { valueAsNumber: true }` is **outside** `register`.

 ## Separated notes
 - [[How to track controlled components]]
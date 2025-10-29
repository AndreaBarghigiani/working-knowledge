We saw how  [[Career/Socials Activities/GreatFrontEnd/Functions have .length|Functions have .length]] could be helpful to know how many parameters a function expects by it's declaration. 

But what about the number of arguments the function is currently called with?

We have two distinct approaches, the first one though will not work with arrow functions 😞

## Return the `length` of the `arguments` variable
This is an implicit way that allows us to return the number of parameters passed to a function since 1997, and unfortunately, it does not work with modern arrow functions.

The concept is simple: even if the function declaration does not show any parameters accepted by the function, if the user of our function decides to pass something to it `arguments.length` will be able to return the number of parameters.

Here's an example:
```js
function countArgs(){
	return `You passed ${arguments.length} arguments.`.
}

countArgs() // You passed 0 arguments.
countArgs(1) // You passed 1 arguments.
countArgs(1, 3, 5) // You passed 3 arguments.
```

This looks great, but we have to keep in mind few things when we work with this approach.

We already saw that this approach is not good with arrow functions, but we also have to keep in mind that `arguments` is not a real array. It has the `length` prop as all other arrays, and you can also loop over it with a `for ... of` loop, but if you try to use any other array method (like `map(),` `filter()` and so on) you'll get an error.

On top of that, based on the declaration, the user will not know if the function does something with the parameters that he'll pass. At the end of the day, the functions have empty parentheses.

This means that the fact that the function is able to use some parameters is hidden from the user of our function, modern JavaScript tends to be more explicit about it.

## Leverage rest parameters and write modern JavaScript
With the advent of ES6 syntax, many things have changed in the JavaScript ecosystem. I do not want to talk about all the new keywords and syntactic sugar that was introduced, my focus today is on how we can return the number of arguments a function has been called with.

We just saw `arguments.length`, and while it's just a one-liner it leaves a loot of room for improvements.

For example, we're used to write arrow functions because they require less code and their implicit return is pretty useful. But the fact that `arguments.length` does not work in them it's kind of a bummer.

Then let's leverage a new piece of syntax to give us all the functionality of `arguments.length` plus something more:
```js
const countArgs = (...args) => args.length
```
Obviously, this is just a one-liner, and I have done my best to make it harder to read by leveraging all the utilities of an arrow function. But while you'll probably not use the function anywhere in your codebase, it helps me bring home a point.

Using rest parameters makes explicit the fact that the function is accepting parameters, and it works with the arrow function.

We can also write in the standard syntax if you want to make it more readable:
```js
function countArgs(...args){
	return args.length
}
```
The cool thing about using the rest parameters is that **you can leverage all the array methods** that you need to manipulate the data passed to the function.

So which will be your favourite method?

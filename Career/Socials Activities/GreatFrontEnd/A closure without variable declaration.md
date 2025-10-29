We're used to work with JavaScript closure functions with the variable declared inside the wrapper function. Let's say something like this:
```js
function makeCounter(initialValue = 0) {
  const num = initialValue;

  return () => num++
}
```
In this function we accept an `initialValue` and we use it inside the closure we return inside a variable called `num`.

Did you know that **you do not have to initialize `num`**?

Well I didn't, I always thought of a closure as a function able to reach to the values stored in the variables that were defined in the parent, or anchestor. The thing is that my mental model always expected to see a variable inside of the function that was wrapping the closure.

😮 That's not the case! The foollowing is working code:
```js
function makeCounter(initialValue = 0) {
  return () => initialValue++
}
```

The JavaScript engine, when it's faced with a closure that **referces a value**, it will keep in memory the variable until the closure function has finished working with it.

In our example above, the value of `initialValue` is stored and updated until we finish working with the closure returned.

I find this really interesting, especially because the value is stored in the **execution context** of the function itself. And this execution context does not only creates an environment for our variables, it does much more.

Every time we call a function like `makeCounter`, here's what the execution context will take care of:
- **variable environment:** we just talked about it. It's a space where local variables are stored
- **lexical environment:** it links to the parent environment, building the scope chain
- **binded `this`** and other internal metadata.
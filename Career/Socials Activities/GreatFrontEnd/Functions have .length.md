In JavaScript all functions have a `length` propriety that allow us to know the number of parameters expected by a function.
```js
function noParam() {}
function oneParam(one) {}
function twoParams(one, two) {}

noParam.length; // 0 
oneParam.length; // 1
twoParams.length; // 2
```
But remember, the `length` property does not count for rest parameter or the parameters that have default values.
```js
function restParams(...rest) {}
function defaultParams(one, two = 2, three = 3) {}

restParams.length; // 0
defaultParams.length; // 1
```

### 🤔 Why?
The reason is simple, in JavaScript Functions are object with many instance properties and methods. Between them, there's the `length` property that returns the number of parameter expected by the function.

Check the MDN Function page for more: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function

This is of course something that you will not met daily, but knowing the number of parameters accepted by a function could be useful in many cases:
- **inspect a function:** if you're working with third-party or dynamically generated function;
- **validate function signature:** check that a function will be defined with the specific number of parameters;
- **curry function:** so you can call the function multiple times until all arguments are provided;
- **middleware or wrappers:** a middleware could wrap other functions to adapt its behavior based on the number of arguments;



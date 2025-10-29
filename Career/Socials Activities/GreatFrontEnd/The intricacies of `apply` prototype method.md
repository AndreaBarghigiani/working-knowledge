```ts
interface Function {
  myApply(this: any, thisArg: any, argArray?: any[]): any;
}

Function.prototype.myApply = function (thisArg, args) {
  args = args?.length > 0 ? args : []
  return this.call(thisArg, ...args)
};
```
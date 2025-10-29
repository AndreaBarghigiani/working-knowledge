Dynamic animation values that are the core of all animations in Framer Motion.

They look like simple values but they're so much more, have a look at the following image:

![[CleanShot 2024-06-26 at 05.51.41.jpg]]

Everywhere you use values inside a Framer Motion component, you are already using a Motion Value, for example:

```jsx
<motion.div
	animate={{ scale: 2 }}
/>
``` 
It let's you set, and use, this Motion Value.

But we can create our own Motion Values thanks to the `useMotionValue` hook, but if you use them you need to use the new values with the `style` attribute inside of the attributes internals of Framer Motion.

```jsx
import {motion, useMotionValue} from 'framer-motion'

const Component = () => {
	const scale = useMotionValue(2); // <- This is not a simple number

	return (
		<motion.div
			// animate={{ scale }} <- WRONG
			style={{ scale }}
		/>
	)
}
```
In this example, you're allowed to use the `scale` Motion Value inside the `style` attribute because when you use a `motion.*` component this attribute is not the regular one, but is able to accept both regular CSS properties as well as Motion Values.

In case you need to get the value of a Motion Value in different part of the application you have to use the `get()` method, in a similar way if you need to change the value the method to use is `set()`.

> **Note:** Changing the value of a Motion Value **does not re-render** your component.

# Bouncing with `useSpring`
`useSpring` is an alternative hook that lets you create Motion Values, the main difference is that every time `set()` is called to change the value it applies a *bouncing* animation.
Like the regular `spring` animation.

On top of that, `useSpring` accepts an `option` object with all the standards options that spring is able to accept.

> **Go deeper:** read more about the `spring` configuration in the [Framer Motion documentation](https://www.framer.com/motion/transition/#spring)

If you want to go crazy, you can even pass a previous defined Motion Value to this hook:

```js
const someMotionVal = useMotionValue(0);
const scale = useSpring(someMotionVal);
```

# Transform Motion Values with `useTransform`
This hook takes three values:
- a Motion Value
- an array of numbers that you want to *listen to*, or that we want to change based on these values
- an array of what we want to transform from based on the previous values

```jsx
import { useTransform, useMotionValue } from "framer-motion";

// We don't worry yet about how to get the scroll position
const scrollY = useMotionValue(20);
const interestedScrollY = [0, 200];
const opacityRange = [0, 1];

const opacity = useTransform(scrollY, interestedScrollY, opacityRange);
```

> **Note:** both arrays we pass in the `useTransform` hook mush have the same number of items in it.

# Working with CSS Custom Properties
You can simply attach the value of `useMotionValue` in a CSS variable like so:
```jsx
mport { motion, useMotionValue, useTransform } from "framer-motion";

const App = () => {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <motion.ol
        initial={{ "--x": "0px" }}
        animate={{ "--x": "100px" }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="flex flex-col gap-3 text-center">
        <li
          className="bg-white p-5 rounded-2xl translate-x-[--x]">
          CSS
        </li>
        <li
          className="bg-white p-5 rounded-2xl translate-x-[--x]">
          is
        </li>
        <li
          className="bg-white p-5 rounded-2xl translate-x-[--x]">
          the BEST
        </li>
      </motion.ol>
    </div>
  );
}
```

There's a little issue with TypeScript because React does not allow the use of unknown CSS properties on the style tag. To solve this all you have to do is add the following code inside a `react.d.ts` file in your project:
```js
declare module 'react' {
  interface CSSProperties {
      [key: `--${string}`]: string | number
  }
}
```
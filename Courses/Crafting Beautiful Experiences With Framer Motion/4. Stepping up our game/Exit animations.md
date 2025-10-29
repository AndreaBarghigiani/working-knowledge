These kinds of animation will apply when we want to animate an element that is removed from the DOM, something that was really difficult prior to Framer Motion.

This kind of animation works with a specific approach that requires a prop to our Motion component and the use of the `AnimatePresence` component that wraps the element that will be removed. It keeps it in view while the `exit` animation is applied.

```jsx
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const App = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="grid min-h-[400px] items-start rounded-3xl p-5 shadow-2xl">
      <button
        className="mx-auto rounded-full bg-black px-5 py-3 text-white"
        onClick={() => setIsVisible((prev) => !prev)}
      >
        Toggle visibility
      </button>
      <AnimatePresence>
        {isVisible && (
          <motion.div            
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mx-auto w-full max-w-[300px] rounded-2xl bg-white p-4 text-black"
          >
            <div className="mb-3 aspect-video w-full rounded-xl bg-gray-300" />
            Random card
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
```

This code will show an animated box when the *Toggle visibility* button is pressed for the first time, turning the `isVisible` state to `false`.

If you know a bit of React, you know that when `isVisible` is `false,` the entire element gets removed from the DOM, and here is where `AnimatePresence` kicks in. Framer Motion understands that we want to animate the element with the `exit` prop animation defined, so it leverages `AnimatePresence` to hold the element while the animation is running.

There is one little issue with it, though. If we press *Toggle visibility* once more, the element will appear on the page.

That's because we haven't told Framer Motion how we want to animate the element in case of a display. 

All we have to do is leverage the `initial` and `animate` properties as usual, and every time our component enters the DOM, it will be animated as declared.

```jsx
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const App = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="grid min-h-[400px] items-start rounded-3xl p-5 shadow-2xl">
      <button
        className="mx-auto rounded-full bg-black px-5 py-3 text-white"
        onClick={() => setIsVisible((prev) => !prev)}
      >
        Toggle visibility
      </button>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mx-auto w-full max-w-[300px] rounded-2xl bg-white p-4 text-black"
          >
            <div className="mb-3 aspect-video w-full rounded-xl bg-gray-300" />
            Random card
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
```

Doing so, though, will force the element to be animated at every entrance, even on page load.

If we don't want the box to be animated on the first load, all we have to do is to add the `initial={false}` prop to our `AnimatePresence` component:

```jsx
<AnimatePresence initial={false}>
```
Setting up variations helps us reduce code duplication and orchestrating them with a parent-children relationship.

An animation variant is nothing more than an object where you define the *name* of your animation as the key of the object, and the value of it will be all the style properties you want to define for your animation.

```jsx
const variants = {
	open: {
		opacity: 1,
		y: 0
	},
	closed: {
		opacity: 0,
		y: 20
	}
}
```
Once you have your variants object, you can use the defined properties in any Motion component as long as you pass it with the `variants` prop of the object. For example, you could animate a `div` that gets added/removed from the page like so:
```jsx
{isOpen && (
    <motion.div 
        variants={variants}
        initial="closed"
        animate="open"
        exit="closed"
    >
        <!-- Content -->
    </motion.div>
)}
```
But this is **even more powerful than it seems**, and that's because we're setting the `initial`, `animate`, and `exit` animations with a variant key that'll also be applied to the component's children.

Let's say, for example, that we want to also animate the paragraph inside the `div`, since `initial`, `animate` and `exit` are already defined in the component as the keys of a variant all we have to do is customize the variant object that we pass to the component and it'll automatically apply the animations at the proper time.

```jsx
<motion.p 
    variants={{
        open: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5
            }
        },
        closed: {
            opacity: 0,
            x: "-100%",
            transition: {
                duration: 0.5
            }
        }
    }}
>
    This is just an example text
</motion.p>
```
As you can see from this example, not only you inherit the `open` and `closed` keys from the parent, but you can even customize them to make the animation look as you desire. 
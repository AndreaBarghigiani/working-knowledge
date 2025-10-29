We have seen how Motion Variants can be useful. You set some keys and starting points and can hook into it in any child of component three.

Let's have a look at this:
```jsx
const parentVariants = {
	open: {
		opacity: 1,
		y: 0
	},
	closed: {
		opacity: 0,
		y: 20
	}
}

const childVariants = {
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
}

<motion.div 
	variants={parentVariants}
	initial="closed"
	animate="open"
	exit="closed"
>
    <motion.p 
	    variants={childVariants}
	>
	    This is just an example text
	</motion.p>
</motion.div>
```
In this code example, we have the parent `motion.div` that uses the variants we define in the `parentVariants` variable, we could've chosen a better name, but let's be it 😅

The important part of the variant we define for the parent is that it has two keys, `open` and `closed`, that are connected to the `animate` (for the `open` variant) and to the `initial` and `exit` component props (for the `closed` one).

This means that **every child** will have the same variant keys applied to the corresponding props.

This is incredibly powerful because now our `motion.p` can use the same keys for `initial`, `animate` and `exit` props and all we have to do is **customize the animation** we want for each part. As you can see from the snippet, we define a new `childVariants` variable where the keys `open` and `closed` have different values from the `parentVariants` **but they'll be applied anyway** for the props that are defined inside the parent.

Trying to clarify, when the child is in the `initial` state, we will apply the properties defined inside the `closed` key in `childVariants`.

When the child is in the `animate` state, we will apply the properties defined inside the `open` key in `childVariants`.

When the child is in the `exit` state, we will apply the properties defined inside the `closed` key in `childVariants`.

## Let's see work on something bigger
Now that it is clear how powerful the variants approach is, let's work on a bigger codebase.

We now want to work on a *testimonial slider*.

This slider will have an *autoplay behavior*, but it will stop the animation when you hover over the card. On top of that, we will apply other changes to the slider:
- we will keep a bigger picture for the person who has stated the text in the card
- we will apply a `grayscale` filter to all the other pictures
- we will show a prev/next chevron icon to allow the user to navigate between testimonials

This doesn't look too hard, but it can be quite cumbersome without the use of variants.

Let's have a look at this slider. Just a little warning, the code below is purposely kept at the JSX syntax and we will ignore all the React code as `useState` and other custom hooks that we use to handle the steps of the animation you can have a look at the [entire starting code in this repository](https://github.com/AndreaBarghigiani/framer-motion-variants-refactor).

All the refactor that we will made will be saved in the `refactor` branch.

```jsx
<motion.div
  onPointerEnter={() => setIsPaused(true)}
  onPointerLeave={() => setIsPaused(false)}
  className="bg-white relative rounded-2xl py-5 px-12 w-[400px] max-w-full"
>
  <div className="flex justify-center">
    {quotes.map((quote, index) => (
      <motion.img
        key={index}
        animate={{
          filter:
            isPaused && index !== activeQuoteIndex
              ? "grayscale(1)"
              : "grayscale(0)",
          scale: activeQuoteIndex === index ? 1.2 : isPaused ? 0.9 : 1,
          zIndex: activeQuoteIndex === index ? 10 : 0,
        }}
        className="rounded-full -mx-2 relative border border-black w-12 h-12"
        src={quote.image}
      />
    ))}
  </div>
  <div className="grid mt-3 text-center">
    {quotes.map((quote, index) => (
      <motion.blockquote
        key={index}
        initial={{ y: 20, opacity: 0 }}
        animate={{
          y: activeQuoteIndex === index ? 0 : 20,
          opacity: activeQuoteIndex === index ? 1 : 0,
        }}
        className="[grid-area:1/1] relative"
      >
        <p>{quote.text}</p>
        <p className="font-bold mt-3 text-sm">
          {quote.name} - {quote.roleCompany}
        </p>
      </motion.blockquote>
    ))}
  </div>
  <motion.button
    onClick={previous}
    animate={{ x: isPaused ? 0 : -20, opacity: isPaused ? 1 : 0 }}
    className="absolute top-1/2 left-0 block px-3"
  >
    <ChevronLeft /> <span className="sr-only">Previous</span>
  </motion.button>
  <motion.button
    onClick={next}
    animate={{ x: isPaused ? 0 : 20, opacity: isPaused ? 1 : 0 }}
    className="absolute top-1/2 right-0 block px-3"
  >
    <ChevronRight /> <span className="sr-only">Next</span>
  </motion.button>
</motion.div>
```
It's quite a lot of code, isn't it? All these ternaries make the code harder to understand.

But you don't have to be scared of it, there'll be three main places where we will mainly work:
- `motion.img` because we want to control the active image and its state when we hover over the card
- `motion.blockquote` because it needs to be animated on `exit` and when we will show it
- `motion.buttons` because the buttons need to disappear while the animation is running, and show when the user could use 'em 
> **Advice:** before moving on, you could comment on all the properties related to the animations. That way, you can immediately see if your code is applied and will not get confused with overlapping animations.
## Refactor one step at a time
Knowing React, it is pretty clear that keeping the `activeQuoteIndex` inside an `useState` hook will allow us to know which quote rendered from the `map` is currently the active one.

While this is useful, it also fills our code with ternary, which makes it harder to understand. 

In addition, we're looping our `quotes`, and it is not that easy to create an `isCurrentQuote` variable, isn't it?

A better approach will be to leverage the `index` **right inside the variant key** to decide which quote we want to show. 

### Let's start with the image
```jsx
<motion.div
  animate={`quote_${activeQuoteIndex}`}
  onPointerEnter={() => setIsPaused(true)}
  onPointerLeave={() => setIsPaused(false)}
  className="relative w-[400px] max-w-full rounded-2xl bg-white px-12 py-5"
>
  <div className="flex justify-center">
    {quotes.map((quote, index) => (
      <motion.img
        key={index}
        variants={{
          [`quote_${index}`]: { scale: 1.2, zIndex: 10 },
        }}
    >
    // Resto of code...
```
Wait a second... **What's happening here?**

Let's check at `motion.img` first. Inside the loop, we're creating a Motion Variant object for each item with a specific key.
```jsx
// Inside item index === 0
{ quote_0: { scale: 1.2, zIndex: 10 } }

// Inside item index === 1
{ quote_1: { scale: 1.2, zIndex: 10 } }

// Inside item index === 2
{ quote_2: { scale: 1.2, zIndex: 10 } }

// Inside item index === 3
{ quote_3: { scale: 1.2, zIndex: 10 } }
```
With these variants in place, we can now tell Framer Motion **which one** we want to apply by passing its name to the `animate` prop **of the parent**.

And here, we leverage the power of `useState` with the `activeQuoteIndex` value to generate the proper name we want to use to scale up the image.
```jsx
<motion.div
	animate={`quote_${activeQuoteIndex}}
```
Now, by changing the `activeQuoteIndex`, which is done thanks to the `useInterval` hook, the `animate` value changes automatically and it will call the proper variant we set to the image.

### Time for handling the blockquote
As it stands now, all the blockquotes are visible, and it is kind of messy, don't you think?
![[CleanShot 2024-06-29 at 08.49.32.jpg]]

By now you should know that the `motion.div` element will have the `animate` prop set to the current index via the string interpolation. Well, it's time to leverage it to handle the `blockquote` as well.

First and foremost, we need a way to set **all the blockquotes** to a hidden state, for this we can create a new variant that we will use when the parent component is is the `initial` phase.

Without go crazy with smart names, let's call it just `inactive`:
```jsx
<motion.div
	initial='inactive'
	animate={`quote_${acriveQuoteIndex}}
```
Now that we have the proper variant for the initial state, let's add it to our `blockquote` element:
```jsx
<motion.blockquote
  key={index}
  variants={{
    inactive: { y: 20, opacity: 0 },
  }}
```
With this simple change all our `motion.blockquote` elements are now hidden, but **there is no way** to display them. Well, yet...

All we have to do now is to behave as for our image, we can track **the same key** that we use to handle the scale of the current image for displaying the blockquote relative to the current active slide.
```jsx
<motion.blockquote
  key={index}
  variants={{
    inactive: { y: 20, opacity: 0 },
    [`quote_${index}`]: { y: 0, opacity: 1 },
  }}
```
As you can see, we use the same approach that we already used to show the blockquote.

Let's compare this approach with the previous one that was leveraging ternaries:
```jsx
<motion.blockquote
  key={index}
  initial={{ y: 20, opacity: 0 }}
  animate={{
    y: activeQuoteIndex === index ? 0 : 20,
    opacity: activeQuoteIndex === index ? 1 : 0,
  }}
```
Which one do you find easier to understand?

I bet is the one that leverages Motion Variants, right? On top of that, the use of variants **reduces repetition** since the values for the `initial` are used only once (and not also when `activeQuoteIndex !== index`)

### Show/Hide navigation buttons
One piece of interactivity we missed from the original animation is that our navigation was hidden while the animation was running. We showed it only when the user had the mouse cursor over it.

Framer Motion offers an easy way to determine if a cursor is hovering over a specific element; all we have to do is use the `whileHover` prop.

But where should we put it?

Since we're working with variants that are applied to the parent **and** we will have two animations applied to the slider while the cursor is over it, I think there's no better way to put it inside our parent:
```jsx
<motion.div
  initial="inactive"
  animate={`quote_${activeQuoteIndex}`}
  whileHover="paused"
```
Now we know that when the user puts his cursor over the `motion.div` parent, Framer Motion will reach for the animations defined in the `paused` variant inside **every child**.

This section is focused on our navigation buttons, one on the left and one on the right of the blockquote, and we want to animate their entrance modifying it's opacity and position.

Thanks to the `paused` variant the thing is really simple:
```jsx
<motion.button
  variants={{
    paused: { x: 0, opacity: 1 },
  }}
>
  <!-- Prev -->
</motion.button>
<motion.button
  variants={{
    paused: { x: 0, opacity: 1 },
  }}
>
  <!-- Next -->
</motion.button>
```
But if you save and check the changes seems that **nothing is happening**.

That's because `{x: 0, opacity:1 }` is the default state of our buttons, we need a way to hide them if user is not interacting with the slider.

Do you have an idea on where to put these rules?

We could add to the `motion.button` new rules at his `initial` prop, but since we are using variants here and its parent has a specific key for the `initial` prop, let's leverage it:
```jsx
<motion.button
  variants={{
    inactive: { x: -20, opacity: 0 }
    paused: { x: 0, opacity: 1 },
  }}
>
  <!-- Prev -->
</motion.button>
<motion.button
  variants={{
    inactive: { x: 20, opacity: 0 }
    paused: { x: 0, opacity: 1 },
  }}
>
  <!-- Next -->
</motion.button>
```
As you can expect, the only difference between Prev and Next is the initial `x` position. 

### Back to the images as a final touch
We've almost finished our refactor, but if you look closely at the original animation, you'll notice that while the user hovers the slider, not only do the navigation arrows appear, but all the images that are not active get grayed out.

Lucky us we already have the `paused` variant that we can leverage for this case!
```jsx
<motion.img
  key={index}
  variants={{
    [`quote_${index}`]: {
      scale: 1.2,
      zIndex: 10,
    },
    paused: {
      filter: 'grayscale(1)',
    },
  }}
```
While we accomplish our goal, even the active quote image gets grayed out 😞

We need to find a way to tell Framer Motion that while we apply the `paused` rule, we also want to keep the color only for the highlighted slide.

The first step is to transform the values of `whileHover` from a simple string to an array of strings.
```jsx
whileHover={["paused", `quote_${activeQuoteIndex}_highlighted`]}
```
From now on, every time the user has the cursor over the `motion.div`, Framer Motion will check the `paused` and `quote_[currentIndex]_highlighted` variants.

All that's left to do is create the second variant inside our images, and our animation will be completed.
```jsx
<motion.img
  key={index}
  variants={{
    [`quote_${index}`]: {
      scale: 1.2,
      zIndex: 10,
    },
    paused: {
      filter: 'grayscale(1)',
    },
    [`quote_${index}_highlighted`]: {
      filter: 'grayscale(0)',
    },
  }}
```
# Conclusion
What a journey! 

I hope these notes will help you craft better, easier-to-understand Framer Motion animations. Remember to check all the refactored code in the [repo](https://github.com/AndreaBarghigiani/framer-motion-variants-refactor/tree/refactor) 
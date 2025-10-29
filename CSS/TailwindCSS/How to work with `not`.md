At first sight might seem that TailwindCSS does not allow to use the `:not` CSS selector, but if you look closely you'll discover an **entire section** on how to [use arbitrary values](https://tailwindcss.com/docs/hover-focus-and-other-states#using-arbitrary-variants) and this knowledge can be used to leverage also the `:not`.

```html
<div class="[&:not(<selector>)]:<style>">
```
Something to note:
- `&` is mandatory, it represents the current selector that we want to modify
- `:` is what allows us to connect the current variant with the style we want to apply
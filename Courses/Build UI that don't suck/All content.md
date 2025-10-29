# Clickable Card
[YouTube Video](https://www.youtube.com/watch?v=-h9rH539x1k)

# Center icon with text `line-height`
[YouTube Video](https://www.youtube.com/watch?v=5QTHG99OYS4)

# Improve buttons for mobile devices
[YouTube Video](https://www.youtube.com/watch?v=soFSSkf4oVY)

# Responsive Table
[YouTube Video](https://www.youtube.com/watch?v=v9nHYcKeBw0)

## Findings 
If we wrap the `table` element within a `div` and we set `overflow-x-auto` to the table, we will be able to scroll horizontally **only for** the table and not the entire page.

```html
<div class="overflow-x-auto">
  <table></table>
</div>
```

But we have the padding of the page that makes the text appear and disappear from nowhere.

One first approach is to add negative margin to the main `div` that contains the `table`, remember that the size of the margin has to be the same as the padding of the main container.
```html
<main class="p-4">
  <div class="-mx-4 overflow-x-auto">
    <table></table>
  </div>
</main>
```

Doing so, though, we lose the padding and the content gets unaligned.

We can solve this by adding an additional wrapper `div` and add the padding back to it.
```html
<main class="p-4">
  <div class="-mx-4 overflow-x-auto">
    <div class="px-4">
      <table></table>
    </div>
  </div>
</main>
```
We solved the issue on the left side, but when we scroll all to the right we will have no space at all.

This is an issue with how `block` container are rendered by browsers.

A first solution could be to set the element `inline-block`, and solve an annoying `height` issue with `align-middle`.
```html
<main class="p-4">
  <div class="-mx-4 overflow-x-auto">
    <div class="inline-block px-4 align-middle">
      <table></table>
    </div>
  </div>
</main>
```
But's there's a cleaner way.

We can make `flex` the main `div` container of our table and let the table `grow` for bigger screen like so.
```html
<main class="p-4">
  <div class="-mx-4 flex overflow-x-auto">
    <div class="grow px-4">
      <table></table>
    </div>
  </div>
</main>
```
A last piece of cleaning would be to convert the `px-4` that handles the size that we have to account for into a CSS custom property so the size we will define in the main container will be read by its children.
```html
<main class="px-(--page-padding) [--page-padding:--spacing(4)]">
  <div class="-mx-(--page-padding) flex overflow-x-auto">
    <div class="grow px-(--page-padding)">
      <table></table>
    </div>
  </div>
</main>
```
# Solve alignment with subgrids
[YouTube Video](https://www.youtube.com/watch?v=7d0qmca5kzc)
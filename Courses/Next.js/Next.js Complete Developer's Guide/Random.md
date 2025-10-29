# 6. Understanding Next's Caching System
When we run the application in production, we soon discover that the changes we make in our app (like adding a new record in the db), if they're only added via server components, **disappear** from our application until next `build`.

If Next.js, during `build`, decides that the route is static it **will build an HTML file** and will serve it from the server. So if you add content, and you don't see on refresh, that does not mean that you lost your data. Only means that Next.js is serving a static HTML page.

## Static vs Dynamic
![[CleanShot 2023-11-18 at 07.03.39.jpg]]
All pages are static by default, and Next.js will decide based on a number of factors if it needs to convert it into a dynamic one.
![[CleanShot 2023-11-18 at 07.05.36.jpg]]

## Update the cache

^47055a

While using a static HTML page makes sense and will help the performance of our application, we need a way to tell Next.js to update that cache based on some events that happen in our application.

- **time-based**: we tell the interval when rebuild the path is required
- **on-demand**: we specify when to purge the cache
- **disable cache**: we can also tell to disable the cache alltoghether

### Time-Based
Simply export a `revalidate` variable from the page and set the value in seconds.
```js
export const revalidate = 3;
```

### On-Demand
Leverage the `revalidatePath` function from `next/cache` to tell which specific path needs to be revalidated (re-built) after a specific event has occurred (like sending data to database).
```js
import { revalidatePath } from 'next/cache';

// Other code
revalidatePath('/myPath')
```

### Disable Cache
Obtained by exporting specific variables. You don't need both, just one of them will do the trick;
```js
// Option #1
export const revalidate = 0;

// Option #2
export const dynamic = "force-dynamic"
```

## Cache Dynamic Pages
By default, Next.js considers all the pages that use a parameter to be dynamic. But by doing so, we miss many of the optimizations we get from the cache, and there is a way to tell Next.js to build these pages as static anyway. 

We can export from the `pages.tsx` file the function `generateStaticParams` to make build all the pages upfront. Obviously, we need to provide the parameters that Next.js will need to use to generate those pages.

For example, in the case of a page archive that displays data from a database and the parameter is the `id` of the field we need to get all of them first and then **convert in a String**.

Remember that these pages are now **static** and people will keep seeing the built version. If your app will change those data you will need to sign it to Next.js with one of the previous methods we used for [[#^47055a|Update the cache]]
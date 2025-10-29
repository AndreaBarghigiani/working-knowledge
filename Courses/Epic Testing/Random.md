# Make Vitest globally available
If you don't want to find yourself importing all the Vitest utility that it brings for every test you're gonna write, like `import { test, expect } from vitest`, all you have to do is to configure your environment.

You can [check the documentation](https://vitest.dev/config/#globals) for the updated informations but generally speaking you should be able to do so by editing only two files in your environment.

### `vitest.config.ts`
```ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
  },
})
```
`globals: true` will do the trick
### `tsconfig.json`
```json
{
  "compilerOptions": {
	// Other configurations
    "types": ["vitest/globals"]
  },
}
```
By adding the string `vitest/globals` into the `types` of our TS, you'll get rid of all the red lines in your code because now your engine knows where to find the Vitest methods.  ,
## 1. Setup Monorepo Structure

Assuming you already have a pnpm monorepo, organize it like this:

```
/monorepo
  /packages
    /backend-strapi
    /frontend-nextjs
    /types-strapi
```

-  `backend-strapi`: Your Strapi backend.
-  `frontend-nextjs`: Your Next.js frontend.
-  `types-strapi`: A new package to hold shared TypeScript types.

---

## 2. Create the Shared Types Package

Inside `/packages/types-strapi`:

-  Initialize a new package:

```bash
cd packages/types-strapi
pnpm init -y
```

-  Add a `tsconfig.json`:

```json
{
  "compilerOptions": {
    "declaration": true,
    "emitDeclarationOnly": true,
    "outDir": "dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "moduleResolution": "node",
    "target": "ESNext",
    "module": "ESNext"
  },
  "include": ["src"]
}
```

-  Create a folder `src` where the generated types will live:

```
/packages/types-strapi
  /src
    index.ts
```

---

## 3. Generate Strapi Types

### Option A: Using `strapi-to-typescript`

1. Install globally or as a dev dependency in your backend package:

```bash
pnpm add -D strapi-to-typescript
```

2. Run the generator:

```bash
npx strapi-to-typescript -o ../types-strapi/src/strapi-types.ts
```

-  This will generate TypeScript interfaces for your Strapi content types.

3. In `packages/types-strapi/src/index.ts`, export the generated types:

```ts
export * from './strapi-types';
```

---

### Option B: Generate types from GraphQL schema (if you use GraphQL)

1. Install `@graphql-codegen/cli` in your monorepo root or backend:

```bash
pnpm add -D @graphql-codegen/cli
```

2. Create a `codegen.yml` config to generate types from your Strapi GraphQL endpoint.

3. Output generated types into `/packages/types-strapi/src/graphql-types.ts`.

4. Export them in `index.ts` similarly.

---

## 4. Configure `package.json` in `types-strapi`

Make sure your `package.json` includes:

```json
{
  "name": "@myorg/strapi-types",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "tsc"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
```

-  Run `pnpm build` inside `/packages/types-strapi` to compile `.ts` to `.d.ts` in `dist`.

---

## 5. Add Dependency in Next.js Package

In your `/packages/frontend-nextjs/package.json` add:

```json
{
  "dependencies": {
    "@myorg/strapi-types": "*"
  }
}
```

Run `pnpm install` at the monorepo root to link your packages.

---

## 6. Use Shared Types in Next.js

In your Next.js app, import and use the types:

```ts
import { Article } from '@myorg/strapi-types';

interface Props {
  article: Article;
}

export default function ArticleCard({ article }: Props) {
  return <div>{article.title}</div>;
}
```

---

## 7. Automate Type Regeneration (Optional but Recommended)

-  Add a script in your backend Strapi package `package.json`:

```json
"scripts": {
  "generate-types": "strapi-to-typescript -o ../types-strapi/src/strapi-types.ts"
}
```

-  Add a script in `types-strapi` to build types:

```json
"scripts": {
  "build": "tsc"
}
```

-  Then create a root script or use a tool like `turbo` or `nx` to run:

```bash
pnpm --filter backend-strapi run generate-types
pnpm --filter types-strapi run build
```

This keeps your shared types up-to-date when backend schemas change.

---

## 8. Optional: Enable TypeScript Project References (for faster builds)

-  In `types-strapi/tsconfig.json`, add:

```json
{
  "compilerOptions": {
    "composite": true,
    ...
  }
}
```

-  In `frontend-nextjs/tsconfig.json`, add:

```json
{
  "references": [
    { "path": "../types-strapi" }
  ]
}
```

This improves incremental builds and editor support.

---

# Summary Table

| Step | Description |
|:---|:---|
| 1 | Organize monorepo with backend, frontend, and types packages |
| 2 | Create `types-strapi` package with `tsconfig.json` |
| 3 | Generate Strapi types using `strapi-to-typescript` or GraphQL codegen |
| 4 | Configure `package.json` for `types-strapi` and build types |
| 5 | Add `@myorg/strapi-types` dependency to Next.js frontend |
| 6 | Import and use shared types in Next.js components |
| 7 | Automate regeneration of types on backend schema changes |
| 8 | (Optional) Use TypeScript project references for faster builds |

---

If you want, I can provide example scripts or configuration files specifically tailored to your current setup. Would you like me to?
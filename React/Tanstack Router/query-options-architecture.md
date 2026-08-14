# TanStack Query Options Architecture Guide

## Overview

This guide outlines a scalable architecture for organizing TanStack Query options in large applications, from simple setups to enterprise-scale implementations.

## Current Implementation (Small Scale)

### File Structure
```
src/lib/query-options.ts
```

### Pattern
```typescript
export const profile = {
  byUserId: (userId: string) => queryOptions({
    queryKey: ["profile", userId],
    queryFn: () => getProfileByUserId(userId),
    staleTime: 1000 * 60 * 5,
  }),
  byId: (id: string) => queryOptions({
    queryKey: ["profile", id],
    queryFn: () => getProfileById(id),
    staleTime: 1000 * 60 * 5,
  }),
};
```

**Benefits:**
- ✅ Clean, intuitive API
- ✅ Type-safe
- ✅ Easy to use
- ✅ Minimal bundle impact (11 options = ~2KB)

## When to Scale Up

| Scale | Query Options | Action |
|-------|---------------|--------|
| 🟢 Small | 1-25 | Current approach is perfect |
| 🟡 Medium | 25-50 | Monitor bundle size, consider organizing |
| 🔴 Large | 50+ | Implement scalable architecture |

## Large-Scale Architecture

### File Organization
```
src/lib/query-options/
├── index.ts                 // Main exports
├── factories/
│   ├── create-query-options.ts
│   └── create-user-scoped.ts
├── entities/
│   ├── profile.ts
│   ├── projects.ts
│   ├── memories.ts
│   ├── tags.ts
│   └── users.ts          // Future entities
└── shared/
    ├── base-configs.ts
    └── query-keys.ts
```

### 1. Factory Pattern

#### Basic Factory
```typescript
// src/lib/query-options/factories/create-query-options.ts
export const createQueryOptions = <T>(
  queryKey: readonly unknown[],
  queryFn: () => Promise<T>,
  staleTime = 1000 * 60 * 5
) => queryOptions({ queryKey, queryFn, staleTime });
```

#### User-Scoped Factory
```typescript
// src/lib/query-options/factories/create-user-scoped.ts
export const createUserScopedQueries = <T>(
  entityName: string,
  queries: {
    byUserId: (userId: string) => Promise<T[]>;
    byId: (id: string) => Promise<T | null>;
    // Add more patterns as needed
  }
) => ({
  byUserId: (userId: string) => 
    createQueryOptions([entityName, userId], () => queries.byUserId(userId)),
  byId: (id: string) => 
    createQueryOptions([entityName, id], () => queries.byId(id)),
});
```

### 2. Shared Configurations

```typescript
// src/lib/query-options/shared/base-configs.ts
export const STALE_TIMES = {
  SHORT: 1000 * 60 * 1,     // 1 minute
  MEDIUM: 1000 * 60 * 5,    // 5 minutes
  LONG: 1000 * 60 * 10,     // 10 minutes
  VERY_LONG: 1000 * 60 * 30, // 30 minutes
} as const;

export const QUERY_KEYS = {
  PROFILE: 'profile',
  PROJECTS: 'projects',
  MEMORIES: 'memories',
  TAGS: 'tags',
} as const;
```

### 3. Entity-Specific Files

```typescript
// src/lib/query-options/entities/profile.ts
import { createUserScopedQueries } from '../factories/create-user-scoped';
import { STALE_TIMES, QUERY_KEYS } from '../shared/base-configs';
import { getProfileByUserId, getProfileById } from '@repo/data-ops/queries/profiles';

export const profile = createUserScopedQueries(QUERY_KEYS.PROFILE, {
  byUserId: getProfileByUserId,
  byId: getProfileById,
});

// Custom queries that don't fit the pattern
export const profileWithDetails = (userId: string) => 
  createQueryOptions(
    ['profile-with-details', userId],
    async () => {
      const profile = await getProfileByUserId(userId);
      // Add custom logic here
      return profile;
    },
    STALE_TIMES.LONG
  );
```

### 4. Main Index File

```typescript
// src/lib/query-options/index.ts
// Standard imports - always loaded
export { profile } from './entities/profile';
export { projects } from './entities/projects';
export { memories } from './entities/memories';
export { tags } from './entities/tags';

// Lazy loading for large entities
export const users = () => import('./entities/users').then(m => m.users);
export const posts = () => import('./entities/posts').then(m => m.posts);
```

### 5. Usage Patterns

#### Standard Usage
```typescript
import { profile, projects, memories } from '@/lib/query-options';

// Same API as before
const { data: profileData } = useSuspenseQuery(profile.byUserId(userId));
const { data: projectsData } = useSuspenseQuery(projects.byUserId(userId));
```

#### Lazy Loading (for large entities)
```typescript
// Component level
const [users, setUsers] = useState(null);

useEffect(() => {
  import('@/lib/query-options').then(({ users }) => {
    setUsers(users());
  });
}, []);

// Usage once loaded
const { data: userData } = useSuspenseQuery(users?.byUserId(userId));
```

#### Dynamic Imports
```typescript
// src/lib/query-options/dynamic/index.ts
export const loadQueryOptions = async (entity: string) => {
  switch (entity) {
    case 'users':
      return (await import('./entities/users')).users;
    case 'posts':
      return (await import('./entities/posts')).posts;
    default:
      throw new Error(`Unknown entity: ${entity}`);
  }
};

// Usage
const users = await loadQueryOptions('users');
```

## Migration Strategy

### Phase 1: Foundation (Week 1)
1. Create factories directory and base factories
2. Set up shared configurations
3. Test with one entity

### Phase 2: Migration (Week 2-3)
1. Migrate existing entities one by one
2. Update imports throughout codebase
3. Add tests for new structure

### Phase 3: Optimization (Week 4)
1. Implement lazy loading for large entities
2. Add dynamic imports for rarely used entities
3. Monitor bundle size

### Phase 4: Monitoring (Ongoing)
1. Set up bundle size monitoring
2. Track performance metrics
3. Optimize based on usage patterns

## Advanced Patterns

### 1. Composite Queries
```typescript
export const profileWithProjects = (userId: string) => 
  createQueryOptions(
    ['profile-with-projects', userId],
    async () => {
      const [profile, projects] = await Promise.all([
        getProfileByUserId(userId),
        getProjectsByUserId(userId),
      ]);
      return { profile, projects };
    },
    STALE_TIMES.MEDIUM
  );
```

### 2. Conditional Queries
```typescript
export const searchProjects = (userId: string, search?: string) =>
  createQueryOptions(
    ['projects-search', userId, search],
    () => search 
      ? getProjectsWithCompany(userId, search)
      : getProjectsByUserId(userId),
    STALE_TIMES.SHORT
  );
```

### 3. Infinite Queries
```typescript
export const infiniteProjects = (userId: string) =>
  infiniteQueryOptions({
    queryKey: ['projects-infinite', userId],
    queryFn: ({ pageParam = 0 }) => getProjectsByUserId(userId, pageParam),
    getNextPageParam: (lastPage, allPages) => lastPage.hasMore ? allPages.length : undefined,
    initialPageParam: 0,
  });
```

## Performance Considerations

### Bundle Size Impact
| Scale | Estimated Bundle Size | Recommendation |
|-------|---------------------|----------------|
| Small (1-25 options) | ~2-5KB | Current approach |
| Medium (25-50 options) | ~5-10KB | Consider organizing |
| Large (50-100 options) | ~10-20KB | Implement file splitting |
| Very Large (100+ options) | ~20KB+ | Full architecture + lazy loading |

### Memory Usage
- Each query option: ~200-500 bytes
- Factory pattern: ~50-100 bytes per option
- Lazy loading: Only when needed

### Compilation Time
- Small files: Faster compilation
- Large files: Slower compilation
- Split files: Parallel compilation

## Best Practices

### 1. Naming Conventions
```typescript
// Good
export const profile = {
  byUserId: (userId: string) => queryOptions({...}),
  byId: (id: string) => queryOptions({...}),
};

// Avoid
export const profileQueries = {
  getProfileByUserId: (userId: string) => queryOptions({...}),
  getProfileById: (id: string) => queryOptions({...}),
};
```

### 2. Query Key Structure
```typescript
// Good - hierarchical
['profile', userId]
['projects', userId, 'with-company', search]

// Avoid - flat
['profile-by-user-id', userId]
['projects-with-company', userId, search]
```

### 3. Error Handling
```typescript
export const profile = {
  byUserId: (userId: string) => 
    createQueryOptions(
      ['profile', userId],
      async () => {
        try {
          return await getProfileByUserId(userId);
        } catch (error) {
          // Log error
          console.error('Failed to fetch profile:', error);
          // Return null or throw based on requirements
          return null;
        }
      },
      STALE_TIMES.MEDIUM
    ),
};
```

### 4. Testing
```typescript
// src/lib/query-options/__tests__/profile.test.ts
import { profile } from '../entities/profile';

describe('profile query options', () => {
  it('should create correct query options', () => {
    const options = profile.byUserId('user-123');
    expect(options.queryKey).toEqual(['profile', 'user-123']);
    expect(options.staleTime).toBe(5 * 60 * 1000);
  });
});
```

## Tools and Utilities

### 1. Bundle Analysis
```bash
# Analyze bundle size
pnpm run build
pnpm run analyze-bundle

# Check query options usage
pnpm run lint:query-options
```

### 2. Performance Monitoring
```typescript
// src/lib/query-options/utils/performance.ts
export const trackQueryUsage = (queryKey: string[], duration: number) => {
  // Send to analytics
  analytics.track('query_performance', {
    queryKey,
    duration,
    timestamp: Date.now(),
  });
};
```

### 3. Development Tools
```typescript
// src/lib/query-options/dev/query-debugger.ts
export const debugQueryOptions = () => {
  if (process.env.NODE_ENV === 'development') {
    console.table({
      'Total Options': Object.keys(allQueryOptions).length,
      'Bundle Size': calculateBundleSize(),
      'Memory Usage': calculateMemoryUsage(),
    });
  }
};
```

## Conclusion

This architecture provides:
- ✅ **Scalability**: From 1 to 1000+ query options
- ✅ **Performance**: Lazy loading and code splitting
- ✅ **Maintainability**: Clear organization and patterns
- ✅ **Developer Experience**: Intuitive API and tooling
- ✅ **Type Safety**: Full TypeScript support

Start with the simple approach and scale up as needed. The migration path is smooth and incremental.

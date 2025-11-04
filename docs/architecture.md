# Architecture Documentation

## Module Structure

```
┌─────────────────────────────────────────────────────────┐
│                    App Layer                             │
│  (main.ts, app.vue, providers, layouts)                │
└─────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
┌───────▼──────┐   ┌────────▼────────┐   ┌──────▼──────┐
│  Shared      │   │    Domains      │   │   Store     │
│  Components  │   │  (catalog,      │   │  (Pinia)    │
│  Hooks       │   │   search,      │   │             │
│  Utils       │   │   post, etc)   │   │             │
└──────────────┘   └────────────────┘   └─────────────┘
```

## Route Map

```
/ (Home)
├── /c/:categorySlug (Category)
├── /s (Search)
│   └── Query params: q, loc, priceMin, priceMax, sort
├── /listing/:id (Detail)
│
├── /post/new (Post Ad) [Auth Required]
├── /post/:id/edit (Edit Ad) [Auth Required]
│
├── /u/:username (Profile)
├── /u/favorites (Favorites) [Auth Required]
├── /u/listings (My Listings) [Auth Required]
│
├── /chat (Chat List) [Auth Required]
├── /chat/:roomId (Chat Room) [Auth Required]
│
└── /auth/:action (Login/Register/Reset)
```

## State Diagram

```
┌─────────────┐
│   User      │
│  Action     │
└──────┬──────┘
       │
       ▼
┌─────────────┐     ┌──────────────┐
│   Pinia     │────▶│  Component   │
│   Store     │     │   State      │
└─────────────┘     └──────────────┘
       │
       ▼
┌─────────────┐     ┌──────────────┐
│ Vue Query   │────▶│  API Call    │
│   Cache     │     │              │
└─────────────┘     └──────────────┘
       │
       ▼
┌─────────────┐
│   Backend   │
│    API      │
└─────────────┘
```

## Component Hierarchy (Atomic Design)

```
Pages
  └── Templates (Layouts)
      └── Organisms
          ├── HeaderNav
          ├── CategoryBar
          ├── ProductCard
          └── FiltersPanel
              └── Molecules
                  ├── SearchBar
                  ├── Pagination
                  └── PriceRange
                      └── Atoms
                          ├── Button
                          ├── TextInput
                          ├── Badge
                          └── Icon
```

## Data Flow

### Listing Flow
```
User searches → SearchBar (debounced)
  → URL params updated
    → Vue Query invalidates
      → API call with new params
        → Results displayed
          → Infinite scroll triggers
            → Next page loaded
```

### Auth Flow
```
User logs in → Auth API call
  → Token stored in Pinia
    → Axios interceptor adds token
      → Protected routes accessible
        → User data cached in Vue Query
```

### Form Submission Flow
```
User fills form → Validation (vee-validate + zod)
  → Form data collected
    → API mutation (optimistic update)
      → Success → Invalidate queries
        → Redirect to detail page
```

## Caching Strategy

- **Listings**: 30s stale time
- **Detail**: 60s stale time
- **Categories**: 5min stale time
- **User data**: 2min stale time

## Performance Optimizations

1. **Code Splitting**: Route-level lazy loading
2. **Image Optimization**: Lazy loading, compression, srcset
3. **Query Optimization**: Prefetching, stale-while-revalidate
4. **Virtual Scrolling**: For large lists (prepared, not implemented)
5. **Skeleton States**: Better perceived performance


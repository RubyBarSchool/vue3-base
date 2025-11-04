# UX Patterns

## Loading States

### Skeleton Loading
Skeleton components are used for initial page loads:

```vue
<Skeleton height="300" />
```

### Button Loading
Buttons show loading state during async operations:

```vue
<Button :loading="isSubmitting">Submit</Button>
```

## Empty States

Empty states are shown when:
- No search results
- No favorites
- No listings in category
- No chat messages

Example:
```vue
<div v-else class="text-center py-12">
  <p class="text-gray-500 dark:text-gray-400">Không tìm thấy kết quả nào</p>
</div>
```

## Error Handling

### Inline Errors
Form validation errors are shown inline:

```vue
<TextInput
  v-model="form.email"
  :error="errors.email"
/>
```

### Toast Notifications
Global errors/success messages use toast:

```typescript
const uiStore = useUIStore()
uiStore.showToast('Đã lưu thành công', 'success')
```

## Responsive Design

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Mobile Navigation
Bottom navigation bar appears on mobile:
- Home
- Search
- Post
- Chat
- Profile

## Search Patterns

### Debounced Search
Search input is debounced (300ms) to reduce API calls:

```typescript
const debouncedSearch = useDebounce(searchQuery, 300)
```

### URL Sync
Search parameters are synced with URL:

```typescript
router.replace({ query: { q: searchQuery.value } })
```

### Suggestions
Search suggestions dropdown (mock implementation ready).

## Infinite Scroll

Infinite scroll uses IntersectionObserver:

```typescript
const { observe } = useInfiniteScroll(() => {
  if (hasNextPage.value) {
    fetchNextPage()
  }
})
```

## Image Optimization

### Lazy Loading
Images are lazy loaded:

```vue
<img loading="lazy" :src="image" />
```

### Compression
Image uploads are compressed client-side:

```typescript
const compressed = await imageCompression(file, {
  maxSizeMB: 1,
  maxWidthOrHeight: 1920,
})
```

## Dark Mode

Dark mode toggle:
- Stored in `preference.store`
- Synced with HTML class
- Persistent across sessions

## Accessibility

### Focus Management
- Focus ring on interactive elements
- Keyboard navigation support
- ARIA labels where needed

### Color Contrast
- WCAG AA compliant colors
- Dark mode support

## Form Patterns

### Stepper Form (Ad Form)
Multi-step form for posting ads:
1. Basic info
2. Price & images
3. Location
4. Preview

### Autosave Draft
Form drafts are saved to localStorage:

```typescript
localStorage.setItem('ad_draft', JSON.stringify(form))
```

## Performance Patterns

### Query Prefetching
Prefetch listing detail on card hover:

```typescript
queryClient.prefetchQuery({
  queryKey: QUERY_KEYS.listings.detail(id),
  queryFn: () => fetchListing(id),
})
```

### Optimistic Updates
Favorites use optimistic updates:

```typescript
onMutate: async (listingId) => {
  await queryClient.cancelQueries({ queryKey: QUERY_KEYS.favorites.all })
  // Optimistically update UI
}
```


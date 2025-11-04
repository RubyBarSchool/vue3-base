# TMDT - Thương Mại Điện Tử

Frontend Vue 3 SPA cho website thương mại điện tử dạng rao vặt (marketplace) tương tự chotot.com.

## Tech Stack

- **Build**: Vite + Vue 3 + TypeScript
- **Routing**: Vue Router 4
- **State Management**: Pinia (client state) + @tanstack/vue-query (server state)
- **UI**: Tailwind CSS + Headless UI + Lucide Icons
- **Form Validation**: vee-validate + zod
- **HTTP Client**: Axios với interceptors, retry, cancelation
- **i18n**: vue-i18n
- **Testing**: Vitest (unit) + Playwright (e2e)
- **Quality Tools**: ESLint + Prettier + Stylelint + Husky + Commitlint

## Kiến trúc

Dự án được tổ chức theo **Atomic Design** và **Domain-Driven Design**:

```
src/
├── app/              # App setup, layouts, providers
├── shared/           # Shared components, hooks, utils, types
│   ├── components/  # Atomic design: atoms → molecules → organisms
│   ├── hooks/        # Composable hooks
│   ├── utils/        # Utilities (axios, formatter, etc.)
│   └── types/        # TypeScript types
├── domains/          # Domain-specific code
│   ├── catalog/      # Listings, categories
│   ├── search/       # Search functionality
│   ├── post/         # Post/edit listings
│   ├── user/         # User profile, auth
│   └── chat/         # Chat/messaging
└── store/            # Pinia stores
```

## Cài đặt

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

## Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Lint code
npm run lint:style   # Lint styles
npm run format       # Format code
npm run test:unit    # Run unit tests
npm run test:e2e     # Run e2e tests
```

## Cấu trúc Routing

- `/` - Trang chủ
- `/c/:categorySlug` - Danh mục
- `/s` - Tìm kiếm (với query params)
- `/listing/:id` - Chi tiết tin đăng
- `/post/new` - Đăng tin mới (require auth)
- `/post/:id/edit` - Sửa tin đăng (require auth)
- `/u/:username` - Hồ sơ người dùng
- `/u/favorites` - Yêu thích (require auth)
- `/u/listings` - Tin đăng của tôi (require auth)
- `/chat` - Danh sách tin nhắn (require auth)
- `/chat/:roomId` - Phòng chat (require auth)
- `/auth/:action` - Đăng nhập/đăng ký (login, register, reset)

## State Management

### Client State (Pinia)
- `ui.store.ts` - UI state (sidebar, modals, toasts)
- `auth.store.ts` - Authentication state
- `cart.store.ts` - Favorites & cart
- `preference.store.ts` - User preferences (theme, language)

### Server State (@tanstack/vue-query)
- Query keys được định nghĩa trong `shared/utils/constants.ts`
- Stale times được tối ưu theo từng loại data
- Infinite queries cho pagination
- Optimistic updates cho mutations

## API Integration

Axios được cấu hình với:
- Base URL từ environment variables
- Request interceptors: auth token, request ID, tenant header
- Response interceptors: 401 handling, error formatting
- Automatic retry với exponential backoff (chỉ GET requests)
- Cancel tokens cho route changes

## Performance

- Route-level code splitting
- Component-level lazy loading
- Image lazy loading với blur placeholder
- Skeleton loading states
- Infinite scroll với IntersectionObserver
- Query prefetching trên hover
- PWA support (vite-plugin-pwa)

## Theming

Dark mode được implement với class strategy:
- Toggle lưu vào `preference.store`
- HTML class `dark` được thêm/xóa tự động
- Tailwind dark mode utilities

## Testing

### Unit Tests (Vitest)
```bash
npm run test:unit
```

### E2E Tests (Playwright)
```bash
npm run test:e2e
npm run test:e2e:ui  # With UI
```

## Git Hooks

Husky + lint-staged được cấu hình để:
- Chạy lint & format trước khi commit
- Validate commit messages theo Conventional Commits

## Conventions

### Component Naming
- PascalCase cho components
- Kebab-case cho file names

### Code Style
- ESLint + Prettier enforced
- TypeScript strict mode
- Vue 3 Composition API

### Commits
- Follow Conventional Commits
- Format: `type(scope): message`

## Development Flow

1. **Client State** → Pinia stores cho UI state, auth, preferences
2. **Server State** → Vue Query cho API data với caching
3. **Components** → Atomic design (atoms → molecules → organisms)
4. **Routing** → Vue Router với lazy loading và guards
5. **Forms** → vee-validate + zod schemas

## Environment Variables

Xem `.env.example` cho danh sách biến môi trường.

## License

MIT

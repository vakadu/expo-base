> This project was generated from the [Obytes React Native Template](https://github.com/obytes/react-native-template-obytes), customized for All For One.

## What: Technology Stack

- **Expo SDK 57** with React Native 0.86 - Managed React Native development
- **TypeScript 6** - Strict type safety throughout
- **Expo Router 6** - File-based routing (like Next.js)
- **react-native-unistyles v3** - Theme-aware styling with typed themes
- **Zustand** - Lightweight global state management
- **React Query** - Server state and data fetching
- **TanStack Form + Zod** - Type-safe form handling and validation
- **MMKV** - Encrypted local storage
- **Jest + React Testing Library** - Unit testing

## What: Project Structure

```
src/
├── app/          # Expo Router file-based routes
├── api/          # React Query client, provider, utilities
├── auth/         # Token storage and auth utilities
├── hooks/        # Shared React hooks
├── theme/        # Unistyles setup and theme tokens (light/dark)
└── lib/          # Storage, test-utils, general utilities

Root Files:
├── env.ts        # Environment config (bundle IDs, API URLs)
├── app.config.ts # Expo configuration
└── .env          # Local env values (gitignored)
```

## How: Development Workflow

**Essential Commands:**
```bash
pnpm start              # Start dev server
pnpm ios/android        # Run on platform
pnpm lint               # ESLint check
pnpm type-check         # TypeScript validation
pnpm test               # Run Jest tests
pnpm check-all          # All quality checks
```

**Environment-Specific:**
```bash
pnpm start:preview              # Preview environment
pnpm ios:production             # Production iOS
pnpm build:production:ios       # EAS production build
```

## How: Key Patterns

- **Add routes**: Create files in `src/app/` (file-based routing)
- **API calls**: Add to `src/api/` using React Query
- **Auth tokens**: Use helpers in `src/auth/utils.tsx`
- **Shared hooks**: Add to `src/hooks/`
- **Theming**: Edit `src/theme/index.ts` for colors/tokens
- **Styling**: Use `StyleSheet.create((theme) => ...)` from `react-native-unistyles`
- **Storage**: Use MMKV via `src/lib/storage.tsx`
- **Imports**: Always use `@/` prefix, never relative imports

## How: Essential Rules

- ✅ **DO** use absolute imports: `@/api`, `@/theme`, `@/lib/storage`
- ✅ **DO** use TanStack Form for forms (not react-hook-form)
- ✅ **DO** use MMKV storage for sensitive data (not AsyncStorage)
- ✅ **DO** use EAS Build for production: `pnpm build:production:ios`
- ✅ **DO** prefix env vars with `EXPO_PUBLIC_*` for app access
- ✅ **DO** use `StyleSheet.create((theme) => ...)` from `react-native-unistyles` — typed theme + auto dark mode (v3, no hook needed for styles)
- ✅ **DO** use `useUnistyles()` when you need the current theme value in a component
- ❌ **DO NOT** modify `android/` or `ios/` directly (use Expo config plugins)
- ❌ **DO NOT** use inline styles or className — use unistyles stylesheets
- ❌ **DO NOT** use relative imports — always use `@/`

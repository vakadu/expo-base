> This project was generated from the [Obytes React Native Template](https://github.com/obytes/react-native-template-obytes), customized for All For One.

## What: Technology Stack

- **Expo SDK 54** with React Native 0.81.5 - Managed React Native development
- **TypeScript** - Strict type safety throughout
- **Expo Router 6** - File-based routing (like Next.js)
- **react-native-unistyles** - Theme-aware styling with typed themes
- **Zustand** - Lightweight global state management
- **React Query** - Server state and data fetching
- **TanStack Form + Zod** - Type-safe form handling and validation
- **MMKV** - Encrypted local storage
- **Jest + React Testing Library** - Unit testing

## What: Project Structure

```
src/
├── app/              # Expo Router file-based routes (add new routes here)
├── features/         # Feature modules go here
├── components/       # Shared components
├── lib/              # Pre-configured utilities (api, auth, storage, unistyles)
│   └── unistyles/    # Theme setup and type declarations

Root Files:
├── env.ts           # Environment config (CUSTOMIZE bundle IDs, API URLs)
├── app.config.ts    # Expo configuration
└── README.md        # Project-specific documentation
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

- **Create features**: New folder in `src/features/[your-feature]/` with screens, components, API hooks
- **Add routes**: Create files in `src/app/` (file-based routing)
- **Forms**: Use TanStack Form + Zod
- **Data fetching**: Use React Query
- **Global state**: Use Zustand
- **Styling**: Use `createStyleSheet` + `useStyles` from `react-native-unistyles` (see `src/app/(app)/index.tsx`)
- **Storage**: Use MMKV via `src/lib/storage.tsx` for sensitive data
- **Imports**: Always use `@/` prefix, never relative imports

## How: Essential Rules

- ✅ **DO** use absolute imports: `@/components/button`
- ✅ **DO** follow feature-based structure: `src/features/[name]/`
- ✅ **DO** use TanStack Form for forms (not react-hook-form)
- ✅ **DO** use MMKV storage for sensitive data (not AsyncStorage)
- ✅ **DO** use EAS Build for production: `pnpm build:production:ios`
- ✅ **DO** prefix env vars with `EXPO_PUBLIC_*` for app access
- ✅ **DO** use `StyleSheet.create((theme) => ...)` from `react-native-unistyles` for all styles — gives typed theme access + auto dark mode (v3 API, no hook needed for styles)
- ✅ **DO** use `useUnistyles()` when you need the current theme value directly in a component
- ❌ **DO NOT** modify `android/` or `ios/` directly (use Expo config plugins)
- ❌ **DO NOT** use inline styles or className — use unistyles stylesheets

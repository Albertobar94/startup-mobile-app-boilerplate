# Mobile Development Guide

## Running on Device

```bash
# iOS Simulator
pnpm dev:mobile -- --ios

# Android Emulator
pnpm dev:mobile -- --android

# Web
pnpm dev:mobile -- --web
```

## File-Based Routing

Routes are defined in `apps/mobile/app/`:

```
app/
  _layout.tsx              # Root layout (providers)
  (auth)/                  # Auth group (unauthenticated)
    sign-in.tsx
    sign-up.tsx
  (app)/                   # App group (authenticated, guarded)
    (tabs)/                # Tab navigator
      index.tsx            # Home tab
      explore.tsx          # Explore tab
      profile.tsx          # Profile tab
    settings/              # Settings stack
  (onboarding)/            # Onboarding flow
```

## Feature Structure

```
src/features/{name}/
  api/           # TanStack Query hooks (useSignIn, etc.)
  components/    # Feature UI components
  hooks/         # Custom hooks
  stores/        # Zustand stores
  types/         # TypeScript types
  utils/         # Validation schemas, helpers
  index.ts       # Public exports
```

## Styling

Uses NativeWind v4 (Tailwind CSS for React Native):

```tsx
<View className="flex-1 items-center justify-center bg-white dark:bg-gray-900">
  <Text className="text-lg font-bold text-gray-900 dark:text-gray-100">
    Hello World
  </Text>
</View>
```

## State Management

| Type | Solution |
|------|----------|
| Server state | TanStack Query |
| Client state | Zustand (persisted with MMKV) |
| Forms | React Hook Form + Zod |
| Auth state | Zustand + Supabase listener |

## Building

```bash
# Development build
cd apps/mobile && eas build --profile development --platform ios

# Preview build
cd apps/mobile && eas build --profile preview --platform all

# Production build
cd apps/mobile && eas build --profile production --platform all
```

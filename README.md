# Mobile App Boilerplate

Production-ready React Native SaaS boilerplate built as a Turborepo monorepo. Ships with authentication, payments, push notifications, marketing site, docs, and CI/CD.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Mobile | Expo SDK 54, React Native 0.81, Expo Router 4 |
| Styling | NativeWind v4 (TW3) / Tailwind CSS v4 (web) |
| Backend | Supabase (Auth, DB, Storage) |
| API | tRPC 11 (end-to-end type safety) |
| State | Zustand (client) + TanStack Query (server) |
| Payments | RevenueCat |
| Web | Next.js 15 |
| CI/CD | GitHub Actions + EAS Build |
| Tooling | Turborepo, Biome 2, TypeScript 5.8 |

## Quick Start

```bash
# Prerequisites: Node.js 22+, pnpm 9+
pnpm install
cp .env.example .env

# Start mobile app
pnpm dev:mobile

# Start marketing site
pnpm dev:marketing

# Start docs site
pnpm dev:docs
```

## Project Structure

```
apps/
  mobile/           Expo React Native app
  marketing/        Next.js marketing site (port 3000)
  docs/             Next.js documentation site (port 3001)
packages/
  api/              Supabase client + tRPC router
  ui/               Shared React Native components
  types/            Shared TypeScript types
  utils/            Shared utilities (cn, result, date, id)
  animations/       Reanimated animation presets
  config/           TSConfig presets + Tailwind preset
supabase/           Migrations, seed data, config
```

## Features

- **Authentication** - Email/password + social login via Supabase Auth
- **Payments** - Subscriptions and IAP via RevenueCat
- **Push Notifications** - Expo Notifications with deep linking
- **Type-Safe API** - tRPC with end-to-end TypeScript inference
- **Shared UI** - Cross-platform component library with CVA variants
- **Animations** - Reanimated presets with reduced motion support
- **File-Based Routing** - Expo Router with typed routes
- **State Management** - Zustand stores persisted with MMKV
- **Form Handling** - React Hook Form + Zod validation
- **Error Tracking** - Sentry integration
- **CI/CD** - GitHub Actions, EAS Build, EAS Update (OTA)
- **Marketing Site** - Next.js with MDX blog, SEO, pricing
- **Documentation** - Next.js docs site with MDX

## Commands

```bash
pnpm dev:mobile       # Start Expo dev server
pnpm dev:marketing    # Start marketing site
pnpm dev:docs         # Start docs site
pnpm lint             # Biome lint all packages
pnpm check-types      # TypeScript check all
pnpm test             # Run all tests
pnpm build            # Build everything
pnpm db:start         # Start local Supabase
pnpm db:stop          # Stop local Supabase
pnpm db:reset         # Reset database
pnpm db:types         # Generate DB types
```

## Documentation

- [Setup Guide](docs/guides/setup.md)
- [Mobile Development](docs/guides/mobile-development.md)
- [Adding Features](docs/guides/adding-features.md)
- [Deployment](docs/guides/deployment.md)
- [Architecture Decisions](docs/decisions/)

## License

MIT

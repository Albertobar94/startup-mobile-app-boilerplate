# Setup Guide

## Prerequisites

- **Node.js 22+** (use `.nvmrc`: `nvm use`)
- **pnpm 9+**: `corepack enable && corepack prepare pnpm@latest --activate`
- **Xcode** (iOS development, macOS only)
- **Android Studio** (Android development)
- **Supabase CLI**: `brew install supabase/tap/supabase`

## Installation

```bash
git clone <repo-url>
cd mobile-app-boilerplate
pnpm install
```

## Environment Setup

```bash
cp .env.example .env
```

Edit `.env` with your values.

## Database Setup

```bash
pnpm db:start        # Start local Supabase
pnpm db:types        # Generate TypeScript types
```

Access Supabase Studio at `http://localhost:54323`.

## Running Apps

```bash
# Mobile (Expo)
pnpm dev:mobile

# Marketing site
pnpm dev:marketing

# Docs site
pnpm dev:docs
```

## Verification

```bash
pnpm lint            # Biome check
pnpm check-types     # TypeScript
pnpm test            # Vitest
pnpm build           # Full build
```

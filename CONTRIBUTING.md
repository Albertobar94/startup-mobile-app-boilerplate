# Contributing

## Getting Started

1. Fork and clone the repository
2. Install dependencies: `pnpm install`
3. Create a branch: `git checkout -b feature/your-feature`

## Development

```bash
# Start mobile app
pnpm dev:mobile

# Start marketing site
pnpm dev:marketing

# Start docs site
pnpm dev:docs

# Run all checks
pnpm lint && pnpm check-types && pnpm test
```

## Code Standards

- TypeScript strict mode - no `any` types
- Biome for linting and formatting (double quotes, semicolons)
- Conventional Commits for commit messages
- kebab-case for file names
- Named exports preferred

## Pull Requests

1. Ensure all checks pass: `pnpm lint && pnpm check-types && pnpm test`
2. Write descriptive commit messages using Conventional Commits
3. Fill out the PR template
4. Request review

## Project Structure

```
apps/
  mobile/       # Expo React Native app
  marketing/    # Next.js marketing site
  docs/         # Next.js documentation site
packages/
  api/          # Supabase + tRPC
  ui/           # Shared component library
  types/        # Shared TypeScript types
  utils/        # Shared utilities
  animations/   # Animation presets
  config/       # Shared configuration
supabase/       # Database migrations and config
```

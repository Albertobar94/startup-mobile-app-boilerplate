# ADR 001: Monorepo Structure

## Status

Accepted

## Context

We need a way to share code between the mobile app, marketing site, and docs site while maintaining clear boundaries.

## Decision

Use Turborepo with pnpm workspaces. Code is organized into `apps/` (deployable applications) and `packages/` (shared libraries).

## Consequences

- Shared code lives in `packages/` with explicit exports
- Turborepo handles build ordering and caching
- Each package has its own `package.json`, `tsconfig.json`, and scripts
- Cross-package imports use `workspace:*` protocol

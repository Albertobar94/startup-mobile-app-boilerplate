# ADR 002: NativeWind v4

## Status

Accepted

## Context

We need a styling solution for React Native that allows sharing design tokens with web apps.

## Decision

Use NativeWind v4 (stable) with Tailwind CSS v3 for the mobile app. Web apps use Tailwind CSS v4 directly.

## Consequences

- Mobile uses TW3 via NativeWind (battle-tested, stable)
- Web uses TW4 natively (latest features)
- Shared design tokens in `packages/config/tailwind/preset.js`
- `cn()` utility for conditional classes via `clsx` + `tailwind-merge`

# ADR 004: Biome Over ESLint

## Status

Accepted

## Context

Need a fast linter and formatter for the monorepo.

## Decision

Use Biome 2.x as a single tool for linting, formatting, and import organization, replacing ESLint + Prettier.

## Consequences

- Single config file (`biome.json`) at root
- Significantly faster than ESLint + Prettier
- Consistent formatting across all packages
- Less configuration surface area

# ADR 003: Expo SDK 54

## Status

Accepted

## Context

Need a stable, production-proven React Native development platform.

## Decision

Use Expo SDK 54 (React Native 0.81, React 19.1) with Expo Router for file-based routing and EAS for builds.

## Consequences

- New Architecture enabled by default
- Typed routes via `experiments.typedRoutes`
- EAS Build for CI/CD, EAS Update for OTA
- Managed workflow with config plugins for native modules

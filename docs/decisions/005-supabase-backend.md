# ADR 005: Supabase Backend

## Status

Accepted

## Context

Need a backend with auth, database, and real-time capabilities that's easy to self-host and has a good developer experience.

## Decision

Use Supabase for authentication, PostgreSQL database, and storage. Use tRPC for type-safe API layer on top.

## Consequences

- Local development via `supabase start`
- Row Level Security for data access control
- Auth handles email/password and social login
- tRPC provides end-to-end type safety
- Migrations managed via Supabase CLI

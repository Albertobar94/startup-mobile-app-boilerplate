// Result<T, E> is used for domain logic and pure utilities where explicit success/failure
// typing improves correctness. tRPC procedures use exception-based errors instead, which
// is idiomatic for tRPC/HTTP boundaries (errors map to TRPCError codes).
import type { Result } from "@repo/types";

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

export function isOk<T, E>(result: Result<T, E>): result is { ok: true; value: T } {
  return result.ok;
}

export function isErr<T, E>(result: Result<T, E>): result is { ok: false; error: E } {
  return !result.ok;
}

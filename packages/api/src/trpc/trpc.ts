import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { SupabaseClient } from "../supabase/types";

export interface TRPCContext {
  supabase: SupabaseClient;
  userId: string | null;
}

export function createTRPCContext(opts: {
  supabase: SupabaseClient;
  userId: string | null;
}): TRPCContext {
  return {
    supabase: opts.supabase,
    userId: opts.userId,
  };
}

const t = initTRPC.context<TRPCContext>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;
export const middleware = t.middleware;
export const createCallerFactory = t.createCallerFactory;

const isAuthed = middleware(({ ctx, next }) => {
  if (!ctx.userId) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  return next({
    ctx: {
      ...ctx,
      userId: ctx.userId,
    },
  });
});

export const protectedProcedure = t.procedure.use(isAuthed);

export function mapSupabaseError(error: unknown): TRPCError {
  if (error !== null && typeof error === "object" && "status" in error) {
    const status = (error as { status: unknown }).status;
    if (typeof status !== "number") {
      return new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Something went wrong.",
        cause: error,
      });
    }
    if (status === 400) {
      return new TRPCError({
        code: "BAD_REQUEST",
        message: "Invalid request.",
        cause: error,
      });
    }
    if (status === 401) {
      return new TRPCError({
        code: "UNAUTHORIZED",
        message: "Unauthorized.",
        cause: error,
      });
    }
    if (status === 403) {
      return new TRPCError({
        code: "FORBIDDEN",
        message: "Forbidden.",
        cause: error,
      });
    }
    if (status === 404) {
      return new TRPCError({
        code: "NOT_FOUND",
        message: "Resource not found.",
        cause: error,
      });
    }
    if (status === 422) {
      return new TRPCError({
        code: "UNPROCESSABLE_CONTENT",
        message: "Validation error.",
        cause: error,
      });
    }
    if (status === 429) {
      return new TRPCError({
        code: "TOO_MANY_REQUESTS",
        message: "Too many requests.",
        cause: error,
      });
    }
  }
  return new TRPCError({
    code: "INTERNAL_SERVER_ERROR",
    message: "Something went wrong.",
    cause: error,
  });
}

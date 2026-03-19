import { z } from "zod";
import type { Database } from "../../supabase/types";
import { mapSupabaseError, protectedProcedure, router } from "../trpc";

type SubscriptionRow = Database["public"]["Tables"]["subscriptions"]["Row"];

export const paymentsRouter = router({
  getSubscription: protectedProcedure.query(async ({ ctx }): Promise<SubscriptionRow | null> => {
    const { data, error } = await ctx.supabase
      .from("subscriptions")
      .select("id, user_id, revenuecat_id, product_id, status, expires_at, created_at, updated_at")
      .eq("user_id", ctx.userId)
      .single();

    if (error && error.code !== "PGRST116") {
      throw mapSupabaseError(error);
    }

    return data;
  }),

  syncSubscription: protectedProcedure
    .input(
      z.object({
        revenueCatId: z.string(),
        productId: z.string(),
        status: z.enum(["active", "canceled", "expired", "trialing"]),
        expiresAt: z.string().nullable(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("subscriptions")
        .upsert({
          user_id: ctx.userId,
          revenuecat_id: input.revenueCatId,
          product_id: input.productId,
          status: input.status,
          expires_at: input.expiresAt,
          updated_at: new Date().toISOString(),
        })
        .select(
          "id, user_id, revenuecat_id, product_id, status, expires_at, created_at, updated_at",
        )
        .single();

      if (error) {
        throw mapSupabaseError(error);
      }

      return data;
    }),
});

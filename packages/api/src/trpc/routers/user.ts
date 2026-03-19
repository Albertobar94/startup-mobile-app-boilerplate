import { z } from "zod";
import { mapSupabaseError, protectedProcedure, router } from "../trpc";

export const userRouter = router({
  me: protectedProcedure.query(async ({ ctx }) => {
    const { data, error } = await ctx.supabase
      .from("user_profiles")
      .select("id, email, full_name, avatar_url, created_at, updated_at")
      .eq("id", ctx.userId)
      .single();

    if (error) {
      throw mapSupabaseError(error);
    }

    return data;
  }),

  updateProfile: protectedProcedure
    .input(
      z.object({
        fullName: z.string().min(2).max(100).optional(),
        avatarUrl: z.string().url().optional(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { data, error } = await ctx.supabase
        .from("user_profiles")
        .update({
          full_name: input.fullName,
          avatar_url: input.avatarUrl,
          updated_at: new Date().toISOString(),
        })
        .eq("id", ctx.userId)
        .select("id, email, full_name, avatar_url, created_at, updated_at")
        .single();

      if (error) {
        throw mapSupabaseError(error);
      }

      return data;
    }),

  deleteAccount: protectedProcedure.mutation(async ({ ctx }) => {
    const { error } = await ctx.supabase.rpc("delete_user_account", {
      user_id: ctx.userId,
    });

    if (error) {
      throw mapSupabaseError(error);
    }

    return { success: true };
  }),
});

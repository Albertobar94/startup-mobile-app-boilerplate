import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/config/supabase";

export function useRegisterPush() {
  return useMutation({
    mutationFn: async ({ token, userId }: { token: string; userId: string }) => {
      const { error } = await supabase.from("user_push_tokens").upsert({
        user_id: userId,
        token,
        updated_at: new Date().toISOString(),
      });

      if (error) {
        throw error;
      }

      return { success: true };
    },
  });
}

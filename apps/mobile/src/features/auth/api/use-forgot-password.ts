import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/config/supabase";

export function useForgotPassword() {
  return useMutation({
    mutationFn: async ({ email }: { email: string }) => {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) {
        throw error;
      }
      return { success: true };
    },
  });
}

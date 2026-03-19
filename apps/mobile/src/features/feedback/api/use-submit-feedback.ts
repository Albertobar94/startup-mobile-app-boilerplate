import { useMutation } from "@tanstack/react-query";
import { supabase } from "@/config/supabase";

interface SubmitFeedbackInput {
  type: "bug" | "feature" | "general";
  message: string;
  contactEmail?: string;
}

export function useSubmitFeedback() {
  return useMutation({
    mutationFn: async (input: SubmitFeedbackInput) => {
      const { error } = await supabase.from("feedback").insert({
        type: input.type,
        message: input.message,
        contact_email: input.contactEmail,
      });

      if (error) {
        throw error;
      }

      return { success: true };
    },
  });
}

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { supabase } from "@/config/supabase";

interface SignUpInput {
  email: string;
  password: string;
  fullName?: string;
}

export function useSignUp() {
  const router = useRouter();

  return useMutation({
    mutationFn: async ({ email, password, fullName }: SignUpInput) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
        },
      });
      if (error) {
        throw error;
      }
      return data;
    },
    onSuccess: () => {
      router.replace("/(onboarding)/welcome");
    },
  });
}

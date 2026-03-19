import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { supabase } from "@/config/supabase";

interface SignInInput {
  email: string;
  password: string;
}

export function useSignIn() {
  const router = useRouter();

  return useMutation({
    mutationFn: async ({ email, password }: SignInInput) => {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        throw error;
      }
      return data;
    },
    onSuccess: () => {
      router.replace("/(app)/(tabs)");
    },
  });
}

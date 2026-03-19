import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/config/supabase";

export function useSession() {
  return useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();
      if (error) {
        throw error;
      }
      return session;
    },
  });
}

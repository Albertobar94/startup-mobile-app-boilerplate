import type { AuthState, Session, User } from "@repo/types";
import { useAuthStore } from "../stores/auth-store";

interface UseAuthReturn {
  status: AuthState["status"];
  session: Session | null;
  user: User | null;
  isAuthenticated: boolean;
}

export function useAuth(): UseAuthReturn {
  const session = useAuthStore((s) => s.session);
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) {
    return {
      status: "loading",
      session: null,
      user: null,
      isAuthenticated: false,
    };
  }

  if (!session) {
    return {
      status: "unauthenticated",
      session: null,
      user: null,
      isAuthenticated: false,
    };
  }

  return {
    status: "authenticated",
    session,
    user: session.user,
    isAuthenticated: true,
  };
}

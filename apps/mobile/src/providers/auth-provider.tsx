import type React from "react";
import type { PropsWithChildren } from "react";
import { useEffect } from "react";
import { supabase } from "@/config/supabase";
import { useAuthStore } from "@/features/auth/stores/auth-store";

export function AuthProvider({ children }: PropsWithChildren): React.ReactElement {
  const setSession = useAuthStore((s) => s.setSession);
  const clearSession = useAuthStore((s) => s.clearSession);
  const setLoading = useAuthStore((s) => s.setLoading);

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data: { session } }) => {
        if (session) {
          setSession({
            accessToken: session.access_token,
            refreshToken: session.refresh_token,
            expiresAt: session.expires_at ?? 0,
            user: {
              id: session.user.id,
              email: session.user.email ?? "",
              fullName: session.user.user_metadata?.full_name ?? null,
              avatarUrl: session.user.user_metadata?.avatar_url ?? null,
              createdAt: session.user.created_at,
              updatedAt: session.user.updated_at ?? session.user.created_at,
            },
          });
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setSession({
          accessToken: session.access_token,
          refreshToken: session.refresh_token,
          expiresAt: session.expires_at ?? 0,
          user: {
            id: session.user.id,
            email: session.user.email ?? "",
            fullName: session.user.user_metadata?.full_name ?? null,
            avatarUrl: session.user.user_metadata?.avatar_url ?? null,
            createdAt: session.user.created_at,
            updatedAt: session.user.updated_at ?? session.user.created_at,
          },
        });
      } else {
        clearSession();
      }
    });

    return () => subscription.unsubscribe();
  }, [setSession, clearSession, setLoading]);

  return <>{children}</>;
}

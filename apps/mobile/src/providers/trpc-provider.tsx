import type { AppRouter } from "@repo/api";
import { httpBatchLink } from "@trpc/client";
import { createTRPCReact } from "@trpc/react-query";
import type React from "react";
import type { PropsWithChildren } from "react";
import { useState } from "react";
import superjson from "superjson";
import { env } from "@/config/env";
import { queryClient } from "@/config/query-client";

export const trpc = createTRPCReact<AppRouter>();

export function TRPCProvider({ children }: PropsWithChildren): React.ReactElement {
  const [trpcClient] = useState(() =>
    trpc.createClient({
      links: [
        httpBatchLink({
          url: `${env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/trpc`,
          transformer: superjson,
        }),
      ],
    }),
  );

  return (
    <trpc.Provider client={trpcClient} queryClient={queryClient}>
      {children}
    </trpc.Provider>
  );
}

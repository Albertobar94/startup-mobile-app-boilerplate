import type React from "react";
import type { PropsWithChildren } from "react";
import { AuthProvider } from "./auth-provider";
import { QueryProvider } from "./query-provider";
import { TRPCProvider } from "./trpc-provider";

export function Providers({ children }: PropsWithChildren): React.ReactElement {
  return (
    <QueryProvider>
      <TRPCProvider>
        <AuthProvider>{children}</AuthProvider>
      </TRPCProvider>
    </QueryProvider>
  );
}

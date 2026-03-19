import { QueryClientProvider } from "@tanstack/react-query";
import type React from "react";
import type { PropsWithChildren } from "react";
import { queryClient } from "@/config/query-client";

export function QueryProvider({ children }: PropsWithChildren): React.ReactElement {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

import { Redirect, Stack } from "expo-router";
import type React from "react";
import { LoadingScreen } from "@/components/loading-screen";
import { useAuth } from "@/features/auth/hooks/use-auth";

export default function AppLayout(): React.ReactElement {
  const { status } = useAuth();

  if (status === "loading") {
    return <LoadingScreen />;
  }

  if (status === "unauthenticated") {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

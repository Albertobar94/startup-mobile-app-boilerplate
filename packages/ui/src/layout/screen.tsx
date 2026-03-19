import { cn } from "@repo/utils";
import type React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenProps {
  className?: string;
  children: React.ReactNode;
  safeArea?: boolean;
}

function Screen({ className, children, safeArea = true }: ScreenProps): React.ReactElement {
  const Container = safeArea ? SafeAreaView : View;

  return (
    <Container className={cn("flex-1 bg-white dark:bg-surface-dark", className)}>
      {children}
    </Container>
  );
}

export { Screen };

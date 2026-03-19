import { cn } from "@repo/utils";
import type React from "react";
import type { SafeAreaViewProps } from "react-native-safe-area-context";
import { SafeAreaView } from "react-native-safe-area-context";

interface SafeAreaProps extends SafeAreaViewProps {
  className?: string;
  children: React.ReactNode;
}

function SafeArea({ className, children, ...props }: SafeAreaProps): React.ReactElement {
  return (
    <SafeAreaView className={cn("flex-1", className)} {...props}>
      {children}
    </SafeAreaView>
  );
}

export { SafeArea };

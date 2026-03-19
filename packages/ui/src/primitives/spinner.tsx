import { cn } from "@repo/utils";
import type React from "react";
import { ActivityIndicator, View } from "react-native";

interface SpinnerProps {
  size?: "small" | "large";
  color?: string;
  className?: string;
}

function Spinner({ size = "small", color, className }: SpinnerProps): React.ReactElement {
  return (
    <View className={cn("items-center justify-center", className)}>
      <ActivityIndicator size={size} color={color ?? "#5c7cfa"} />
    </View>
  );
}

export { Spinner };

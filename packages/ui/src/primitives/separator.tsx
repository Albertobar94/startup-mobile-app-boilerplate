import { cn } from "@repo/utils";
import type React from "react";
import { View } from "react-native";

interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

function Separator({ orientation = "horizontal", className }: SeparatorProps): React.ReactElement {
  return (
    <View
      className={cn(
        "bg-gray-200 dark:bg-gray-800",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
    />
  );
}

export { Separator };

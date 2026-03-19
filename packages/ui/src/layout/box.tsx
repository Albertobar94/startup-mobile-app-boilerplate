import { cn } from "@repo/utils";
import type React from "react";
import type { ViewProps } from "react-native";
import { View } from "react-native";

interface BoxProps extends ViewProps {
  className?: string;
  children?: React.ReactNode;
}

function Box({ className, children, ...props }: BoxProps): React.ReactElement {
  return (
    <View className={cn(className)} {...props}>
      {children}
    </View>
  );
}

export { Box };

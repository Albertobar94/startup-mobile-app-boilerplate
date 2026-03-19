import { Spinner } from "@repo/ui";
import type React from "react";
import { View } from "react-native";

export function LoadingScreen(): React.ReactElement {
  return (
    <View className="flex-1 items-center justify-center bg-white dark:bg-surface-dark">
      <Spinner size="large" />
    </View>
  );
}

import { cn } from "@repo/utils";
import type React from "react";
import { Text, View } from "react-native";
import { Button } from "../primitives/button";

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

function ErrorState({
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  onRetry,
  className,
}: ErrorStateProps): React.ReactElement {
  return (
    <View className={cn("flex-1 items-center justify-center px-6 py-12", className)}>
      <Text className="text-center text-lg font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </Text>
      <Text className="mt-2 text-center text-sm text-gray-500 dark:text-gray-400">{message}</Text>
      {onRetry ? (
        <View className="mt-6">
          <Button label="Try Again" onPress={onRetry} />
        </View>
      ) : null}
    </View>
  );
}

export { ErrorState };

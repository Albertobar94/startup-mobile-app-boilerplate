import { cn } from "@repo/utils";
import type React from "react";
import { Text, View } from "react-native";
import { Button } from "../primitives/button";

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  icon,
  className,
}: EmptyStateProps): React.ReactElement {
  return (
    <View className={cn("flex-1 items-center justify-center px-6 py-12", className)}>
      {icon ? <View className="mb-4">{icon}</View> : null}
      <Text className="text-center text-lg font-semibold text-gray-900 dark:text-gray-100">
        {title}
      </Text>
      {description ? (
        <Text className="mt-2 text-center text-sm text-gray-500 dark:text-gray-400">
          {description}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <View className="mt-6">
          <Button label={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
}

export { EmptyState };

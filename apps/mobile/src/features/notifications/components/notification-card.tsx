import type { PushNotification } from "@repo/types";
import { Card } from "@repo/ui";
import { cn } from "@repo/utils";
import { formatRelative } from "@repo/utils/date";
import type React from "react";
import { Pressable, Text, View } from "react-native";

interface NotificationCardProps {
  notification: PushNotification;
  onPress?: () => void;
}

export function NotificationCard({
  notification,
  onPress,
}: NotificationCardProps): React.ReactElement {
  return (
    <Pressable onPress={onPress}>
      <Card
        className={cn(
          !notification.read &&
            "border-brand-200 bg-brand-50 dark:border-brand-800 dark:bg-brand-950",
        )}
      >
        <View className="gap-1">
          <Text className="font-semibold text-gray-900 dark:text-gray-100">
            {notification.title}
          </Text>
          <Text className="text-sm text-gray-600 dark:text-gray-400">{notification.body}</Text>
          <Text className="mt-1 text-xs text-gray-400">
            {formatRelative(notification.createdAt)}
          </Text>
        </View>
      </Card>
    </Pressable>
  );
}

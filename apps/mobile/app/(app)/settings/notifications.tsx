import { Screen } from "@repo/ui";
import type React from "react";
import { Text, View } from "react-native";

export default function NotificationSettingsScreen(): React.ReactElement {
  return (
    <Screen safeArea={false}>
      <View className="flex-1 px-6 pt-4">
        <Text className="text-base text-gray-500">Notification preferences will go here.</Text>
      </View>
    </Screen>
  );
}

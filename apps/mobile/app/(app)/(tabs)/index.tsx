import { Screen } from "@repo/ui";
import type React from "react";
import { Text, View } from "react-native";

export default function HomeScreen(): React.ReactElement {
  return (
    <Screen>
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-2xl font-bold text-gray-900 dark:text-gray-100">Home</Text>
        <Text className="mt-2 text-center text-base text-gray-500 dark:text-gray-400">
          Your home screen content goes here.
        </Text>
      </View>
    </Screen>
  );
}
